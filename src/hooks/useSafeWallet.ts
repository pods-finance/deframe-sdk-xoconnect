import { useState, useEffect } from "react";

import envs from "../constants/envs";

interface SafeWalletResponse {
  address: string;
  owner: string;
  chainId: number;
}

const useSafeWallet = (walletAddress: string | null | undefined) => {
  const [safeWallet, setSafeWallet] = useState<SafeWalletResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);

  useEffect(() => {
    if (walletAddress && safeWallet === null) {
      const createSafeWallet = async () => {
        setIsLoading(true);
        setIsError(false);
        try {
          const response = await fetch(envs.DEFRAME_API_URL + "/safe-wallet", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-api-key": envs.DEFRAME_API_KEY,
            },
            body: JSON.stringify({ owner: walletAddress, chainId: 137 }),
          });

          if (!response.ok) {
            throw new Error(
              `Failed to create safe wallet: ${response.statusText}`
            );
          }

          const data: SafeWalletResponse = await response.json();
          setSafeWallet(data);
        } catch (err) {
          setIsError(true);
          console.error("Error creating safe wallet:", err);
        } finally {
          setIsLoading(false);
        }
      };

      createSafeWallet();
    }
  }, [walletAddress, safeWallet]);

  return { safeWallet, isLoading, isError };
};

export default useSafeWallet;
