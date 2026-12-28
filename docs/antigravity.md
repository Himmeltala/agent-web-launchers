# Antigravity

`bin/agy` 是 Antigravity CLI 的 Web 启动脚本，`antigravity/hub-proxy.js` 负责把 Web 界面转发到局域网。

## 依赖

- Antigravity CLI：`~/opts/antigravity/antigravity`
- Node.js，用于运行 `hub-proxy.js`
- `~/opts/bin/proxy`，mihomo 代理控制脚本；未运行时启动脚本会尝试启动它
- mihomo 监听 `127.0.0.1:7890`，代理节点需要能访问 Google 和 Gemini API

## 启动行为

- 无参数：确认 mihomo 运行状态，未运行则执行 `~/opts/bin/proxy start`；随后启动 `antigravity --hub --hub-port 4400`，并运行 `hub-proxy.js` 在默认网卡的局域网地址上监听 4401。
- 有参数：参数原样传给官方 CLI，例如 `agy login --no-browser`、`agy --version`。
- 启动脚本设置 `HTTP_PROXY`、`HTTPS_PROXY` 为 `http://127.0.0.1:7890`，`NO_PROXY` 为 `localhost,127.0.0.1`。
- 退出时结束反向代理进程。

## 端口与访问

| 用途 | 地址 |
| --- | --- |
| Antigravity hub | `127.0.0.1:4400` |
| 局域网访问 | `http://<局域网 IP>:4401` |

启动脚本会把 CLI 输出的 `http://localhost:4400` 替换为局域网地址。地址中的 `#t=` 是本次启动的登录 token，每次启动都会变化，直接使用终端输出的完整地址。

## 反向代理

`--hub` 只绑定回环地址，并校验 Host 和 Origin，拒绝局域网访问。`hub-proxy.js` 把请求的 Host 改为 `localhost:4400`，把 Origin 和 Referer 中的公网地址改为 `http://localhost:4400`，并转发 HTTP 与 WebSocket 请求。

## 模型与登录

- Google 账号登录：在 Web 页面登录，或执行 `agy login`。账号关联地区不在支持范围时无法登录。
- Gemini API Key：在 `~/.gemini/antigravity-cli/settings.json` 中设置 `modelProvider` 为 `gemini`，并设置环境变量 `GEMINI_API_KEY`。
- 官方不支持直接配置 DSH 的 DeepSeek；使用 DeepSeek 需要 Gemini 兼容协议网关，再通过 `GOOGLE_GEMINI_BASE_URL` 和 `customModelsConfig` 配置。
