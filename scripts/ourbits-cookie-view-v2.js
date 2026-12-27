// 查看已存的 OurBits Cookie（手动运行）：通知里显示原文供复制填入 MoviePilot 站点 Cookie。
// 没抓到时显示诊断（最近一次请求的时间、请求头名、Cookie 名，不含任何值）。
const cookie = $persistentStore.read("ourbits_cookie");
const ua = $persistentStore.read("ourbits_ua") || "";
const at = Number($persistentStore.read("ourbits_cookie_at") || 0);
if (!cookie) {
  let diag = "脚本还没看到过我堡的请求（模块没生效或脚本是旧缓存）";
  try {
    const seen = JSON.parse($persistentStore.read("ourbits_seen") || "null");
    if (seen) {
      diag =
        "最近请求 " + new Date(seen.at).toLocaleString() +
        "\nURL: " + seen.url +
        "\n请求头: " + (seen.headers || []).join(", ") +
        "\nCookie 名: " + ((seen.cookieNames || []).join(", ") || "（无）");
    }
  } catch (e) {}
  $notification.post("OurBits Cookie 还没有", "诊断如下", diag);
  $done({ title: "OurBits Cookie", content: "还没有抓到\n" + diag, style: "alert" });
} else {
  const when = at ? new Date(at).toLocaleString() : "未知时间";
  $notification.post("OurBits Cookie", "抓取于 " + when, cookie);
  if (ua) $notification.post("OurBits User-Agent", "填入 MP 站点 UA", ua);
  $done({
    title: "OurBits Cookie",
    content: "已抓取（" + when + "），在通知里复制 Cookie 填入 MoviePilot 我堡站点",
    style: "good",
  });
}
