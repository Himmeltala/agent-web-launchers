# agent-web-launchers

本机 agent CLI 的 Web 启动脚本。

| 仓库文件 | 本机位置 |
| --- | --- |
| `bin/dsh` | `~/opts/bin/dsh` |
| `bin/agy` | `~/opts/bin/agy` |
| `antigravity/hub-proxy.js` | `~/opts/antigravity/hub-proxy.js` |

把文件放到对应位置后创建软链接：

```bash
ln -sfn ~/opts/bin/dsh ~/.local/bin/dsh
ln -sfn ~/opts/bin/agy ~/.local/bin/agy
```

`dsh` 不带参数时启动 DSH 网页服务，监听 3080；`agy` 不带参数时启动 Antigravity Web 服务，局域网访问端口为 4401，其他参数传给官方 CLI。

`agy` 依赖 `~/opts/antigravity/antigravity`、`~/opts/bin/proxy` 和 Node.js。hub 内部监听 `127.0.0.1:4400`，反向代理监听局域网 `4401`。
