#!/bin/bash
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR"

PORT=8765
while lsof -i ":$PORT" >/dev/null 2>&1; do
  PORT=$((PORT + 1))
done

echo "========================================================"
echo "  诡秘之主 × 宿命之环 · 典藏档案馆（153 幅油画完全体）"
echo "  正在启动本地服务: http://127.0.0.1:${PORT}/"
echo "  关闭本窗口或按 Ctrl+C 即可停止服务"
echo "========================================================"

(sleep 1 && open "http://127.0.0.1:${PORT}/") &
exec python3 -m http.server "$PORT" --bind 127.0.0.1
