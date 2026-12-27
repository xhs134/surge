// PT Cookie 状态面板：只读持久化存储显示 9 站状态，不显示原文、不弹通知。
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
let captured = 0;
const lines = SITES.map(function (s) {
  const cookie = $persistentStore.read("pt_cookie_" + s.id);
  if (cookie) { captured++; return "✓ " + s.name; }
  return "✗ " + s.name;
});
$done({
  title: "PT Cookie " + captured + "/9",
  content: lines.join("  ") + "\n复制：运行 PTCookieView 后点通知",
  style: captured === 9 ? "good" : "info",
});
