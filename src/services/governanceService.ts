import { apiRequest } from './index';

// 治理提案数据类型定义
export interface Governance {
  title: string;
  description: string;
  status: number;
  vote_system: string;
  comer_id: number;
  comer: {
    name: string;
    activation: boolean;
  };
}

// 治理提案列表响应类型
export interface GovernanceListResponse {
  list: Governance[];
}

// 获取治理提案列表
export const getGovernanceList = async (): Promise<Governance[]> => {
  try {
    const data = await apiRequest<GovernanceListResponse>('/proposals');
    console.log('data_gov: ', data);
    return data.list;
  } catch (error) {
    console.error('获取治理提案列表失败: ', error);
    throw error;
  }
}; 