// 抓取 PikPak 登录/刷新响应里的 refresh_token，存入 Surge 持久存储。
// 只处理 user.mypikpak.com/.net 的 /v1/auth/signin 与 /v1/auth/token 响应；
// 通知不带令牌原文，只在 refresh_token 变化时弹。
function findRefreshToken(obj) {
  if (!obj || typeof obj !== "object") return "";
  if (typeof obj.refresh_token === "string" && obj.refresh_token) return obj.refresh_token;
  for (const k of Object.keys(obj)) {
    const v = findRefreshToken(obj[k]);
    if (v) return v;
  }
  return "";
}
function findClientId() {
  try {
    const url = ($request && $request.url) || "";
    const m = url.match(/[?&]client_id=([^&]+)/);
    if (m) return decodeURIComponent(m[1]);
    const body = ($request && $request.body) || "";
    if (body) {
      const j = JSON.parse(body);
      if (j && typeof j.client_id === "string") return j.client_id;
    }
  } catch (e) {}
  return "";
}

try {
  const body = ($response && $response.body) || "";
  const data = body ? JSON.parse(body) : null;
  const token = findRefreshToken(data);
  if (token) {
    const old = $persistentStore.read("pikpak_refresh_token") || "";
    if (token !== old) {
      $persistentStore.write(token, "pikpak_refresh_token");
      $persistentStore.write(String(Date.now()), "pikpak_token_at");
      const cid = findClientId();
      if (cid) $persistentStore.write(cid, "pikpak_client_id");
      $notification.post(
        "PikPak refresh_token 已抓取",
        "",
        "已保存。手动运行 PikPakTokenView 查看并复制填入模块；填完别再打开 PikPak App/网页端，会轮换顶掉"
      );
    }
  }
} catch (e) {}
$done({});
