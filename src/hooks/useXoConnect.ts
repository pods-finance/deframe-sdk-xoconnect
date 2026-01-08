import { useState, useCallback, useEffect, useRef } from "react";
import { ethers, type Signer } from "ethers";
// @ts-expect-error - XOConnectProvider is not typed
import { XOConnectProvider } from "xo-connect";

import envs from "../constants/envs";

const useXoConnect = () => {
  const [provider, setProvider] =
    useState<ethers.providers.Web3Provider | null>(null);
  const [rawProvider, setRawProvider] = useState<XOConnectProvider | null>(
    null
  );
  const [address, setAddress] = useState<string | null>(null);
  const [signer, setSigner] = useState<Signer | null>(null);
  const [isConnecting, setIsConnecting] = useState<boolean>(false);
  const initialized = useRef(false);

  const connect = useCallback(async () => {
    if (isConnecting) return;
    setIsConnecting(true);

    try {
      const raw = new XOConnectProvider({
        rpcs: {
          "0x1": envs.ETHEREUM_RPC_URL,
          "0x89": envs.POLYGON_RPC_URL,
        },
        defaultChainId: "0x1",
      });
      const web3 = new ethers.providers.Web3Provider(raw, "any");

      await web3.send("eth_requestAccounts", []);

      try {
        await web3.send("wallet_switchEthereumChain", [{ chainId: "0x1" }]);
      } catch (e) {
        console.warn("XO Chain switch warning:", e);
      }

      const newSigner = web3.getSigner();
      const newAddress = await newSigner.getAddress();

      setRawProvider(raw);
      setProvider(web3);
      setSigner(newSigner);
      setAddress(newAddress);
    } catch (err: unknown) {
      console.error("Connection Error:", err);
    } finally {
      setIsConnecting(false);
    }
  }, [isConnecting]);

  const disconnect = useCallback(async () => {
    setAddress(null);
    setSigner(null);
    initialized.current = false;
  }, []);

  useEffect(() => {
    if (!address && !initialized.current) {
      initialized.current = true;
      connect();
    }
  }, [address, connect]);

  return {
    provider,
    rawProvider,
    address,
    signer,
    connect,
    disconnect,
    isConnecting,
  };
};

export default useXoConnect;
