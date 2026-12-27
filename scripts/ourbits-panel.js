// OurBits Cookie 状态面板：只读持久存储显示状态，不显示 Cookie 原文、不弹通知。
const cookie = $persistentStore.read("ourbits_cookie");
const at = Number($persistentStore.read("ourbits_cookie_at") || 0);
if (cookie) {
  const count = cookie.split(";").filter(function (s) { return s.trim(); }).length;
  $done({
    title: "OurBits Cookie",
    content: "已存入持久化存储（" + count + " 个）" +
      (at ? "\n抓取于 " + new Date(at).toLocaleString() : "") +
      "\n复制：运行 OurBitsCookieView 后点通知",
    style: "good",
  });
} else {
  $done({
    title: "OurBits Cookie",
    content: "还没抓到\n登录我堡打开任意页面自动抓取",
    style: "alert",
  });
}
