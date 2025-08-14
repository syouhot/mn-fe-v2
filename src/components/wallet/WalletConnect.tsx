'use client';
import { useEffect } from 'react';

import { WalletButton } from './WalletButton';
import { ConnectButton } from './ConnectButton';
import { useWallet } from '@/hooks/useWallet';
import { useUserStore } from '@/stores/index';

export default function WalletConnect() {
    const { isConnected, address } = useWallet();
    const { handleWalletLogin } = useUserStore();

    useEffect(() => {
        if (isConnected) {
            handleWalletLogin(address!);
        }
    }, [isConnected]);

    return <>{isConnected ? <WalletButton /> : <ConnectButton />}</>;
}
