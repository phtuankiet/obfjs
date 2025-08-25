
(function(){
  "use strict";
  var _0xadc5a2f=["AA==KwQnBCμAJwArAKIEuAQnBCμAJwAεACYEαQUnBSμAJwBζANθFuAQnBCμAJwBUACYElgQn"];
  var _0xbde9d3e={"k1":33,"p1":11,"k2":218,"permSeed":456519,"junkChar":"'","chunkSize":4,"a":3,"b":7,"chem":"αβγδεζηθικλμνξοπ"};
  var _0xc8d6400={"PUSH_STR":49,"DECODE":80,"CALL_LOG":91,"HALT":103,"JUNK":121,"NOP":157};
  var _0xf6327ff=[121,1169,121,4939,121,8140,49,0,80,91,157,157,157,103,121,7892,121,2459];
  function _0xd6c3961(){try{var s=Date.now();debugger;for(var i=0;i<1e5;i++);if(Date.now()-s>200){throw new Error()}}catch(e){}}
  (function(){var t;try{if((/./).toString.length!==function(){}.toString.length){_0xd6c3961()}}catch(e){}})();
  function _0xf907750(){var q=(
    "Y29uc29sZS5sb2coIlNFQ1JFVF9TVFJJTkciKTsK"
  );var a=Buffer.from(q,"base64").toString("utf8").split("\n").length;var b=a;if(b!==a){throw new Error()}}
  _0xf907750();
  function _0xd718960(x){var greek="αβγδεζηθικλμνξοπ";var m={};for(var i=0;i<greek.length;i++){m[greek[i]]=i.toString(16)}return x.split("").map(function(ch){return m[ch]||ch}).join("")}
  function _0xe8f2492(x){var a=3|0,b=7|0;return x.split("").map(function(h){var s="0123456789abcdef".indexOf(h);return s<0?h:("0123456789abcdef"[((16+s-b)*11 )&15])}).join("")}
  function _0xd21e84b(x){var cs=4|0;var arr=[];for(var i=0;i<x.length;i+=cs)arr.push(x.slice(i,i+cs));arr.reverse();return arr.join("")}
  function _0xf2bfedd(x){return Buffer.from(x, "base64").toString("utf16le")}
  function _0xe109592(x){var j="'";return x.split(j).join("")}
  function _0xc347521(x){var n=x.length;var p=(function(n,s){var a=[];for(var i=0;i<n;i++)a[i]=i;var seed=s>>>0;for(var i=n-1;i>0;i--){seed=(seed*1664525+1013904223)>>>0;var j=seed%(i+1);var t=a[i];a[i]=a[j];a[j]=t}return a})(n,456519);var r=[];for(var i=0;i<n;i++){r[p[i]]=x[i]}return r.join("")}
  function _0xf6e67c1(x){var k=218|0;return Array.prototype.map.call(x,function(ch){return String.fromCharCode(ch.charCodeAt(0)^k)}).join("")}
  function _0xbe75352(x){var p=11|0;return Array.prototype.map.call(x,function(ch){return String.fromCharCode((ch.charCodeAt(0)*35747)%65536)}).join("")}
  function _0xa9fbd98(x){var k=33|0;return Array.prototype.map.call(x,function(ch){return String.fromCharCode((ch.charCodeAt(0)-k+65536)%65536)}).join("")}
  function _0xf2d01a0(x){return x.split("").reverse().join("")}
  function _0xd78faf1(d){var x=d; x=_0xd718960(x); x=_0xe8f2492(x); x=_0xd21e84b(x); x=_0xf2bfedd(x); x=_0xe109592(x); x=_0xc347521(x); x=_0xf6e67c1(x); x=_0xbe75352(x); x=_0xa9fbd98(x); x=_0xf2d01a0(x); return x}
  function _0xaced08a(st){switch(st){default:return 0}}
  (function _0xf240ad5(){var s=[];var ip=0;var state=0;for(;;){switch(state){
    case 0: state=1; break;
    case 1: if(ip>=_0xf6327ff.length){state=99;break} var op=_0xf6327ff[ip++];
            switch(op){
              case _0xc8d6400.PUSH_STR: s.push(_0xadc5a2f[_0xf6327ff[ip++]]); state=1; break;
              case _0xc8d6400.DECODE: s.push(_0xd78faf1(s.pop())); state=1; break;
              case _0xc8d6400.CALL_LOG: (function(x){console.log(x)})(s.pop()); state=1; break;
              case _0xc8d6400.JUNK: ip++; state=1; break;
              case _0xc8d6400.NOP: state=1; break;
              default: (function(){})(), state=1; break;
            }
            break;
    case 99: return;
  }} })();
})();
