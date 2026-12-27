// 抓取 OurBits（我堡）Cookie 存入 Surge 持久存储，供填入 MoviePilot 站点 Cookie。
// 不预设 Cookie 名字：任意请求带的 Cookie 都合并保存（统计类除外），
// 登录后带上的登录 Cookie 会自动并进来，不会被后来的请求覆盖。
// 通知不带 Cookie 原文，只在首次抓到或登录类 Cookie 变化时弹；查看复制用 OurBitsCookieView。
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

const headers = $request.headers || {};
let c = null;
Object.keys(headers).forEach(function (k) {
  if (k.toLowerCase() === "cookie") c = headers[k];
});
if (c) {
  const incoming = parseCookie(c);
  const names = Object.keys(incoming).filter(function (k) { return !SKIP[k]; });
  if (names.length) {
    const oldRaw = $persistentStore.read("ourbits_cookie") || "";
    const merged = parseCookie(oldRaw);
    let authChanged = false;
    names.forEach(function (k) {
      if (AUTH_LIKE.test(k) && merged[k] !== incoming[k]) authChanged = true;
      merged[k] = incoming[k];
    });
    const next = serializeCookie(merged);
    if (next !== oldRaw) $persistentStore.write(next, "ourbits_cookie");
    let ua = null;
    Object.keys(headers).forEach(function (k) {
      if (k.toLowerCase() === "user-agent") ua = headers[k];
    });
    if (ua) $persistentStore.write(ua, "ourbits_ua");
    if (!oldRaw || authChanged) {
      $persistentStore.write(String(Date.now()), "ourbits_cookie_at");
      $notification.post(
        "OurBits Cookie 已抓取",
        "共 " + Object.keys(merged).length + " 个",
        "已保存，手动运行 OurBitsCookieView 复制填入 MoviePilot"
      );
    }
  }
}
$done({});
