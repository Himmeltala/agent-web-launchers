# DSH

`bin/dsh` 是 DeepSeek Harness 的启动脚本。

## 依赖

- DSH CLI：`~/opts/deepseek-harness/node_modules/.bin/dsh`
- `~/.dsh/gateway-api-key`，存在时注入为 `DSH_GATEWAY_API_KEY`
- 默认网卡具备 IPv4 全局地址

## 启动行为

- 无参数：探测默认网卡的 IPv4 地址，执行 `dsh web --host <地址> --port 3080 --no-open --trusted-host <地址>:3080`，输出追加到 `~/.dsh/dsh.log`。
- 有参数：参数原样传给官方 CLI。
- 未找到 `~/.dsh/gateway-api-key` 时，继续启动 Web 服务，并提示跳过密钥注入。
- 无法确定默认网卡或局域网 IP 时，输出错误并退出。

## 访问

浏览器打开 `http://<局域网 IP>:3080`，默认端口为 3080。

## 安装

把 `bin/dsh` 复制到 `~/opts/bin/dsh`，再创建软链接：

```bash
ln -sfn ~/opts/bin/dsh ~/.local/bin/dsh
```
