#!/usr/bin/env node
const fs=require('fs');
const path=require('path');
function _r(a,b){return Math.floor(Math.random()*(b-a+1))+a}
function _s(){return Math.floor(Date.now()^(process.pid<<13)^(Math.random()*1e9))>>>0}
function _prng(seed){let s=seed>>>0;return function(){s|=0;s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296}}
function _bytesToB64(u8){return Buffer.from(u8).toString('base64')}
function _b64ToBytes(b){return new Uint8Array(Buffer.from(b,'base64'))}
function _toHex(str){let r='';for(let i=0;i<str.length;i++){const h=str.charCodeAt(i).toString(16).padStart(2,'0');r+=h}return r}
function _fromHex(hex){let out='';for(let i=0;i<hex.length;i+=2){out+=String.fromCharCode(parseInt(hex.slice(i,i+2),16))}return out}
function _rotl16(v,r){r&=15;return ((v<<r)&0xFFFF)|((v&0xFFFF)>>>((16-r)&15))}
function _rotr16(v,r){r&=15;return ((v&0xFFFF)>>>r)|((v<<((16-r)&15))&0xFFFF)}
function _egcd(a,b){if(b===0)return [a,1,0];const q=Math.floor(a/b);const [g,x,y]=_egcd(b,a%b);return [g,y,x-y*q]}
function _modInv(a,m){a%=m;if(a<0)a+=m;const [g,x]=_egcd(a,m);if(g!==1)throw new Error('noinv');return (x%m+m)%m}
function _utf16ToArr(s){const a=new Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a}
function _arrToUtf16(a){let s='';for(let i=0;i<a.length;i++)s+=String.fromCharCode(a[i]&0xFFFF);return s}
function _permute(a,seed){const rng=_prng(seed);const idx=a.map((_,i)=>i);for(let i=idx.length-1;i>0;i--){const j=(Math.floor(rng()*(i+1)));[idx[i],idx[j]]=[idx[j],idx[i]]}const out=new Array(a.length);for(let i=0;i<a.length;i++)out[i]=a[idx[i]];return {out,idx}}
function _unpermute(a,idx){const out=new Array(a.length);for(let i=0;i<a.length;i++)out[idx[i]]=a[i];return out}
function _chemMap(){const base='ABCDEFGHIJKLMNOPQRSTUVWXYZ';const aa=['GL','AL','VA','LE','IL','ME','PH','TR','TY','AS','GL','SE','TH','LY','AR','HI','PR','CY','SE','SE','SP','ZN','FE','CU','MN','CO'];const symbols=base.split('');const map={};const inv={};let k=0;for(const ch of symbols){const t=aa[k%aa.length]+ch;map[ch]=t;inv[t]=ch;k++}const more='abcdefghijklmnopqrstuvwxyz0123456789+/= -_.';for(const ch of more){const t=aa[k%aa.length]+(base[k%base.length]);map[ch]=t;inv[t]=ch;k++}return {map,inv}}
function _encode10(s,seed){const rng=_prng(seed);
  let meta={};
  let a=_utf16ToArr(s);
  a=a.reverse();
  const sh=(1+Math.floor(rng()*13))
  meta.t2=sh;for(let i=0;i<a.length;i++)a[i]=(a[i]+sh)%65535;
  const primes=[3,5,7,11,13,17,19,23,29,31];const p=primes[Math.floor(rng()*primes.length)];meta.t3=p;const inv=_modInv(p,65535);meta.t3i=inv;for(let i=0;i<a.length;i++)a[i]=(a[i]*p)%65535;
  const k=(1+Math.floor(rng()*255));meta.t4=k;for(let i=0;i<a.length;i++)a[i]=a[i]^k;
  const s2=(seed^0x9E3779B1)>>>0;const pr=_permute(a,s2);a=pr.out;meta.t5idx=pr.idx;
  const kj=(1+Math.floor(rng()*255));meta.t6=kj;const withJunk=[];for(let i=0;i<a.length;i++){withJunk.push(a[i]);const jv=(a[i]^0xAAAA^kj)&0xFFFF;withJunk.push(jv)}a=withJunk;
  const rot=(1+Math.floor(rng()*15));meta.t9r=rot;for(let i=0;i<a.length;i++)a[i]=_rotl16(a[i],rot);
  let bytes=[];for(let i=0;i<a.length;i++){bytes.push(a[i]&0xFF);bytes.push((a[i]>>>8)&0xFF)}
  let b64=_bytesToB64(Uint8Array.from(bytes));
  let hex=_toHex(b64);
  const chunks=Math.max(2,Math.min(6,Math.floor(rng()*5)+2));meta.t8=chunks;const size=Math.ceil(hex.length/chunks);const parts=[];for(let i=0;i<chunks;i++){parts.push(hex.slice(i*size,(i+1)*size))}hex=parts.reverse().join('');
  const {map}=_chemMap();let chem='';for(let i=0;i<hex.length;i++){const ch=hex[i];const m=map[ch]||map[' '];chem+=m}
  return {data:chem,meta}
}
function _hashLines(src){let h=2166136261>>>0;let lc=0;for(let i=0;i<src.length;i++){const c=src.charCodeAt(i);if(c===10)lc++;h^=c;h=Math.imul(h,16777619)}return {h:(h>>>0).toString(16),lc}}
function _encVarint(n){let v=(n>>>0);const out=[];while(v>=0x80){out.push((v&0x7F)|0x80);v>>>=7}out.push(v);return out}
function _decVarint(buf,i){let shift=0, val=0, pos=i;while(true){const b=buf[pos++];val|=(b&0x7F)<<shift;if(!(b&0x80))break;shift+=7}return {val,pos}}
function _roll(k,b){k^=((k<<5)|(k>>>27))>>>0;k=(Math.imul(k,2654435761)>>>0)^((b+97)>>>0);return k>>>0}
function _encrypt(bytes,key){let k=key>>>0;const out=new Uint8Array(bytes.length);for(let i=0;i<bytes.length;i++){k=_roll(k,bytes[i]);out[i]=bytes[i]^((k>>>((i%4)*8))&0xFF)}return {out,key:k}}
function _buildVM(encPayload,meta,guards){const n1='_0x'+(Math.random().toString(16).slice(2));const n2='_0x'+(Math.random().toString(16).slice(2));const n3='_0x'+(Math.random().toString(16).slice(2));const n4='_0x'+(Math.random().toString(16).slice(2));const n5='_0x'+(Math.random().toString(16).slice(2));const n6='_0x'+(Math.random().toString(16).slice(2));const n7='_0x'+(Math.random().toString(16).slice(2));const n8='_0x'+(Math.random().toString(16).slice(2));const n9='_0x'+(Math.random().toString(16).slice(2));const n10='_0x'+(Math.random().toString(16).slice(2));
  const dn='_0x'+(Math.random().toString(16).slice(2));
  const gJSON=JSON.stringify(guards);
  const mJSON=JSON.stringify(meta);
  const pB64=_bytesToB64(encPayload);
  return `
${dn}=(function(){
function ${n1}(d,m){return d}
function ${n2}(d,m){return d}
function ${n3}(d,m){return d}
function ${n4}(d,m){return d}
function ${n5}(d,m){return d}
function ${n6}(d,m){return d}
function ${n7}(d,m){return d}
function ${n8}(d,m){return d}
function ${n9}(d,m){return d}
function ${n10}(d,m){return d}
function _V(b){let s=0,v=0,p=0;while(true){const x=b[p++];v|=(x&127)<<s;if(!(x&128))break;s+=7}return [v>>>0,p]}
function _R(k,b){k^=((k<<5)|(k>>>27))>>>0;k=(Math.imul(k,2654435761)>>>0)^((b+97)>>>0);return k>>>0}
function _D(buf,key){let k=key>>>0;const out=new Uint8Array(buf.length);for(let i=0;i<buf.length;i++){k=_R(k,buf[i]);out[i]=buf[i]^((k>>>((i%4)*8))&255)}return out}
function _I(s){const A=(function(){const map={};const inv={};(function(){const base='ABCDEFGHIJKLMNOPQRSTUVWXYZ';const aa=['GL','AL','VA','LE','IL','ME','PH','TR','TY','AS','GL','SE','TH','LY','AR','HI','PR','CY','SE','SE','SP','ZN','FE','CU','MN','CO'];let k=0;for(const ch of base){const t=aa[k%aa.length]+ch;map[ch]=t;inv[t]=ch;k++}const more='abcdefghijklmnopqrstuvwxyz0123456789+/= -_.';for(const ch of more){const t=aa[k%aa.length]+(base[k%base.length]);map[ch]=t;inv[t]=ch;k++}return {map,inv}})();return {map,inv}})();let hx='';for(let i=0;i<s.length;i+=2){const dg=s.slice(i,i+2);hx+=A.inv[dg]||' '}const c=${meta.str[0].t8};const sz=Math.ceil(hx.length/c);const pt=[];for(let i=0;i<c;i++){pt.push(hx.slice(i*sz,(i+1)*sz))}hx=pt.reverse().join('');const b64=(function(h){let r='';for(let i=0;i<h.length;i+=2){r+=String.fromCharCode(parseInt(h.slice(i,i+2),16))}return r})(hx);const by=Buffer.from(b64,'base64');let a=[];for(let i=0;i<by.length;i+=2){a.push(by[i]|(by[i+1]<<8))}const rb=${meta.str[0].t9r};for(let i=0;i<a.length;i++)a[i]=((a[i]&65535)>>>rb)|((a[i]<<((16-rb)&15))&65535);const rec=[];for(let i=0;i<a.length;i+=2){rec.push(a[i])}a=rec;const idx=${JSON.stringify(meta.str[0].t5idx)};{const out=new Array(a.length);for(let i=0;i<a.length;i++)out[idx[i]]=a[i];a=out}const k=${meta.str[0].t4};for(let i=0;i<a.length;i++)a[i]=a[i]^k;const invp=${meta.str[0].t3i};for(let i=0;i<a.length;i++)a[i]=(a[i]*invp)%65535;const sh=${meta.str[0].t2};for(let i=0;i<a.length;i++){let v=(a[i]-sh)%65535;a[i]=v<0?v+65535:v}a=a.reverse();let st='';for(let i=0;i<a.length;i++)st+=String.fromCharCode(a[i]&65535);return st}
function ${dn}(){const G=${gJSON};const META=${mJSON};try{if((G.lc^G.h.length)!==((function(){return G.lc^G.h.length})()))return}catch(e){}
if(typeof global!=='undefined'&&global.process&&global.process.execArgv&&global.process.execArgv.join(' ').includes('inspect')){setTimeout(function(){process.exit(0)},10)}
const t0=Date.now();
const raw=Buffer.from('${pB64}','base64');
let k=META.k>>>0;
const dec=_D(raw,k);
const t1=Date.now();
if(t1-t0>500&&t1-t0<1e4){ } else {}
let p=0;let cur=0;const read=()=>{let s=0,v=0;let c=0;while(true){const b=dec[p++];k=_R(k,b);const bb=b^((k>>>((p%4)*8))&255);v|=(bb&127)<<s;c++;if(!(bb&128))break;s+=7; if(c>5)break}return v>>>0};
const table=META.op;
const stk=[];let run=true;let state=0;let opaque=0;while(run){switch(state){case 0: state=1;break;case 1: if(p>=dec.length){state=99;break} const tag=read(); cur=table[tag]||-1; state=2; break; case 2: if(cur===0){const i=read(); stk.push(_I(META.s[i])); state=3} else if(cur===1){const v=stk.pop(); console.log(v); state=3} else if(cur===2){opaque^=read(); state=3} else if(cur===3){k=_R(k,read()); state=3} else { state=3 } break; case 3: state=(opaque&1)?1:1; break; case 99: run=false; break; default: state=99; break }} }
return ${dn}
})();
(${dn})();
`}
function _makePolymorphicOpcodes(){const ids=new Set();while(ids.size<16){ids.add(_r(10,400))}const arr=[...ids];return {map:{[arr[0]]:0,[arr[1]]:1,[arr[2]]:2,[arr[3]]:3},ids:arr.slice(0,4)}}
function _emitEncryptedProgram(encodedStrs){const poly=_makePolymorphicOpcodes();const opToId={0:poly.ids[0],1:poly.ids[1],2:poly.ids[2],3:poly.ids[3]};const seq=[];const push=(op,...args)=>{seq.push(opToId[op],...args)};push(2, _r(0,255));for(let i=0;i<_r(1,3);i++){push(3,_r(1,9999))}
push(0,0);
push(1);
const bytes=[];for(let i=0;i<seq.length;i++){const v=seq[i];const enc=_encVarint(v);for(const b of enc)bytes.push(b)}const key=_s()>>>0;const {out}=_encrypt(Uint8Array.from(bytes),key);return {payload:out,meta:{k:key,op:poly.map,s:encodedStrs.map(e=>e.data),str:[encodedStrs[0].meta]}}}
function main(){const argv=process.argv.slice(2);if(argv.length<1){console.error('usage: node obf.js input.js');process.exit(1)}const inFile=path.isAbsolute(argv[0])?argv[0]:path.join(process.cwd(),argv[0]);const src=fs.readFileSync(inFile,'utf8');const m=src.match(/console\.log\((['"`])([\s\S]*?)\1\)/);if(!m){console.error('only demo: console.log("...") supported');process.exit(1)}const s=m[2];const seed=_s();const enc=_encode10(s,seed);const program=_emitEncryptedProgram([enc]);const guards=_hashLines(src);const out=_buildVM(program.payload,program.meta,guards);const outPath=path.join(path.dirname(inFile),'output.js');fs.writeFileSync(outPath,out)}
main()