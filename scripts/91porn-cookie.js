// 抓取 91Porn Cookie 存入 Surge 持久存储
// 只认带 cf_clearance 的请求：子域/统计请求只有 _ga 时不覆盖已存值。
// 合并保存，通知不带 Cookie 原文，只在 cf_clearance 变化时弹。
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
  if (incoming.cf_clearance) {
    const oldRaw = $persistentStore.read("91porn_cookie") || "";
    const merged = parseCookie(oldRaw);
    const oldCf = merged.cf_clearance;
    Object.keys(incoming).forEach(function (k) { merged[k] = incoming[k]; });
    const next = serializeCookie(merged);
    if (next !== oldRaw) $persistentStore.write(next, "91porn_cookie");
    if (oldCf !== incoming.cf_clearance) {
      $notification.post("91Porn Cookie 已抓取", "", "cf_clearance 已更新并保存");
    }
  }
}
$done({});
