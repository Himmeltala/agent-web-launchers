/*
 * @Author: Himmeltala
 * @Date: 2026-12-29 00:00:47
 * @LastEditors: Himmeltala
 * @LastEditTime: 2026-12-29 00:00:47
 * @FilePath: \opts\antigravity\hub-proxy.js
 * @Description: 将 Antigravity 的本地 Web 服务转发到局域网地址并改写 Host 与 Origin
 */
'use strict';

const http = require('node:http');
const net = require('node:net');

const [listenHost, listenPortArg, targetPortArg] = process.argv.slice(2);
const listenPort = Number(listenPortArg);
const targetPort = Number(targetPortArg);
const targetHost = '127.0.0.1';

if (!listenHost || !Number.isInteger(listenPort) || !Number.isInteger(targetPort)) {
  console.error('用法: node hub-proxy.js <监听地址> <监听端口> <目标端口>');
  process.exit(2);
}

const publicOrigin = `http://${listenHost}:${listenPort}`;
const targetOrigin = `http://localhost:${targetPort}`;

function rewriteHeaders(headers) {
  const result = { ...headers };
  result.host = `localhost:${targetPort}`;
  if (typeof result.origin === 'string') {
    result.origin = targetOrigin;
  }
  if (typeof result.referer === 'string' && result.referer.startsWith(publicOrigin)) {
    result.referer = targetOrigin + result.referer.slice(publicOrigin.length);
  }
  return result;
}

const server = http.createServer((req, res) => {
  const upstream = http.request({
    host: targetHost,
    port: targetPort,
    method: req.method,
    path: req.url,
    headers: rewriteHeaders(req.headers),
  }, (upstreamRes) => {
    res.writeHead(upstreamRes.statusCode || 502, upstreamRes.headers);
    upstreamRes.pipe(res);
  });

  upstream.on('error', () => {
    if (!res.headersSent) {
      res.writeHead(502, { 'Content-Type': 'text/plain; charset=utf-8' });
    }
    res.end('无法连接 Antigravity Web 服务');
  });

  req.on('aborted', () => upstream.destroy());
  req.pipe(upstream);
});

server.on('upgrade', (req, socket, head) => {
  const upstream = net.connect(targetPort, targetHost, () => {
    const headers = rewriteHeaders(req.headers);
    const lines = [`${req.method} ${req.url} HTTP/${req.httpVersion}`];
    for (const [name, value] of Object.entries(headers)) {
      if (value === undefined) continue;
      if (Array.isArray(value)) {
        for (const item of value) lines.push(`${name}: ${item}`);
      } else {
        lines.push(`${name}: ${value}`);
      }
    }
    upstream.write(`${lines.join('\r\n')}\r\n\r\n`);
    if (head.length > 0) upstream.write(head);
    upstream.pipe(socket);
    socket.pipe(upstream);
  });

  upstream.on('error', () => socket.destroy());
  socket.on('error', () => upstream.destroy());
});

server.on('error', (err) => {
  console.error(`hub-proxy: ${err.message}`);
  process.exit(1);
});

server.listen(listenPort, listenHost, () => {
  console.error(`hub-proxy: ${publicOrigin} -> ${targetOrigin}`);
});
