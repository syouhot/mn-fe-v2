import { create } from 'zustand';

import { getNonce, walletLogin } from '@/services/auth';

interface UserState {
    token: string | null;
    setToken: (token: string) => void;
    clearToken: () => void;
    isLoggedIn: () => boolean;
    handleWalletLogin: (address: string) => void;
}

export const useUserStore = create<UserState>((set, get) => ({
    token: localStorage.getItem('token'),

    setToken: (token: string) => {
        localStorage.setItem('token', token);
        set({ token });
    },

    clearToken: () => {
        localStorage.removeItem('token');
        set({ token: null });
    },

    isLoggedIn: () => {
        const { token } = get();
        return token !== null && token !== '';
    },

    //  钱包登录
    handleWalletLogin: async (address: string) => {
        const { token } = get();
        if (token) {
            return;
        }
        try {
            const { nonce } = await getNonce(address);
            const signature = await window.ethereum.request({
                method: 'personal_sign',
                params: [nonce, address],
            });

            const { token } = await walletLogin({ address, nonce, signature });

            get().setToken(token);
        } catch (error) {
            console.error(error);
        }
    },
}));
