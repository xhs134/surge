// cover-decrypt.js — Surge 封面解密脚本（CryptoJS AES 内置，MIT 许可）
!function(t,n){"object"==typeof exports?module.exports=exports=n():"function"==typeof define&&define.amd?define([],n):t.CryptoJS=n()}(this,function(){var i,f=Math;if("undefined"!=typeof window&&window.crypto&&(i=window.crypto),"undefined"!=typeof self&&self.crypto&&(i=self.crypto),!(i=!(i=!(i="undefined"!=typeof globalThis&&globalThis.crypto?globalThis.crypto:i)&&"undefined"!=typeof window&&window.msCrypto?window.msCrypto:i)&&"undefined"!=typeof global&&global.crypto?global.crypto:i)&&"function"==typeof require)try{i=require("crypto")}catch(t){}var e=Object.create||function(t){return n.prototype=t,t=new n,n.prototype=null,t};function n(){}var t={},r=t.lib={},o=r.Base={extend:function(t){var n=e(this);return t&&n.mixIn(t),n.hasOwnProperty("init")&&this.init!==n.init||(n.init=function(){n.$super.init.apply(this,arguments)}),(n.init.prototype=n).$super=this,n},create:function(){var t=this.extend();return t.init.apply(t,arguments),t},init:function(){},mixIn:function(t){for(var n in t)t.hasOwnProperty(n)&&(this[n]=t[n]);t.hasOwnProperty("toString")&&(this.toString=t.toString)},clone:function(){return this.init.prototype.extend(this)}},u=r.WordArray=o.extend({init:function(t,n){t=this.words=t||[],this.sigBytes=null!=n?n:4*t.length},toString:function(t){return(t||a).stringify(this)},concat:function(t){var n=this.words,e=t.words,i=this.sigBytes,r=t.sigBytes;if(this.clamp(),i%4)for(var o=0;o<r;o++){var s=e[o>>>2]>>>24-o%4*8&255;n[i+o>>>2]|=s<<24-(i+o)%4*8}else for(var a=0;a<r;a+=4)n[i+a>>>2]=e[a>>>2];return this.sigBytes+=r,this},clamp:function(){var t=this.words,n=this.sigBytes;t[n>>>2]&=4294967295<<32-n%4*8,t.length=f.ceil(n/4)},clone:function(){var t=o.clone.call(this);return t.words=this.words.slice(0),t},random:function(t){for(var n=[],e=0;e<t;e+=4)n.push(function(){if(i){if("function"==typeof i.getRandomValues)try{return i.getRandomValues(new Uint32Array(1))[0]}catch(t){}if("function"==typeof i.randomBytes)try{return i.randomBytes(4).readInt32LE()}catch(t){}}throw new Error("Native crypto module could not be used to get secure random number.")}());return new u.init(n,t)}}),s=t.enc={},a=s.Hex={stringify:function(t){for(var n=t.words,e=t.sigBytes,i=[],r=0;r<e;r++){var o=n[r>>>2]>>>24-r%4*8&255;i.push((o>>>4).toString(16)),i.push((15&o).toString(16))}return i.join("")},parse:function(t){for(var n=t.length,e=[],i=0;i<n;i+=2)e[i>>>3]|=parseInt(t.substr(i,2),16)<<24-i%8*4;return new u.init(e,n/2)}},c=s.Latin1={stringify:function(t){for(var n=t.words,e=t.sigBytes,i=[],r=0;r<e;r++){var o=n[r>>>2]>>>24-r%4*8&255;i.push(String.fromCharCode(o))}return i.join("")},parse:function(t){for(var n=t.length,e=[],i=0;i<n;i++)e[i>>>2]|=(255&t.charCodeAt(i))<<24-i%4*8;return new u.init(e,n)}},p=s.Utf8={stringify:function(t){try{return decodeURIComponent(escape(c.stringify(t)))}catch(t){throw new Error("Malformed UTF-8 data")}},parse:function(t){return c.parse(unescape(encodeURIComponent(t)))}},d=r.BufferedBlockAlgorithm=o.extend({reset:function(){this._data=new u.init,this._nDataBytes=0},_append:function(t){"string"==typeof t&&(t=p.parse(t)),this._data.concat(t),this._nDataBytes+=t.sigBytes},_process:function(t){var n,e=this._data,i=e.words,r=e.sigBytes,o=this.blockSize,s=r/(4*o),a=(s=t?f.ceil(s):f.max((0|s)-this._minBufferSize,0))*o,t=f.min(4*a,r);if(a){for(var c=0;c<a;c+=o)this._doProcessBlock(i,c);n=i.splice(0,a),e.sigBytes-=t}return new u.init(n,t)},clone:function(){var t=o.clone.call(this);return t._data=this._data.clone(),t},_minBufferSize:0}),h=(r.Hasher=d.extend({cfg:o.extend(),init:function(t){this.cfg=this.cfg.extend(t),this.reset()},reset:function(){d.reset.call(this),this._doReset()},update:function(t){return this._append(t),this._process(),this},finalize:function(t){return t&&this._append(t),this._doFinalize()},blockSize:16,_createHelper:function(e){return function(t,n){return new e.init(n).finalize(t)}},_createHmacHelper:function(e){return function(t,n){return new h.HMAC.init(e,n).finalize(t)}}}),t.algo={});return t});!function(e,t){"object"==typeof exports?module.exports=exports=t(require("./core"),require("./evpkdf")):"function"==typeof define&&define.amd?define(["./core","./evpkdf"],t):t(e.CryptoJS)}(this,function(e){function c(e){return"string"==typeof e?l:u}function n(e,t,r){var i,c=this._iv;c?(i=c,this._iv=void 0):i=this._prevBlock;for(var n=0;n<r;n++)e[t+n]^=i[n]}var t,r,o,i,s,a,h,p,f,d,u,l;e.lib.Cipher||(t=(e=e).lib,r=t.Base,o=t.WordArray,i=t.BufferedBlockAlgorithm,(s=e.enc).Utf8,a=s.Base64,h=e.algo.EvpKDF,p=t.Cipher=i.extend({cfg:r.extend(),createEncryptor:function(e,t){return this.create(this._ENC_XFORM_MODE,e,t)},createDecryptor:function(e,t){return this.create(this._DEC_XFORM_MODE,e,t)},init:function(e,t,r){this.cfg=this.cfg.extend(r),this._xformMode=e,this._key=t,this.reset()},reset:function(){i.reset.call(this),this._doReset()},process:function(e){return this._append(e),this._process()},finalize:function(e){return e&&this._append(e),this._doFinalize()},keySize:4,ivSize:4,_ENC_XFORM_MODE:1,_DEC_XFORM_MODE:2,_createHelper:function(i){return{encrypt:function(e,t,r){return c(t).encrypt(i,e,t,r)},decrypt:function(e,t,r){return c(t).decrypt(i,e,t,r)}}}}),t.StreamCipher=p.extend({_doFinalize:function(){return this._process(!0)},blockSize:1}),s=e.mode={},f=t.BlockCipherMode=r.extend({createEncryptor:function(e,t){return this.Encryptor.create(e,t)},createDecryptor:function(e,t){return this.Decryptor.create(e,t)},init:function(e,t){this._cipher=e,this._iv=t}}),f=s.CBC=((s=f.extend()).Encryptor=s.extend({processBlock:function(e,t){var r=this._cipher,i=r.blockSize;n.call(this,e,t,i),r.encryptBlock(e,t),this._prevBlock=e.slice(t,t+i)}}),s.Decryptor=s.extend({processBlock:function(e,t){var r=this._cipher,i=r.blockSize,c=e.slice(t,t+i);r.decryptBlock(e,t),n.call(this,e,t,i),this._prevBlock=c}}),s),s=(e.pad={}).Pkcs7={pad:function(e,t){for(var t=4*t,r=t-e.sigBytes%t,i=r<<24|r<<16|r<<8|r,c=[],n=0;n<r;n+=4)c.push(i);t=o.create(c,r);e.concat(t)},unpad:function(e){var t=255&e.words[e.sigBytes-1>>>2];e.sigBytes-=t}},t.BlockCipher=p.extend({cfg:p.cfg.extend({mode:f,padding:s}),reset:function(){p.reset.call(this);var e,t=this.cfg,r=t.iv,t=t.mode;this._xformMode==this._ENC_XFORM_MODE?e=t.createEncryptor:(e=t.createDecryptor,this._minBufferSize=1),this._mode&&this._mode.__creator==e?this._mode.init(this,r&&r.words):(this._mode=e.call(t,this,r&&r.words),this._mode.__creator=e)},_doProcessBlock:function(e,t){this._mode.processBlock(e,t)},_doFinalize:function(){var e,t=this.cfg.padding;return this._xformMode==this._ENC_XFORM_MODE?(t.pad(this._data,this.blockSize),e=this._process(!0)):(e=this._process(!0),t.unpad(e)),e},blockSize:4}),d=t.CipherParams=r.extend({init:function(e){this.mixIn(e)},toString:function(e){return(e||this.formatter).stringify(this)}}),f=(e.format={}).OpenSSL={stringify:function(e){var t=e.ciphertext,e=e.salt,e=e?o.create([1398893684,1701076831]).concat(e).concat(t):t;return e.toString(a)},parse:function(e){var t,e=a.parse(e),r=e.words;return 1398893684==r[0]&&1701076831==r[1]&&(t=o.create(r.slice(2,4)),r.splice(0,4),e.sigBytes-=16),d.create({ciphertext:e,salt:t})}},u=t.SerializableCipher=r.extend({cfg:r.extend({format:f}),encrypt:function(e,t,r,i){i=this.cfg.extend(i);var c=e.createEncryptor(r,i),t=c.finalize(t),c=c.cfg;return d.create({ciphertext:t,key:r,iv:c.iv,algorithm:e,mode:c.mode,padding:c.padding,blockSize:e.blockSize,formatter:i.format})},decrypt:function(e,t,r,i){return i=this.cfg.extend(i),t=this._parse(t,i.format),e.createDecryptor(r,i).finalize(t.ciphertext)},_parse:function(e,t){return"string"==typeof e?t.parse(e,this):e}}),s=(e.kdf={}).OpenSSL={execute:function(e,t,r,i,c){i=i||o.random(8),c=(c?h.create({keySize:t+r,hasher:c}):h.create({keySize:t+r})).compute(e,i);e=o.create(c.words.slice(t),4*r);return c.sigBytes=4*t,d.create({key:c,iv:e,salt:i})}},l=t.PasswordBasedCipher=u.extend({cfg:u.cfg.extend({kdf:s}),encrypt:function(e,t,r,i){r=(i=this.cfg.extend(i)).kdf.execute(r,e.keySize,e.ivSize,i.salt,i.hasher),i.iv=r.iv,e=u.encrypt.call(this,e,t,r.key,i);return e.mixIn(r),e},decrypt:function(e,t,r,i){i=this.cfg.extend(i),t=this._parse(t,i.format);r=i.kdf.execute(r,e.keySize,e.ivSize,t.salt,i.hasher);return i.iv=r.iv,u.decrypt.call(this,e,t,r.key,i)}}))});!function(e,r){"object"==typeof exports?module.exports=exports=r(require("./core"),require("./enc-base64"),require("./md5"),require("./evpkdf"),require("./cipher-core")):"function"==typeof define&&define.amd?define(["./core","./enc-base64","./md5","./evpkdf","./cipher-core"],r):r(e.CryptoJS)}(this,function(e){for(var r=e,o=r.lib.BlockCipher,i=r.algo,h=[],t=[],n=[],c=[],s=[],d=[],u=[],f=[],y=[],p=[],_=[],a=0;a<256;a++)_[a]=a<128?a<<1:a<<1^283;for(var k=0,l=0,a=0;a<256;a++){var v=l^l<<1^l<<2^l<<3^l<<4,S=(h[k]=v=v>>>8^255&v^99,_[t[v]=k]),B=_[S],R=_[B],q=257*_[v]^16843008*v;n[k]=q<<24|q>>>8,c[k]=q<<16|q>>>16,s[k]=q<<8|q>>>24,d[k]=q,u[v]=(q=16843009*R^65537*B^257*S^16843008*k)<<24|q>>>8,f[v]=q<<16|q>>>16,y[v]=q<<8|q>>>24,p[v]=q,k?(k=S^_[_[_[R^S]]],l^=_[_[l]]):k=l=1}var C=[0,1,2,4,8,16,32,64,128,27,54],i=i.AES=o.extend({_doReset:function(){if(!this._nRounds||this._keyPriorReset!==this._key){for(var e=this._keyPriorReset=this._key,r=e.words,o=e.sigBytes/4,i=4*(1+(this._nRounds=6+o)),t=this._keySchedule=[],n=0;n<i;n++)n<o?t[n]=r[n]:(d=t[n-1],n%o?6<o&&n%o==4&&(d=h[d>>>24]<<24|h[d>>>16&255]<<16|h[d>>>8&255]<<8|h[255&d]):(d=h[(d=d<<8|d>>>24)>>>24]<<24|h[d>>>16&255]<<16|h[d>>>8&255]<<8|h[255&d],d^=C[n/o|0]<<24),t[n]=t[n-o]^d);for(var c=this._invKeySchedule=[],s=0;s<i;s++){var d,n=i-s;d=s%4?t[n]:t[n-4],c[s]=s<4||n<=4?d:u[h[d>>>24]]^f[h[d>>>16&255]]^y[h[d>>>8&255]]^p[h[255&d]]}}},encryptBlock:function(e,r){this._doCryptBlock(e,r,this._keySchedule,n,c,s,d,h)},decryptBlock:function(e,r){var o=e[r+1],o=(e[r+1]=e[r+3],e[r+3]=o,this._doCryptBlock(e,r,this._invKeySchedule,u,f,y,p,t),e[r+1]);e[r+1]=e[r+3],e[r+3]=o},_doCryptBlock:function(e,r,o,i,t,n,c,s){for(var d=this._nRounds,h=e[r]^o[0],u=e[r+1]^o[1],f=e[r+2]^o[2],y=e[r+3]^o[3],p=4,_=1;_<d;_++)var a=i[h>>>24]^t[u>>>16&255]^n[f>>>8&255]^c[255&y]^o[p++],k=i[u>>>24]^t[f>>>16&255]^n[y>>>8&255]^c[255&h]^o[p++],l=i[f>>>24]^t[y>>>16&255]^n[h>>>8&255]^c[255&u]^o[p++],v=i[y>>>24]^t[h>>>16&255]^n[u>>>8&255]^c[255&f]^o[p++],h=a,u=k,f=l,y=v;a=(s[h>>>24]<<24|s[u>>>16&255]<<16|s[f>>>8&255]<<8|s[255&y])^o[p++],k=(s[u>>>24]<<24|s[f>>>16&255]<<16|s[y>>>8&255]<<8|s[255&h])^o[p++],l=(s[f>>>24]<<24|s[y>>>16&255]<<16|s[h>>>8&255]<<8|s[255&u])^o[p++],v=(s[y>>>24]<<24|s[h>>>16&255]<<16|s[u>>>8&255]<<8|s[255&f])^o[p++];e[r]=a,e[r+1]=k,e[r+2]=l,e[r+3]=v},keySize:8});return r.AES=o._createHelper(i),e.AES});!function(e,o){"object"==typeof exports?module.exports=exports=o(require("./core"),require("./cipher-core")):"function"==typeof define&&define.amd?define(["./core","./cipher-core"],o):o(e.CryptoJS)}(this,function(e){var o;return e.mode.ECB=((o=e.lib.BlockCipherMode.extend()).Encryptor=o.extend({processBlock:function(e,o){this._cipher.encryptBlock(e,o)}}),o.Decryptor=o.extend({processBlock:function(e,o){this._cipher.decryptBlock(e,o)}}),o),e.mode.ECB});!function(e,o){"object"==typeof exports?module.exports=exports=o(require("./core"),require("./cipher-core")):"function"==typeof define&&define.amd?define(["./core","./cipher-core"],o):o(e.CryptoJS)}(this,function(e){return e.pad.NoPadding={pad:function(){},unpad:function(){}},e.pad.NoPadding});
// cover-decrypt-qx — Quantumult X 封面解密脚本（配合 cover-decrypt-qx.conf）
// script-request-header: 按图床家族补 Referer（lkkwip 反盗链带 Referer 反而 403，故删除）
// script-response-body: 加密封面本地解密后返回（$response.bodyBytes）
//   黄果系/51吃瓜/每日大赛/探花: AES-128-CBC PKCS7, key f5d965df75336270, iv 97b60394abc2fbe1
//   91短视频 (frcfwb.cn): AES-128-ECB NoPadding, key Jui7X#cdleN^3eZb
//   逼哩逼哩 (.lkkwip.cn): 6 字节前缀 + 全体 ^0xA3；无前缀则前 100 字节 ^ key 循环
// 解密后校验图片魔数，不是图片一律原样放行（不误伤明文图）。

function hostOf(url) {
  var m = /^https?:\/\/([^\/:?#]+)/i.exec(url || "");
  return m ? m[1].toLowerCase() : "";
}
function pathOf(url) {
  var m = /^https?:\/\/[^\/]+(\/[^?#]*)?/i.exec(url || "");
  return (m && m[1]) || "/";
}
function endsWith(h, suf) { return h === suf || h.slice(-suf.length - 1) === "." + suf; }

function refererFor(h) {
  if (endsWith(h, "lkkwip.cn")) return null; // 删除 Referer
  if (endsWith(h, "frcfwb.cn")) return "https://cn8.91short.com/";
  if (h === "pic.mmgbaa.cn" || h === "pic.ksfwni.cn" || endsWith(h, "ksfwni.cn")) return "https://51cg1.com/";
  if (endsWith(h, "ollkqg.cn") || endsWith(h, "tukqxb.cn")) return "https://www.mrds66.com/";
  if (endsWith(h, "th91jx.xyz")) return "https://www.th91jx.xyz/";
  if (endsWith(h, "th91jx.com")) return "https://www.th91jx.com/";
  if (/^pic\./.test(h)) return "https://huangguoai.com/";
  return undefined; // 不处理
}

function imageCt(b) {
  if (!b || b.length < 4) return "";
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
  if (b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x38) return "image/gif";
  if (b.length >= 12 && b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) return "image/webp";
  return "";
}

function u8ToWA(u8) {
  var words = [];
  for (var i = 0; i < u8.length; i += 4) {
    words.push(((u8[i] || 0) << 24) | ((u8[i + 1] || 0) << 16) | ((u8[i + 2] || 0) << 8) | (u8[i + 3] || 0));
  }
  return CryptoJS.lib.WordArray.create(words, u8.length);
}
function waToU8(wa) {
  var out = new Uint8Array(wa.sigBytes);
  for (var i = 0; i < wa.sigBytes; i++) out[i] = (wa.words[i >>> 2] >>> (24 - (i % 4) * 8)) & 0xff;
  return out;
}
function strBytes(s) {
  var out = new Uint8Array(s.length);
  for (var i = 0; i < s.length; i++) out[i] = s.charCodeAt(i) & 0xff;
  return out;
}

var CBC_KEY = u8ToWA(strBytes("f5d965df75336270"));
var CBC_IV = u8ToWA(strBytes("97b60394abc2fbe1"));
var ECB_KEY = u8ToWA(strBytes("Jui7X#cdleN^3eZb"));
var BILIO_PREFIX = [0x88, 0xa8, 0x30, 0xcb, 0x10, 0x76];
var BILIO_XOR_KEY = "2019ysapp7527";

function decryptCbc(b) {
  if (!b || b.length % 16 !== 0) return null;
  try {
    var dec = CryptoJS.AES.decrypt({ ciphertext: u8ToWA(b) }, CBC_KEY, { iv: CBC_IV, mode: CryptoJS.mode.CBC, padding: CryptoJS.pad.Pkcs7 });
    var p = waToU8(dec);
    return imageCt(p) ? p : null;
  } catch (e) { return null; }
}
function decryptEcb(b) {
  if (!b || b.length % 16 !== 0) return null;
  try {
    var dec = CryptoJS.AES.decrypt({ ciphertext: u8ToWA(b) }, ECB_KEY, { mode: CryptoJS.mode.ECB, padding: CryptoJS.pad.NoPadding });
    var p = waToU8(dec);
    var end = p.length;
    while (end > 0 && p[end - 1] === 0x20) end--;
    p = p.slice(0, end);
    return imageCt(p) ? p : null;
  } catch (e) { return null; }
}
function decryptXor(b) {
  if (!b || b.length < 6) return null;
  var hasPrefix = true;
  for (var i = 0; i < 6; i++) if (b[i] !== BILIO_PREFIX[i]) hasPrefix = false;
  var out;
  if (hasPrefix) {
    out = new Uint8Array(b.length - 6);
    for (var j = 0; j < out.length; j++) out[j] = b[j + 6] ^ 0xa3;
  } else {
    out = new Uint8Array(b);
    var n = Math.min(100, b.length);
    for (var k = 0; k < n; k++) out[k] = b[k] ^ BILIO_XOR_KEY.charCodeAt(k % BILIO_XOR_KEY.length);
  }
  return imageCt(out) ? out : null;
}

function decryptFor(h, b) {
  if (endsWith(h, "frcfwb.cn")) return decryptEcb(b);
  if (endsWith(h, "lkkwip.cn")) return decryptXor(b);
  return decryptCbc(b);
}

var CBC_MIRRORS = ["pic.gwvoos.com", "pic.biacea.cn", "pic.vojggi.cn", "pic.qnlycc.cn", "pic.elcvgx.com", "pic.adjykj.com", "pic.fisawck.cn", "pic.tuafjz.cn", "pic.tkzdds.cn", "pic.wirqed.cn", "pic.drleao.cn"];

function doneImage(plain) {
  var headers = {};
  var src = $response.headers || {};
  for (var k in src) {
    var lk = k.toLowerCase();
    if (lk === "content-length" || lk === "content-encoding" || lk === "content-type") continue;
    headers[k] = src[k];
  }
  headers["Content-Type"] = imageCt(plain);
  headers["Cache-Control"] = "public, max-age=604800";
  $done({ bodyBytes: plain, headers: headers });
}

function tryMirrors(h, path, idx) {
  if (idx >= CBC_MIRRORS.length) { $done({}); return; }
  var mh = CBC_MIRRORS[idx];
  if (mh === h) { tryMirrors(h, path, idx + 1); return; }
  $task.fetch({ url: "https://" + mh + path, method: "GET", headers: { "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15", Referer: "https://huangguoai.com/" } }).then(function (resp) {
    var b = resp && resp.bodyBytes ? resp.bodyBytes : null;
    if (resp && resp.statusCode === 200 && b && b.length) {
      if (imageCt(b)) { doneImage(b); return; }
      var p = decryptCbc(b);
      if (p) { doneImage(p); return; }
    }
    tryMirrors(h, path, idx + 1);
  }, function () { tryMirrors(h, path, idx + 1); });
}

if (typeof $response === "undefined") {
  // http-request: 补/删 Referer
  var rh = hostOf($request.url);
  var ref = refererFor(rh);
  if (ref === undefined) { $done({}); }
  else {
    var headers = {};
    var srcH = $request.headers || {};
    for (var k in srcH) {
      if (k.toLowerCase() === "referer") continue;
      headers[k] = srcH[k];
    }
    if (ref) headers["Referer"] = ref;
    $done({ headers: headers });
  }
} else {
  var h = hostOf($request.url);
  var b = null;
  if ($response.bodyBytes && $response.bodyBytes.length) b = $response.bodyBytes instanceof Uint8Array ? $response.bodyBytes : new Uint8Array($response.bodyBytes);
  else if (typeof $response.body === "string" && $response.body.length) b = strBytes($response.body);
  if (b && imageCt(b)) { $done({}); }
  else {
    var plain = b && b.length ? decryptFor(h, b) : null;
    if (plain) { doneImage(plain); }
    else if (!endsWith(h, "frcfwb.cn") && !endsWith(h, "lkkwip.cn")) {
      // CBC 家族：空体/解不出时换镜像主机同路径兜底（个别批次对象在原主机空体）
      tryMirrors(h, pathOf($request.url), 0);
    } else { $done({}); }
  }
}
