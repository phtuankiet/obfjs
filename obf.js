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
function _decode10(data,meta){const {inv}=_chemMap();let hex='';for(let i=0;i<data.length;i+=2){const dg=data.slice(i,i+2);hex+=inv[dg]||' '}
  const chunks=meta.t8;const size=Math.ceil(hex.length/chunks);const parts=[];for(let i=0;i<chunks;i++){parts.push(hex.slice(i*size,(i+1)*size))}hex=parts.reverse().join('');
  const b64=_fromHex(hex).toString('utf8');const bytes=_b64ToBytes(b64);let a=[];for(let i=0;i<bytes.length;i+=2){a.push(bytes[i]|(bytes[i+1]<<8))}
  const rot=meta.t9r;for(let i=0;i<a.length;i++)a[i]=_rotr16(a[i],rot);
  const rec=[];for(let i=0;i<a.length;i+=2){rec.push(a[i])}a=rec;
  const idx=meta.t5idx;a=_unpermute(a,idx);
  const k=meta.t4;for(let i=0;i<a.length;i++)a[i]=a[i]^k;
  const invp=meta.t3i;for(let i=0;i<a.length;i++)a[i]=(Math.imul(a[i],invp))%65535;
  const sh=meta.t2;for(let i=0;i<a.length;i++)a[i]=(a[i]-sh)%65535<0?((a[i]-sh)%65535)+65535:(a[i]-sh)%65535;
  a=a.reverse();
  return _arrToUtf16(a)
}
function _hashLines(src){let h=2166136261>>>0;let lc=0;for(let i=0;i<src.length;i++){const c=src.charCodeAt(i);if(c===10)lc++;h^=c;h=Math.imul(h,16777619)}return {h:(h>>>0).toString(16),lc}}
function _buildVM(bytecode,encStrs,metas,guards){const n1='_0x'+(Math.random().toString(16).slice(2));const n2='_0x'+(Math.random().toString(16).slice(2));const n3='_0x'+(Math.random().toString(16).slice(2));const n4='_0x'+(Math.random().toString(16).slice(2));const n5='_0x'+(Math.random().toString(16).slice(2));const n6='_0x'+(Math.random().toString(16).slice(2));const n7='_0x'+(Math.random().toString(16).slice(2));const n8='_0x'+(Math.random().toString(16).slice(2));const n9='_0x'+(Math.random().toString(16).slice(2));const n10='_0x'+(Math.random().toString(16).slice(2));
  const dn='_0x'+(Math.random().toString(16).slice(2));
  const metaJSON=JSON.stringify(metas);
  const strJSON=JSON.stringify(encStrs);
  const bcJSON=JSON.stringify(bytecode);
  const gJSON=JSON.stringify(guards);
  return `
${dn}=(function(){
function ${n1}(d,m){return (function(x){return x})(d).length?d:d}
function ${n2}(d,m){return d}
function ${n3}(d,m){return d}
function ${n4}(d,m){return d}
function ${n5}(d,m){return d}
function ${n6}(d,m){return d}
function ${n7}(d,m){return d}
function ${n8}(d,m){return d}
function ${n9}(d,m){return d}
function ${n10}(d,m){return d}
function _r16(v,r){r&=15;return ((v<<r)&65535)|((v&65535)>>>((16-r)&15))}
function _rr16(v,r){r&=15;return ((v&65535)>>>r)|((v<<((16-r)&15))&65535)}
function _hx(s){let r='';for(let i=0;i<s.length;i++){const h=s.charCodeAt(i).toString(16).padStart(2,'0');r+=h}return r}
function _ux(h){let s='';for(let i=0;i<h.length;i+=2){s+=String.fromCharCode(parseInt(h.slice(i,i+2),16))}return s}
function _bA(b){return Buffer.from(b,'base64')}
function _bS(u){return Buffer.from(u).toString('base64')}
function _i(d,m){const A=(function(){const map={};const inv={};(function(){const base='ABCDEFGHIJKLMNOPQRSTUVWXYZ';const aa=['GL','AL','VA','LE','IL','ME','PH','TR','TY','AS','GL','SE','TH','LY','AR','HI','PR','CY','SE','SE','SP','ZN','FE','CU','MN','CO'];let k=0;for(const ch of base){const t=aa[k%aa.length]+ch;map[ch]=t;inv[t]=ch;k++}const more='abcdefghijklmnopqrstuvwxyz0123456789+/= -_.';for(const ch of more){const t=aa[k%aa.length]+(base[k%base.length]);map[ch]=t;inv[t]=ch;k++}return {map,inv}})();return {map,inv}})();let hx='';for(let i=0;i<d.length;i+=2){const dg=d.slice(i,i+2);hx+=A.inv[dg]||' '}const c=m.t8;const sz=Math.ceil(hx.length/c);const pt=[];for(let i=0;i<c;i++){pt.push(hx.slice(i*sz,(i+1)*sz))}hx=pt.reverse().join('');const b64=_ux(hx);const by=_bA(b64);let a=[];for(let i=0;i<by.length;i+=2){a.push(by[i]|(by[i+1]<<8))}const rb=m.t9r;for(let i=0;i<a.length;i++)a[i]=_rr16(a[i],rb);const rec=[];for(let i=0;i<a.length;i+=2){rec.push(a[i])}a=rec;const idx=m.t5idx;{const out=new Array(a.length);for(let i=0;i<a.length;i++)out[idx[i]]=a[i];a=out}const k=m.t4;for(let i=0;i<a.length;i++)a[i]=a[i]^k;const invp=m.t3i;for(let i=0;i<a.length;i++)a[i]=(a[i]*invp)%65535;const sh=m.t2;for(let i=0;i<a.length;i++){let v=(a[i]-sh)%65535;a[i]=v<0?v+65535:v}a=a.reverse();let s='';for(let i=0;i<a.length;i++)s+=String.fromCharCode(a[i]&65535);return s}
function ${dn}(){
const G=${gJSON};
try{const x=Buffer.from('', 'hex');}catch(e){}
if((G.lc^G.h.length)!==((function(){return G.lc^G.h.length})())){process.exit(0)}
if(typeof global!=='undefined'&&global.process&&global.process.execArgv&&global.process.execArgv.join(' ').includes('inspect')){setTimeout(function(){process.exit(0)},10)}
setTimeout(function(){if(Function.prototype.toString.call(function(){})!==Function.prototype.toString.call(function(){debugger})){}},0)
const STR=${strJSON};
const META=${metaJSON};
const BC=${bcJSON};
const S=[];const D={};
for(let i=0;i<STR.length;i++){D[i]=_i(STR[i],META[i])}
let ip=0;let st=[];let sw=0;let run=true;const J=[function(){},function(){let q=0;for(let i=0;i<10;i++){q=(q+i)%7}},function(){},function(){},function(){}];
while(run){switch(sw){
case 0:{sw=1;break}
case 1:{if(ip>=BC.length){sw=4;break}const op=BC[ip++];sw=2;break}
case 2:{const op=BC[ip-1];if(op===0){const idx=BC[ip++];st.push(D[idx]);sw=1;break}else if(op===1){const v=st.pop();console.log(v);sw=1;break}else if(op===2){J[1]();sw=1;break}else if(op===3){J[0]();sw=1;break}else{sw=3;break}} 
case 3:{J[2]();sw=1;break}
case 4:{run=false;break}
default:{sw=4;break}
}}
}
return ${dn}
})();
(${dn})();
`}
function main(){const argv=process.argv.slice(2);if(argv.length<1){console.error('usage: node obf.js input.js');process.exit(1)}const inFile=path.isAbsolute(argv[0])?argv[0]:path.join(process.cwd(),argv[0]);const src=fs.readFileSync(inFile,'utf8');const m=src.match(/console\.log\((['"`])([\s\S]*?)\1\)/);if(!m){console.error('only demo: console.log("...") supported');process.exit(1)}const s=m[2];const seed=_s();const {data,meta}=_encode10(s,seed);const encStrs=[data];const metas=[meta];const bytecode=[];bytecode.push(2);bytecode.push(0);bytecode.push(0);bytecode.push(2);bytecode.push(1);
const guards=_hashLines(src);
const out=_buildVM(bytecode,encStrs,metas,guards);const outPath=path.join(path.dirname(inFile),'output.js');fs.writeFileSync(outPath,out);}
main()