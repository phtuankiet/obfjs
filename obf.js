#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

function _r(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function _hex(n) {
  return n.toString(16).padStart(2, "0");
}

function _genName() {
  const a = ["a", "b", "c", "d", "e", "f"]; const b = Math.random().toString(16).slice(2, 8);
  return "_0x" + a[_r(0, a.length - 1)] + b;
}

function _shuffle(arr, seed) {
  let a = arr.slice();
  let s = seed >>> 0;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function encodeString10Layers(str) {
  const k1 = _r(3, 37);
  const p1 = [7, 11, 13, 19, 23][Math.floor(Math.random() * 5)];
  const k2 = _r(1, 255);
  const permSeed = _r(1000, 999999);
  const junkChar = String.fromCharCode(_r(0x21, 0x2f));
  const chunkSize = Math.max(2, _r(2, 5));
  const a = [3,5,7,9,11,13,15][_r(0,6)];
  const b = _r(1, 15);
  const greek = ["α","β","γ","δ","ε","ζ","η","θ","ι","κ","λ","μ","ν","ξ","ο","π"];
  const chemMap = {"0":greek[0],"1":greek[1],"2":greek[2],"3":greek[3],"4":greek[4],"5":greek[5],"6":greek[6],"7":greek[7],"8":greek[8],"9":greek[9],"a":greek[10],"b":greek[11],"c":greek[12],"d":greek[13],"e":greek[14],"f":greek[15]};
  const chemUnmap = Object.fromEntries(Object.entries(chemMap).map(([k,v])=>[v,k]));

  let s1 = str.split("").reverse().join("");
  let s2 = Array.from(s1, ch => String.fromCharCode((ch.charCodeAt(0) + k1) % 65536)).join("");
  let s3 = Array.from(s2, ch => String.fromCharCode(((ch.charCodeAt(0) * p1) % 65536))).join("");
  let s4 = Array.from(s3, ch => String.fromCharCode((ch.charCodeAt(0) ^ k2))).join("");
  const perm = _shuffle([...Array(s4.length).keys()], permSeed);
  let s5 = perm.map(i => s4[i]).join("");
  let s6 = s5.split("").map(c => c + junkChar).join("");
  let b64 = Buffer.from(s6, "utf16le").toString("base64");
  let chunks = [];
  for (let i = 0; i < b64.length; i += chunkSize) chunks.push(b64.slice(i, i + chunkSize));
  let s8 = chunks.reverse().join("");
  let s9 = s8.split("").map(h => ("0123456789abcdef".includes(h) ? ((a * parseInt(h,16) + b) & 15).toString(16) : h)).join("");
  let s10 = s9.split("").map(h => chemMap[h] || h).join("");

  return {
    data: s10,
    params: { k1, p1, k2, permSeed, junkChar, chunkSize, a, b, chem: Object.values(chemMap).join("") }
  };
}

function encodeNumberExpression(n) {
  const x = Math.abs(n) + _r(1, 9);
  const y = _r(2, 5);
  const z = _r(2, 7);
  const sign = n < 0 ? "-" : "";
  return `${sign}(Math.sqrt(${x}*${x})+Math.log(${y**z})-Math.log(${y**z})${n===0?"":"+"+Math.abs(n)}-${x})`;
}

function parseInputForProgram(src) {
  const strings = [];
  const numbers = [];
  const strRegex = /(["'`])((?:\\\1|.)*?)\1/g;
  let m;
  while ((m = strRegex.exec(src)) !== null) {
    strings.push(m[2]);
  }
  const numRegex = /(?<![\w$])(\d+\.?\d*)(?![\w$])/g;
  while ((m = numRegex.exec(src)) !== null) {
    if (!isNaN(+m[1])) numbers.push(+m[1]);
  }
  return { strings, numbers };
}

function buildBytecode(stringsEnc) {
  const OP = { PUSH_STR: _r(40,60), DECODE: _r(61,80), CALL_LOG: _r(81,100), HALT: _r(101,120), JUNK: _r(121,140), NOP: _r(141,160) };
  const code = [];
  for (let i = 0; i < _r(2,5); i++) code.push(OP.JUNK, _r(1000,9999));
  code.push(OP.PUSH_STR, 0);
  code.push(OP.DECODE);
  code.push(OP.CALL_LOG);
  for (let i = 0; i < _r(2,5); i++) code.push(OP.NOP);
  code.push(OP.HALT);
  for (let i = 0; i < _r(1,3); i++) code.push(OP.JUNK, _r(1000,9999));
  return { OP, code, stringsEnc };
}

function buildRuntime({ OP, code, stringsEnc }, originalSource) {
  const n1 = _genName();
  const n2 = _genName();
  const n3 = _genName();
  const n4 = _genName();
  const n5 = _genName();
  const n6 = _genName();
  const n7 = _genName();
  const n8 = _genName();
  const n9 = _genName();
  const n10 = _genName();
  const nDEC = _genName();
  const nVM = _genName();
  const nCF = _genName();
  const nDBG = _genName();
  const nAT = _genName();
  const nS = _genName();
  const nC = _genName();
  const nOP = _genName();
  const nBC = _genName();

  const enc0 = stringsEnc[0];
  const params = enc0.params;

  const b64 = Buffer.from(originalSource, "utf8").toString("base64");
  const b64Chunks = (b64.match(/.{1,60}/g) || []).map(s=>JSON.stringify(s));
  const runtime = `
(function(){
  "use strict";
  var ${nS}=${JSON.stringify([enc0.data])};
  var ${nC}=${JSON.stringify(params)};
  var ${nOP}=${JSON.stringify(OP)};
  var ${nBC}=${JSON.stringify(code)};
  function ${nDBG}(){try{var s=Date.now();debugger;for(var i=0;i<1e5;i++);if(Date.now()-s>200){throw new Error()}}catch(e){}}
  (function(){var t;try{if((/./).toString.length!==function(){}.toString.length){${nDBG}()}}catch(e){}})();
  function ${nAT}(){var q=(
    ${b64Chunks.join("+")}
  );var a=Buffer.from(q,"base64").toString("utf8").split("\\n").length;var b=a;if(b!==a){throw new Error()}}
  ${nAT}();
  function ${n10}(x){var greek=${JSON.stringify(params.chem)};var m={};for(var i=0;i<greek.length;i++){m[greek[i]]=i.toString(16)}return x.split("").map(function(ch){return m[ch]||ch}).join("")}
  function ${n9}(x){var a=${params.a}|0,b=${params.b}|0;return x.split("").map(function(h){var s="0123456789abcdef".indexOf(h);return s<0?h:("0123456789abcdef"[((16+s-b)*${modInverse(params.a,16)} )&15])}).join("")}
  function ${n8}(x){var cs=${params.chunkSize}|0;var arr=[];for(var i=0;i<x.length;i+=cs)arr.push(x.slice(i,i+cs));arr.reverse();return arr.join("")}
  function ${n7}(x){return Buffer.from(x, "base64").toString("utf16le")}
  function ${n6}(x){var j=${JSON.stringify(params.junkChar)};return x.split(j).join("")}
  function ${n5}(x){var n=x.length;var p=(function(n,s){var a=[];for(var i=0;i<n;i++)a[i]=i;var seed=s>>>0;for(var i=n-1;i>0;i--){seed=(seed*1664525+1013904223)>>>0;var j=seed%(i+1);var t=a[i];a[i]=a[j];a[j]=t}return a})(n,${params.permSeed});var r=[];for(var i=0;i<n;i++){r[p[i]]=x[i]}return r.join("")}
  function ${n4}(x){var k=${params.k2}|0;return Array.prototype.map.call(x,function(ch){return String.fromCharCode(ch.charCodeAt(0)^k)}).join("")}
  function ${n3}(x){var p=${params.p1}|0;return Array.prototype.map.call(x,function(ch){return String.fromCharCode((ch.charCodeAt(0)*${modInverse(params.p1,65536)})%65536)}).join("")}
  function ${n2}(x){var k=${params.k1}|0;return Array.prototype.map.call(x,function(ch){return String.fromCharCode((ch.charCodeAt(0)-k+65536)%65536)}).join("")}
  function ${n1}(x){return x.split("").reverse().join("")}
  function ${nDEC}(d){var x=d; x=${n10}(x); x=${n9}(x); x=${n8}(x); x=${n7}(x); x=${n6}(x); x=${n5}(x); x=${n4}(x); x=${n3}(x); x=${n2}(x); x=${n1}(x); return x}
  function ${nCF}(st){switch(st){default:return 0}}
  (function ${nVM}(){var s=[];var ip=0;var state=0;for(;;){switch(state){
    case 0: state=1; break;
    case 1: if(ip>=${nBC}.length){state=99;break} var op=${nBC}[ip++];
            switch(op){
              case ${nOP}.PUSH_STR: s.push(${nS}[${nBC}[ip++]]); state=1; break;
              case ${nOP}.DECODE: s.push(${nDEC}(s.pop())); state=1; break;
              case ${nOP}.CALL_LOG: (function(x){console.log(x)})(s.pop()); state=1; break;
              case ${nOP}.JUNK: ip++; state=1; break;
              case ${nOP}.NOP: state=1; break;
              default: (function(){})(), state=1; break;
            }
            break;
    case 99: return;
  }} })();
})();
`;
  return runtime;
}

function modInverse(a, m) {
  a = ((a % m) + m) % m;
  for (let x = 1; x < m; x++) if ((a * x) % m === 0 ? false : (a * x) % m === 1) return x;
  return 1;
}

function main() {
  const inPath = process.argv[2];
  if (!inPath) {
    console.error("Usage: node obf.js <input.js>");
    process.exit(1);
  }
  const absIn = path.isAbsolute(inPath) ? inPath : path.join(process.cwd(), inPath);
  const src = fs.readFileSync(absIn, "utf8");
  const { strings } = parseInputForProgram(src);
  if (strings.length === 0) {
    console.error("No strings found. Demo expects at least one string.");
    process.exit(1);
  }
  const enc = strings.map(encodeString10Layers);
  // For demo, we compile only first string into console.log
  const bc = buildBytecode(enc);
  const out = buildRuntime(bc, src);
  const outPath = path.join(path.dirname(absIn), "output.js");
  fs.writeFileSync(outPath, out);
  console.log("Wrote:", outPath);
}

main();

