// 查看已存的 91Porn Cookie（手动运行）：只报键名与 cf_clearance 是否存在，不显示原文。
const c = $persistentStore.read("91porn_cookie");
if (!c) {
  $notification.post("91Porn Cookie", "还没有", "先打开那个站任意页面抓一次");
} else {
  const keys = c.split(";").map(function (p) { return p.split("=")[0].trim(); }).filter(Boolean);
  const hasCf = keys.indexOf("cf_clearance") >= 0;
  $notification.post(
    "91Porn Cookie",
    hasCf ? "cf_clearance 在" : "没有 cf_clearance，重新打开那个站抓一次",
    "已存键：" + keys.join(", ")
  );
}
$done();
