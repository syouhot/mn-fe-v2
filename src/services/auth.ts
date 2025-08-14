import { apiRequest } from './index';

interface NonceRes {
    nonce: string;
}

// 获取随机数
export const getNonce = async (address: string): Promise<NonceRes> => {
    return await apiRequest<NonceRes>(`/authorizations/${address}/nonce`, {
        method: 'GET',
    });
};

// 钱包登录
export const walletLogin = async (params: {
    address: string;
    nonce: string;
    signature: string;
    invitation_code?: string;
}): Promise<{ token: string }> => {
    return await apiRequest<{ token: string }>(`/authorizations/wallet`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
    });
};
