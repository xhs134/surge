// 查看/复制已存的 OurBits Cookie（手动运行）。
// 通知带 clipboard 动作：点通知（确认后）直接把 Cookie 复制到剪贴板，不用在通知里长按选字。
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
  $notification.post(
    "OurBits Cookie",
    "抓取于 " + when,
    "点这条通知，把 Cookie 复制到剪贴板",
    { action: "clipboard", text: cookie }
  );
  if (ua) {
    $notification.post(
      "OurBits User-Agent",
      "",
      "点这条通知，把 UA 复制到剪贴板",
      { action: "clipboard", text: ua }
    );
  }
  $done({
    title: "OurBits Cookie",
    content: "已抓取（" + when + "）。点通知复制 Cookie，粘贴到 MoviePilot 我堡站点即可。\n\n" + cookie,
    style: "good",
  });
}
