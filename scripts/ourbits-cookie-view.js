// 查看已存的 OurBits Cookie（手动运行）：通知里显示原文供复制填入 MoviePilot 站点 Cookie。
// 只在用户手动运行时显示，抓取通知本身不带 Cookie 原文。
const cookie = $persistentStore.read("ourbits_cookie");
const ua = $persistentStore.read("ourbits_ua") || "";
const at = Number($persistentStore.read("ourbits_cookie_at") || 0);
if (!cookie) {
  $notification.post(
    "OurBits Cookie",
    "还没有",
    "确认模块已开、MITM 已开且证书已信任，然后在浏览器登录 OurBits 打开任意页面"
  );
  $done({ title: "OurBits Cookie", content: "还没有抓到", style: "alert" });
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
