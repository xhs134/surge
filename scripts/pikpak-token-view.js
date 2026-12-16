// 查看已存的 PikPak refresh_token（手动运行）：通知里显示原文供复制填入模块。
// 只在用户手动运行时显示，抓取通知本身不带令牌原文。
const token = $persistentStore.read("pikpak_refresh_token");
const at = Number($persistentStore.read("pikpak_token_at") || 0);
const cid = $persistentStore.read("pikpak_client_id") || "";
if (!token) {
  $notification.post(
    "PikPak refresh_token",
    "还没有",
    "确认模块已开、MITM 已开且证书已信任，然后在 PikPak App 里退出重新登录一次"
  );
  $done({ title: "PikPak refresh_token", content: "还没有抓到", style: "alert" });
} else {
  const when = at ? new Date(at).toLocaleString() : "未知时间";
  $notification.post(
    "PikPak refresh_token",
    "抓取于 " + when + (cid ? "，client_id " + cid : ""),
    token
  );
  $done({
    title: "PikPak refresh_token",
    content: "已抓取（" + when + "），手动运行 PikPakTokenView 在通知里复制",
    style: "good",
  });
}
