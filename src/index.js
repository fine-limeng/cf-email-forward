export default {
  async email(message, env, ctx) {
    const homeUrl = env.HOME_INGRESS_URL;
    const token = env.SECRET_TOKEN;

    if (!homeUrl || !token) {
      message.setReject("缺少环境变量");
      return;
    }

    const raw = await message.raw;
    try {
      const resp = await fetch(homeUrl, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "message/rfc822",
          "X-From": message.from,
          "X-To": message.to
        },
        body: raw
      });
      if (!resp.ok) {
        message.setReject("上游接收失败");
      }
    } catch (e) {
      message.setReject("转发异常：" + e.message);
    }
  }
};
