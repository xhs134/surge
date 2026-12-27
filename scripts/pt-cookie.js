// PT 站点 Cookie 一键抓取：9 个站共用一个模块，登录哪个站就抓哪个。
// 每站单独存入持久化存储 pt_cookie_<站点>，合并保存不被统计类请求覆盖。
// 通知不带 Cookie 原文，只在首次抓到或登录类 Cookie 变化时弹。
const SITES = [
  { id: "hhanclub", name: "憨憨", host: "hhanclub.net" },
  { id: "ptchdbits", name: "彩虹岛", host: "ptchdbits.co" },
  { id: "audiences", name: "观众", host: "audiences.me" },
  { id: "ubits", name: "UBits", host: "ubits.club" },
  { id: "ourbits", name: "我堡", host: "ourbits.club" },
  { id: "mteam", name: "馒头", host: "kp.m-team.cc" },
  { id: "hdfans", name: "红豆饭", host: "hdfans.org" },
  { id: "hdhome", name: "家园", host: "hdhome.org" },
  { id: "carpt", name: "CARPT", host: "carpt.net" },
];
function parseCookie(str) {
  const map = {};
  if (!str) return map;
  str.split(";").forEach(function (part) {
    const i = part.indexOf("=");
    if (i <= 0) return;
    const k = part.slice(0, i).trim();
    if (k) map[k] = part.slice(i + 1).trim();
  });
  return map;
}
function serializeCookie(map) {
  return Object.keys(map)
    .map(function (k) { return k + "=" + map[k]; })
    .join("; ");
}
const SKIP = { _ga: 1, _gid: 1, _gat: 1, __cf_bm: 1, _cfuvid: 1 };
const AUTH_LIKE = /pass|uid|auth|session|token/i;

const url = $request.url || "";
const hostMatch = url.match(/^https:\/\/([^\/]+)/i);
const host = hostMatch ? hostMatch[1].toLowerCase() : "";
let site = null;
SITES.forEach(function (s) {
  if (host === s.host || host.endsWith("." + s.host)) site = s;
});
if (site) {
  const headers = $request.headers || {};
  let c = null, ua = null;
  Object.keys(headers).forEach(function (k) {
    const lk = k.toLowerCase();
    if (lk === "cookie") c = headers[k];
    if (lk === "user-agent") ua = headers[k];
  });
  const incoming = parseCookie(c || "");
  const names = Object.keys(incoming).filter(function (k) { return !SKIP[k]; });
  if (names.length) {
    const key = "pt_cookie_" + site.id;
    const oldRaw = $persistentStore.read(key) || "";
    const merged = parseCookie(oldRaw);
    let authChanged = false;
    names.forEach(function (k) {
      if (AUTH_LIKE.test(k) && merged[k] !== incoming[k]) authChanged = true;
      merged[k] = incoming[k];
    });
    const next = serializeCookie(merged);
    if (next !== oldRaw) {
      $persistentStore.write(next, key);
      if (site.id === "ourbits") $persistentStore.write(next, "ourbits_cookie");
    }
    if (ua) $persistentStore.write(ua, "pt_ua");
    if (!oldRaw || authChanged) {
      $persistentStore.write(String(Date.now()), key + "_at");
      $notification.post(
        site.name + " Cookie 已抓取",
        "共 " + Object.keys(merged).length + " 个，已存入持久化存储",
        "运行 PTCookieView 点通知复制，填入 MoviePilot 对应站点"
      );
    }
  }
}
$done({});
