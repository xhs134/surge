// 抓取 OurBits（我堡）Cookie 存入 Surge 持久存储，供填入 MoviePilot 站点 Cookie。
// 只认带 c_secure_pass 的请求，合并保存不被统计类请求覆盖。
// 通知不带 Cookie 原文，只在 c_secure_pass 变化时弹；查看复制用 OurBitsCookieView。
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

const c = $request.headers.Cookie || $request.headers.cookie;
if (c) {
  const incoming = parseCookie(c);
  if (incoming.c_secure_pass && incoming.c_secure_uid) {
    const oldRaw = $persistentStore.read("ourbits_cookie") || "";
    const merged = parseCookie(oldRaw);
    const oldPass = merged.c_secure_pass;
    Object.keys(incoming).forEach(function (k) { merged[k] = incoming[k]; });
    const next = serializeCookie(merged);
    if (next !== oldRaw) $persistentStore.write(next, "ourbits_cookie");
    const ua = $request.headers["User-Agent"] || $request.headers["user-agent"];
    if (ua) $persistentStore.write(ua, "ourbits_ua");
    if (oldPass !== incoming.c_secure_pass) {
      $persistentStore.write(String(Date.now()), "ourbits_cookie_at");
      $notification.post("OurBits Cookie 已抓取", "", "登录 Cookie 已更新并保存，手动运行 OurBitsCookieView 复制填入 MoviePilot");
    }
  }
}
$done({});
