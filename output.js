
_0x4e1621b0d9e43=(function(){
function _0xbc5d2c645d237(d,m){return d}
function _0x0c27b49955da1(d,m){return d}
function _0xac007a38f575f(d,m){return d}
function _0x9bdfe077f0fdd(d,m){return d}
function _0x3f6a18116b332(d,m){return d}
function _0xf20042ad6bd13(d,m){return d}
function _0xca7dc80e2fe87(d,m){return d}
function _0x5fb398cf9c1cc(d,m){return d}
function _0x06411f271e0a2(d,m){return d}
function _0x903b87939259(d,m){return d}
function _V(b){let s=0,v=0,p=0;while(true){const x=b[p++];v|=(x&127)<<s;if(!(x&128))break;s+=7}return [v>>>0,p]}
function _R(k,b){k^=((k<<5)|(k>>>27))>>>0;k=(Math.imul(k,2654435761)>>>0)^((b+97)>>>0);return k>>>0}
function _D(buf,key){let k=key>>>0;const out=new Uint8Array(buf.length);for(let i=0;i<buf.length;i++){k=_R(k,buf[i]);out[i]=buf[i]^((k>>>((i%4)*8))&255)}return out}
function _I(s){const A=(function(){const map={};const inv={};(function(){const base='ABCDEFGHIJKLMNOPQRSTUVWXYZ';const aa=['GL','AL','VA','LE','IL','ME','PH','TR','TY','AS','GL','SE','TH','LY','AR','HI','PR','CY','SE','SE','SP','ZN','FE','CU','MN','CO'];let k=0;for(const ch of base){const t=aa[k%aa.length]+ch;map[ch]=t;inv[t]=ch;k++}const more='abcdefghijklmnopqrstuvwxyz0123456789+/= -_.';for(const ch of more){const t=aa[k%aa.length]+(base[k%base.length]);map[ch]=t;inv[t]=ch;k++}return {map,inv}})();return {map,inv}})();let hx='';for(let i=0;i<s.length;i+=2){const dg=s.slice(i,i+2);hx+=A.inv[dg]||' '}const c=2;const sz=Math.ceil(hx.length/c);const pt=[];for(let i=0;i<c;i++){pt.push(hx.slice(i*sz,(i+1)*sz))}hx=pt.reverse().join('');const b64=(function(h){let r='';for(let i=0;i<h.length;i+=2){r+=String.fromCharCode(parseInt(h.slice(i,i+2),16))}return r})(hx);const by=Buffer.from(b64,'base64');let a=[];for(let i=0;i<by.length;i+=2){a.push(by[i]|(by[i+1]<<8))}const rb=13;for(let i=0;i<a.length;i++)a[i]=((a[i]&65535)>>>rb)|((a[i]<<((16-rb)&15))&65535);const rec=[];for(let i=0;i<a.length;i+=2){rec.push(a[i])}a=rec;const idx=[7,5,2,8,12,4,9,6,11,10,0,1,3];{const out=new Array(a.length);for(let i=0;i<a.length;i++)out[idx[i]]=a[i];a=out}const k=23;for(let i=0;i<a.length;i++)a[i]=a[i]^k;const invp=63421;for(let i=0;i<a.length;i++)a[i]=(a[i]*invp)%65535;const sh=5;for(let i=0;i<a.length;i++){let v=(a[i]-sh)%65535;a[i]=v<0?v+65535:v}a=a.reverse();let st='';for(let i=0;i<a.length;i++)st+=String.fromCharCode(a[i]&65535);return st}
function _0x4e1621b0d9e43(){const G={"h":"3dab2d9c","lc":1};const META={"k":3644797852,"op":{"18":1,"202":3,"251":2,"308":0},"s":["LEDALBILEASJILEPHGPHGTYITRHTYIILETYIMEFALBPHGLEDILEASJMEFPHGPHGALBLEDGLAILEPHGPHGMEFILEPHGMEFALBLEDASJILELEDMEFVACPHGTYIMEFASJMEFTYIMEFVACILEILEMEFALBMEFALBMEFGLAMEFMEFMEFMEFLEDTYIILEMEFMEFTRHLEDALBILEALBLEDLEDLEDLEDMEFTRHPHGTRHILEMEFPHGPHGILEPHGILEPHGPHGPHGPHGTYIILEMEFTRHPHGMEFALBTRHLEDPHGMEFMEFTRHPHGLEDLEDGLAILETYIILELEDILEPHGMEFGLAILEILEILEPHGPHGPHGPHGTYIILEMEFTRHPHGMEFVACPHGALBILEALBMEFVACLEDTYIMEFMEFMEFMEFLEDTYIILEMEFMEFTRH"],"str":[{"t2":5,"t3":31,"t3i":63421,"t4":23,"t5idx":[7,5,2,8,12,4,9,6,11,10,0,1,3],"t6":130,"t9r":13,"t8":2}]};try{if((G.lc^G.h.length)!==((function(){return G.lc^G.h.length})()))return}catch(e){}
if(typeof global!=='undefined'&&global.process&&global.process.execArgv&&global.process.execArgv.join(' ').includes('inspect')){setTimeout(function(){process.exit(0)},10)}
const t0=Date.now();
const raw=Buffer.from('cEiUkOLXZr3WrS2LZ6UpKQ==','base64');
let k=META.k>>>0;
const dec=_D(raw,k);
const t1=Date.now();
if(t1-t0>500&&t1-t0<1e4){ } else {}
let p=0;let cur=0;const read=()=>{let s=0,v=0;let c=0;while(true){const b=dec[p++];k=_R(k,b);const bb=b^((k>>>((p%4)*8))&255);v|=(bb&127)<<s;c++;if(!(bb&128))break;s+=7; if(c>5)break}return v>>>0};
const table=META.op;
const stk=[];let run=true;let state=0;let opaque=0;while(run){switch(state){case 0: state=1;break;case 1: if(p>=dec.length){state=99;break} const tag=read(); cur=table[tag]||-1; state=2; break; case 2: if(cur===0){const i=read(); stk.push(_I(META.s[i])); state=3} else if(cur===1){const v=stk.pop(); console.log(v); state=3} else if(cur===2){opaque^=read(); state=3} else if(cur===3){k=_R(k,read()); state=3} else { state=3 } break; case 3: state=(opaque&1)?1:1; break; case 99: run=false; break; default: state=99; break }} }
return _0x4e1621b0d9e43
})();
(_0x4e1621b0d9e43)();
