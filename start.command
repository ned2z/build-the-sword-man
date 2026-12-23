#!/bin/bash
# ดับเบิลคลิกไฟล์นี้เพื่อเปิด Build The Sword Man (ทั้งบน Mac และมือถือใน Wi-Fi เดียวกัน)
cd "$(dirname "$0")"
PORT=8766
LAN_IP=$(ipconfig getifaddr en0 2>/dev/null)
if [ -z "$LAN_IP" ]; then
  LAN_IP=$(ipconfig getifaddr en1 2>/dev/null)
fi

echo "=========================================="
echo "⚔️  Build The Sword Man — 3D Fitness App"
echo "=========================================="
echo "💻 เปิดบน Mac    : http://localhost:$PORT"
if [ -n "$LAN_IP" ]; then
  echo "📱 เปิดบนมือถือ  : http://$LAN_IP:$PORT"
  echo "   (เชื่อมต่อ Wi-Fi เดียวกัน แล้วเปิดผ่าน Safari/Chrome)"
fi
echo "   ปิดหน้าต่างนี้เพื่อหยุด server"
echo "=========================================="

( sleep 1; open "http://localhost:$PORT" ) &
python3 -m http.server $PORT
