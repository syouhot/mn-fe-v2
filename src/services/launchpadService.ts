import { apiRequest } from './index';

// 众筹项目数据类型定义
export interface Launchpad {
  title: string;
  end_time: string;
  raise_goal: number;
  raise_balance: number;
  buy_price: number;
  swap_percent: number;
}

// 众筹项目列表响应类型
export interface LaunchpadListResponse {
  list: Launchpad[];
}

// 获取众筹项目列表
export const getLaunchpadList = async (): Promise<Launchpad[]> => {
  try {
    const data = await apiRequest<LaunchpadListResponse>('/crowdfundings');
    console.log('data_launchpadList: ', data);
    return data.list;
  } catch (error) {
    console.error('获取众筹项目列表失败: ', error);
    throw error;
  }
}; 