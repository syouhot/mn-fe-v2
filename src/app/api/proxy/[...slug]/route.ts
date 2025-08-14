import { NextRequest, NextResponse } from 'next/server'

// 定义正确的参数类型
type RouteContext = {
  params: Promise<{ slug: string[] }>
}

export async function GET(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { slug } = await context.params
    const searchParams = request.nextUrl.searchParams
    
    // 构建目标URL
    const baseUrl = 'https://metaland.mewkes.cn/api'
    const path = slug.join('/')
    const queryString = searchParams.toString()
    const targetUrl = `${baseUrl}/${path}${queryString ? `?${queryString}` : ''}`
    
    console.log('Proxying request to:', targetUrl)
    
    // 发起请求到目标API
    const response = await fetch(targetUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        // 可以根据需要添加其他请求头
      },
    })
    
    if (!response.ok) {
      return NextResponse.json(
        { error: 'Failed to fetch data' },
        { status: response.status }
      )
    }
    
    const data = await response.json()
    
    // 返回数据，自动处理CORS
    return NextResponse.json(data)
    
  } catch (error) {
    console.error('Proxy error:', error)
    return NextResponse.json(
      { error: 'Proxy request failed' },
      { status: 500 }
    )
  }
}

export async function POST(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { slug } = await context.params
    const body = await request.json()
    const searchParams = request.nextUrl.searchParams
    
    const baseUrl = 'https://metaland.mewkes.cn/api'
    const path = slug.join('/')
    const queryString = searchParams.toString()
    const targetUrl = `${baseUrl}/${path}${queryString ? `?${queryString}` : ''}`
    
    const response = await fetch(targetUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })
    
    if (!response.ok) {
      return NextResponse.json(
        { error: 'Failed to post data' },
        { status: response.status }
      )
    }
    
    const data = await response.json()
    return NextResponse.json(data)
    
  } catch (error) {
    console.error('Proxy POST error:', error)
    return NextResponse.json(
      { error: 'Proxy POST request failed' },
      { status: 500 }
    )
  }
} 