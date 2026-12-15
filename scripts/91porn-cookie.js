// 抓取 91Porn Cookie 存入 Surge 持久存储
const c = $request.headers.Cookie || $request.headers.cookie;
if (c) {
  const old = $persistentStore.read("91porn_cookie");
  if (old !== c) {
    $persistentStore.write(c, "91porn_cookie");
    $notification.post("91Porn Cookie 已抓取", "", c.slice(0, 80) + "...");
  }
}
$done({});
