const data="NQNQQLINQMAMNQMIANQMHPNQQHNNQMHPNQQEMNQQFQNQQFQNQQEMNQMCRNQQHNNQAQHNQ";
const params={k1:31,p1:19,k2:209,permSeed:449436,junkChar:"(",chunkSize:5,a:3,b:5,chem:"αβγδεζηθικλμνξοπ"};
function f10(x){const greek=params.chem;const m={};for(let i=0;i<greek.length;i++){m[greek[i]]=i.toString(16)}return x.split("").map(ch=>m[ch]||ch).join("")}
function f9(x){const a=params.a|0,b=params.b|0;const invA=11;return x.split("").map(h=>{const s="0123456789abcdef".indexOf(h);return s<0?h:("0123456789abcdef"[((16+s-b)*invA)&15])}).join("")}
function f8(x){const cs=params.chunkSize|0;const arr=[];for(let i=0;i<x.length;i+=cs)arr.push(x.slice(i,i+cs));arr.reverse();return arr.join("")}
function f7(x){return Buffer.from(x, "base64").toString("utf16le")}
function f6(x){const j=params.junkChar;return x.split(j).join("")}
function shuffle(n,s){const a=[];for(let i=0;i<n;i++)a[i]=i;let seed=s>>>0;for(let i=n-1;i>0;i--){seed=(seed*1664525+1013904223)>>>0;let j=seed%(i+1);let t=a[i];a[i]=a[j];a[j]=t}return a}
function f5(x){const n=x.length;const p=shuffle(n,params.permSeed);const r=[];for(let i=0;i<n;i++){r[p[i]]=x[i]}return r.join("")}
function modInv(a,m){a=((a%m)+m)%m;for(let y=1;y<m;y++){if(((a*y)%m)===1)return y}return 1}
const inv=modInv(params.p1,65535);
function f4(x){const k=params.k2|0;return Array.prototype.map.call(x,ch=>String.fromCharCode(ch.charCodeAt(0)^k)).join("")}
function f3(x){return Array.prototype.map.call(x,ch=>String.fromCharCode((ch.charCodeAt(0)*inv)%65535)).join("")}
function f2(x){const k=params.k1|0;return Array.prototype.map.call(x,ch=>String.fromCharCode((ch.charCodeAt(0)-k+65535)%65535)).join("")}
function f1(x){return x.split("").reverse().join("")}
let x=data; x=f10(x); x=f9(x); x=f8(x); x=f7(x); x=f6(x); x=f5(x); x=f4(x); x=f3(x); x=f2(x); x=f1(x);
console.log(JSON.stringify(x));
