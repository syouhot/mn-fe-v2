import { apiRequest } from './index';

// Sale Launchpad 数据类型定义
export interface SaleLaunchpad {
  title: string;
  ended_at: number;
  raise_goal: number;
  raise_balance: number;
  dex_init_price: string;
  liquidity_rate: number;
}

// Sale Launchpad 列表响应类型
export interface SaleLaunchpadListResponse {
  list: SaleLaunchpad[];
}

// 获取 Sale Launchpad 列表
export const getSaleLaunchpadList = async (): Promise<SaleLaunchpad[]> => {
  try {
    const data = await apiRequest<SaleLaunchpadListResponse>('/sale_launchpads');
    console.log('--data_sale_salelaunchpadList: ', data);
    return data.list;
  } catch (error) {
    console.error('获取Sale Launchpad列表失败: ', error);
    throw error;
  }
}; 