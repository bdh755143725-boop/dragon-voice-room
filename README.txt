小龙娘语音屋（Fish Audio TTS）

部署建议：使用 Replit 的 Node.js 项目。此项目需要 Node.js 18+。

环境变量（在 Replit Secrets / Environment Variables 中设置）：
FISH_API_KEY = 你的 Fish Audio API Key
FISH_REFERENCE_ID = 你选中的 Fish Audio 声音模型 ID（可选；不填则使用默认声音）
FISH_MODEL = s3-pro-free（测试用；正式使用可改为 s3-pro，按 Fish Audio 当前计费规则扣费）

运行命令：npm start

安全说明：API Key 只在 server.js 服务器端读取，不要放进 public/index.html，也不要提交到公开仓库。

Fish Audio 官方文档：
https://docs.fish.audio/features/text-to-speech
https://docs.fish.audio/developer-guide/getting-started/quickstart
