
_0xbd0eba072d70e=(function(){
function _0x5dedc09922fef(d,m){return (function(x){return x})(d).length?d:d}
function _0x13803fa6869fb(d,m){return d}
function _0x55976c37f5687(d,m){return d}
function _0xc650c5008f6b1(d,m){return d}
function _0xc83600b7e3c0a(d,m){return d}
function _0x70f8bafd3cf09(d,m){return d}
function _0x3174651375064(d,m){return d}
function _0xbb0c41f5017da(d,m){return d}
function _0x065f29184e91d(d,m){return d}
function _0xb8c7740b28849(d,m){return d}
function _r16(v,r){r&=15;return ((v<<r)&65535)|((v&65535)>>>((16-r)&15))}
function _rr16(v,r){r&=15;return ((v&65535)>>>r)|((v<<((16-r)&15))&65535)}
function _hx(s){let r='';for(let i=0;i<s.length;i++){const h=s.charCodeAt(i).toString(16).padStart(2,'0');r+=h}return r}
function _ux(h){let s='';for(let i=0;i<h.length;i+=2){s+=String.fromCharCode(parseInt(h.slice(i,i+2),16))}return s}
function _bA(b){return Buffer.from(b,'base64')}
function _bS(u){return Buffer.from(u).toString('base64')}
function _i(d,m){const A=(function(){const map={};const inv={};(function(){const base='ABCDEFGHIJKLMNOPQRSTUVWXYZ';const aa=['GL','AL','VA','LE','IL','ME','PH','TR','TY','AS','GL','SE','TH','LY','AR','HI','PR','CY','SE','SE','SP','ZN','FE','CU','MN','CO'];let k=0;for(const ch of base){const t=aa[k%aa.length]+ch;map[ch]=t;inv[t]=ch;k++}const more='abcdefghijklmnopqrstuvwxyz0123456789+/= -_.';for(const ch of more){const t=aa[k%aa.length]+(base[k%base.length]);map[ch]=t;inv[t]=ch;k++}return {map,inv}})();return {map,inv}})();let hx='';for(let i=0;i<d.length;i+=2){const dg=d.slice(i,i+2);hx+=A.inv[dg]||' '}const c=m.t8;const sz=Math.ceil(hx.length/c);const pt=[];for(let i=0;i<c;i++){pt.push(hx.slice(i*sz,(i+1)*sz))}hx=pt.reverse().join('');const b64=_ux(hx);const by=_bA(b64);let a=[];for(let i=0;i<by.length;i+=2){a.push(by[i]|(by[i+1]<<8))}const rb=m.t9r;for(let i=0;i<a.length;i++)a[i]=_rr16(a[i],rb);const rec=[];for(let i=0;i<a.length;i+=2){rec.push(a[i])}a=rec;const idx=m.t5idx;{const out=new Array(a.length);for(let i=0;i<a.length;i++)out[idx[i]]=a[i];a=out}const k=m.t4;for(let i=0;i<a.length;i++)a[i]=a[i]^k;const invp=m.t3i;for(let i=0;i<a.length;i++)a[i]=(a[i]*invp)%65535;const sh=m.t2;for(let i=0;i<a.length;i++){let v=(a[i]-sh)%65535;a[i]=v<0?v+65535:v}a=a.reverse();let s='';for(let i=0;i<a.length;i++)s+=String.fromCharCode(a[i]&65535);return s}
function _0xbd0eba072d70e(){
const G={"h":"3dab2d9c","lc":1};
try{const x=Buffer.from('', 'hex');}catch(e){}
if((G.lc^G.h.length)!==((function(){return G.lc^G.h.length})())){process.exit(0)}
if(typeof global!=='undefined'&&global.process&&global.process.execArgv&&global.process.execArgv.join(' ').includes('inspect')){setTimeout(function(){process.exit(0)},10)}
setTimeout(function(){if(Function.prototype.toString.call(function(){})!==Function.prototype.toString.call(function(){debugger})){}},0)
const STR=["PHGLEDILEVACPHGALBLEDASJMEFPHGMEFALBILEALBILETYIMEFILEMEFALBLEDLEDLEDLEDMEFTYITRHTRHPHGTRHILEILEMEFVACMEFMEFLEDPHGMEFALBILETYIILEILELEDALBILEVACMEFPHGMEFMEFMEFILEPHGMEFILEPHGTRHALBMEFPHGILEALBPHGALBILEVACPHGTRHPHGVACILEMEFTRHTRHMEFPHGILEVACPHGLEDILEVACPHGALBLEDASJMEFALBTRHTYIPHGTRHMEFVACTRHMEFILEVACMEFILELEDALBMEFVACTRHVACPHGTRHMEFMEFLEDASJMEFMEFILEPHGILEASJMEFPHGMEFALBILEALBILETYIMEFILEMEFMEFTRHGLAPHGMEFILETRHILELEDMEFPHGILETRH"];
const META=[{"t2":5,"t3":29,"t3i":13559,"t4":181,"t5idx":[4,12,8,11,0,3,2,10,5,6,1,9,7],"t6":227,"t9r":11,"t8":6}];
const BC=[2,0,0,2,1];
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
return _0xbd0eba072d70e
})();
(_0xbd0eba072d70e)();
