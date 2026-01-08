import type { ethers } from "ethers";
// @ts-expect-error - XOConnectProvider is not typed
import type { XOConnectProvider } from "xo-connect";

const switchChain = async (
  rawProvider: XOConnectProvider | null,
  provider: ethers.providers.Web3Provider | null,
  targetHexChainId: string
) => {
  if (!rawProvider || !provider) return;

  const currentHex =
    (await rawProvider.request?.({ method: "eth_chainId" })) ??
    (await provider.send("eth_chainId", []));

  if ((currentHex || "").toLowerCase() !== targetHexChainId.toLowerCase()) {
    await rawProvider.request?.({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: targetHexChainId }],
    });
  }
};

export default switchChain;
