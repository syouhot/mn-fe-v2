#!/bin/bash

# Docker build script for MetaLand Frontend

set -e

echo "🚀 开始构建 MetaLand Frontend Docker 镜像..."

# 设置镜像标签
IMAGE_NAME="metaland-frontend"
TAG=${1:-latest}
FULL_TAG="$IMAGE_NAME:$TAG"

echo "📦 构建镜像: $FULL_TAG"

# 构建 Docker 镜像
docker build -t $FULL_TAG .

echo "✅ 镜像构建完成: $FULL_TAG"

# 显示镜像信息
echo "📊 镜像信息:"
docker images | grep $IMAGE_NAME

echo "🎉 构建完成！"
echo ""
echo "运行命令:"
echo "  docker run -p 3000:3000 $FULL_TAG"
echo ""
echo "或者使用 docker-compose:"
echo "  docker-compose up -d" 