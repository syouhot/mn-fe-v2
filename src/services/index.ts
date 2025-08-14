// API服务基础配置
const API_BASE_URL = "/api/proxy";

// 通用请求headers
export const getCommonHeaders = (): HeadersInit => {
  // 从 localStorage 或其他地方获取 token
  const token = localStorage.getItem('token') || '';
  
  const headers: HeadersInit = {
    "priority": "u=1, i",
    "Accept": "*/*",
    "Connection": "keep-alive",
  };
  
  // 如果有 token，添加到请求头
  if (token) {
    headers["X-COMUNION-AUTHORIZATION"] = token;
  }
  
  return headers;
};

// 通用请求错误处理
export const handleApiError = (error: unknown): string => {
  return error instanceof Error ? error.message : 'Unknown error';
};

// 通用fetch包装器
export const apiRequest = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultOptions: RequestInit = {
    method: 'GET',
    headers: getCommonHeaders(),
  };

  const response = await fetch(url, { ...defaultOptions, ...options });
  
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  
  return response.json();
};

// 导出所有API服务
export * from './projectService';
export * from './saleLaunchpadService';
export * from './governanceService';
export * from './bountyService';
export * from './launchpadService'; 