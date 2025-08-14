#!/bin/bash

# Docker run script for MetaLand Frontend

set -e

IMAGE_NAME="metaland-frontend"
TAG=${1:-latest}
FULL_TAG="$IMAGE_NAME:$TAG"
CONTAINER_NAME="metaland-frontend"

echo "🚀 启动 MetaLand Frontend 容器..."

# 停止并删除已存在的容器
if [ "$(docker ps -aq -f name=$CONTAINER_NAME)" ]; then
    echo "🛑 停止并删除已存在的容器..."
    docker stop $CONTAINER_NAME
    docker rm $CONTAINER_NAME
fi

echo "▶️  运行新容器: $FULL_TAG"

# 运行容器
docker run -d \
  --name $CONTAINER_NAME \
  -p 3000:3000 \
  -e NODE_ENV=production \
  -e NEXT_TELEMETRY_DISABLED=1 \
  -e DEPLOY_ENV=PRODUCTION \
  -e EDITION=SELF_HOSTED \
  -e CONSOLE_API_URL=http://hk.metaland.top \
  -e APP_API_URL=http://hk.metaland.top \
  --restart unless-stopped \
  $FULL_TAG

echo "✅ 容器启动成功！"
echo ""
echo "📊 容器状态:"
docker ps | grep $CONTAINER_NAME

echo ""
echo "📝 查看日志:"
echo "  docker logs -f $CONTAINER_NAME"
echo ""
echo "🌐 访问应用:"
echo "  http://localhost:3000" 