#!/bin/bash
cd "$(dirname "$0")"
echo "正在启动【职路指南 · 互联网求职百科】本地预览服务..."
echo "启动后可在浏览器打开 http://localhost:5173"
(sleep 2 && open "http://localhost:5173") &
npm run dev -- --host --port 5173
