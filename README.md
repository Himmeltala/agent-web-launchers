# agent-web-launchers

本机 agent CLI 的 Web 启动脚本，用一条命令把 agent 的 Web 界面开放给局域网浏览器访问。

## 包含

| 文件 | 本机位置 | 说明 |
| --- | --- | --- |
| `bin/dsh` | `~/opts/bin/dsh` | DSH 启动脚本 |
| `bin/agy` | `~/opts/bin/agy` | Antigravity 启动脚本 |
| `antigravity/hub-proxy.js` | `~/opts/antigravity/hub-proxy.js` | Antigravity 局域网反向代理 |

## 使用

把文件放到对应位置并创建软链接：

```bash
ln -sfn ~/opts/bin/dsh ~/.local/bin/dsh
ln -sfn ~/opts/bin/agy ~/.local/bin/agy
```

不带参数运行时，启动 Web 服务：

```bash
dsh
agy
```

带参数运行时，参数原样交给各自的官方 CLI，例如：

```bash
agy login --no-browser
```

## 文档

- [DSH](docs/dsh.md)
- [Antigravity](docs/antigravity.md)
