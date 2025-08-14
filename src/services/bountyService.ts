import { apiRequest } from './index';

// 悬赏任务数据类型定义
export interface Bounty {
  title: string;
  status: number;
  applicant_count: number;
  applicant_min_deposit: number;
  deposit_contract_token_symbol: number;
  reward: {
    token1_amount: number;
    token1_symbol: string;
    token2_amount: number;
    token2_symbol: string;
  };
  skills: Array<{
    tag: {
      tag: any;
      name: string;
    };
  }>;
}

// 悬赏任务列表响应类型
export interface BountyListResponse {
  list: Bounty[];
}

// 获取悬赏任务列表
export const getBountyList = async (): Promise<Bounty[]> => {
  try {
    const data = await apiRequest<BountyListResponse>('/bounties');
    console.log('data_bounties: ', data);
    return data.list;
  } catch (error) {
    console.error('获取悬赏任务列表失败: ', error);
    throw error;
  }
}; 