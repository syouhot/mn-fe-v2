import type { NextConfig } from "next";

import { codeInspectorPlugin } from 'code-inspector-plugin'

const nextConfig: NextConfig = {
  /* config options here */
  // 跳过构建时的 ESLint 检查
  eslint: {
    ignoreDuringBuilds: true,
  },
  // 启用 standalone 输出模式以支持 Docker
  output: 'standalone',
  webpack: (config, { dev, isServer }) => {
    config.plugins.push(codeInspectorPlugin({ bundler: 'webpack' }))
    
    // 如果是开发环境且不是服务端渲染，配置代理
    if (dev && !isServer) {
      // 注意：Next.js使用自己的开发服务器，不能直接使用webpack-dev-server的proxy
      // 建议使用API路由来处理代理
      console.log('Development mode - use API routes for proxy')
    }
    
    return config
  }
};

export default nextConfig;
