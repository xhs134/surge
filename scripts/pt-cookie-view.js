// 查看/复制全部 PT 站点 Cookie（手动运行）：
// 每个已抓到的站弹一条带 clipboard 动作的通知，点通知（确认后）复制该站 Cookie。
const SITES = [
  { id: "hhanclub", name: "憨憨" },
  { id: "ptchdbits", name: "彩虹岛" },
  { id: "audiences", name: "观众" },
  { id: "ubits", name: "UBits" },
  { id: "ourbits", name: "我堡" },
  { id: "mteam", name: "馒头" },
  { id: "hdfans", name: "红豆饭" },
  { id: "hdhome", name: "家园" },
  { id: "carpt", name: "CARPT" },
];
const lines = [];
let captured = 0;
SITES.forEach(function (s) {
  const cookie = $persistentStore.read("pt_cookie_" + s.id);
  const at = Number($persistentStore.read("pt_cookie_" + s.id + "_at") || 0);
  if (cookie) {
    captured++;
    const count = cookie.split(";").filter(function (x) { return x.trim(); }).length;
    lines.push("✓ " + s.name + "（" + count + " 个" +
      (at ? "，" + new Date(at).toLocaleString() : "") + "）");
    $notification.post(
      s.name + " Cookie",
      "点这条通知复制",
      "复制后粘贴到 MoviePilot「" + s.name + "」站点 Cookie",
      { action: "clipboard", text: cookie }
    );
  } else {
    lines.push("✗ " + s.name + "（还没抓到，登录该站打开任意页面）");
  }
});
const ua = $persistentStore.read("pt_ua");
if (ua) {
  $notification.post("PT User-Agent", "点这条通知复制", "各站通用，填入 MP 站点 UA",
    { action: "clipboard", text: ua });
}
$done({
  title: "PT Cookie（" + captured + "/9 已抓）",
  content: lines.join("\n") + "\n\n已抓的站各弹了一条通知，点哪条复制哪个站的 Cookie。",
  style: captured === 9 ? "good" : "info",
});
