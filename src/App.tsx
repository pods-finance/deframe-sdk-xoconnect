import { ethers, type Signer } from "ethers";

import DeframeWidget from "./components/DeframeWidget";
import useXoConnect from "./hooks/useXoConnect";
import useSafeWallet from "./hooks/useSafeWallet";
import { useMemo } from "react";

function DeframeIntegration() {
  const {
    address: walletAddress,
    rawProvider,
    provider,
    signer,
    isConnecting,
  } = useXoConnect();
  const { safeWallet, isLoading, isError } = useSafeWallet(walletAddress);

  const renderContent = useMemo(() => {
    if (isConnecting) {
      return (
        <p className="text-gray-500 text-xs leading-relaxed">
          Conectando a wallet...
        </p>
      );
    }

    if (!walletAddress) {
      return (
        <p className="text-gray-500 text-xs leading-relaxed">
          Erro ao conectar a wallet
        </p>
      );
    }

    if (isLoading) {
      return (
        <p className="text-gray-500 text-xs leading-relaxed">
          Criando safe wallet...
        </p>
      );
    }

    if (isError || !safeWallet) {
      return (
        <p className="text-gray-500 text-xs leading-relaxed">
          Erro ao criar safe wallet
        </p>
      );
    }
    return (
      <DeframeWidget
        rawProvider={rawProvider}
        provider={provider as ethers.providers.Web3Provider}
        signer={signer as Signer}
        safeWalletAddress={safeWallet?.address as `0x${string}`}
        walletAddress={walletAddress as `0x${string}`}
      />
    );
  }, [
    isLoading,
    isError,
    safeWallet,
    rawProvider,
    provider,
    signer,
    walletAddress,
    isConnecting,
  ]);

  return renderContent;
}

export default DeframeIntegration;
