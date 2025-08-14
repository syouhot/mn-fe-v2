#!/bin/sh

set -e

echo "🚀 Starting Next.js App..."

# 设置基本环境变量
export NODE_ENV=${NODE_ENV:-production}
export PORT=${PORT:-3000}

echo "NODE_ENV: $NODE_ENV"
echo "PORT: $PORT"

# 直接启动 Next.js 应用
exec node server.js 