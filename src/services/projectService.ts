import { apiRequest } from './index';

// 项目数据类型定义
export interface Project {
  name: string;
  mission: string;
  id: number;
  connected_total: number;
}

// 项目详情数据类型定义
export interface ProjectDetails {
  name: string;
  overview: string;
  mission: string;
  kyc: string;
  contract_audit: string;
  id: number;
  connected_total: number;
  finance: {
    supply: number;
    symbol: string;
    name: string;
    contract_address: string;
  };
}

// 项目列表响应类型
export interface ProjectListResponse {
  list: Project[];
}

// 获取项目列表
export const getProjectList = async (): Promise<Project[]> => {
  try {
    const data = await apiRequest<ProjectListResponse>('/startup/startups');
    console.log('data_projectlist: ', data);
    return data.list;
  } catch (error) {
    console.error('获取项目列表失败: ', error);
    throw error;
  }
};

// 获取项目详情
export const getProjectDetail = async (id: string): Promise<ProjectDetails> => {
  try {
    const data = await apiRequest<ProjectDetails>(`/startup/startups/${id}`);
    console.log(' project_detail: ', data);
    return data;
  } catch (error) {
    console.error('获取项目详情失败: ', error);
    throw error;
  }
};

// 可以继续添加其他项目相关的API方法
// export const getProjectDetail = async (id: number): Promise<Project> => {
//   return apiRequest<Project>(`/startups/${id}`);
// }; 