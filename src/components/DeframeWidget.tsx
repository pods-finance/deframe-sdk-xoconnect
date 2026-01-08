import {
  DeframeProvider,
  EarnWidget,
  type TxUpdateEvent,
} from "kek-testing-something-16abc";
// @ts-expect-error - XOConnectProvider is not typed
import type { XOConnectProvider } from "xo-connect";
import { ethers, type Signer } from "ethers";

import envs from "../constants/envs";
import decToHexChain from "../utils/decToHexChain";
import sendTransaction from "../utils/sendTransaction";
import switchChain from "../utils/switchChain";
import hexToDecChain from "../utils/hexToDecChain";

const BYTECODE_OUTPUT = "safeWallet";

type BytecodeTransaction = {
  to: string;
  value: string;
  data: string;
  chainId: string;
};

type ProcessBytecodePayload = {
  clientTxId: string;
  bytecodes: BytecodeTransaction[];
  simulateError?: boolean;
};

type UpdateTxStatus = (event: TxUpdateEvent) => void;

type DeframeWidgetProps = {
  rawProvider: XOConnectProvider;
  provider: ethers.providers.Web3Provider;
  signer: Signer;
  safeWalletAddress: `0x${string}`;
  walletAddress: `0x${string}`;
};

const DeframeWidget = (DeframeWidgetProps: DeframeWidgetProps) => {
  const { rawProvider, provider, signer, safeWalletAddress, walletAddress } =
    DeframeWidgetProps;
  const handleProcessBytecode = async (
    payload: ProcessBytecodePayload,
    { updateTxStatus }: { updateTxStatus: UpdateTxStatus }
  ) => {
    updateTxStatus({
      type: "SIGNATURE_PROMPTED",
      clientTxId: payload.clientTxId,
    });
    try {
      await switchChain(
        rawProvider,
        provider,
        decToHexChain(Number(payload.bytecodes[0].chainId))
      );
      const to = payload.bytecodes[0].to;
      const value = payload.bytecodes[0].value;
      const data = payload.bytecodes[0].data;
      const chainId = hexToDecChain(payload.bytecodes[0].chainId);

      const txHash = await sendTransaction(to, value, data, signer);

      if (!txHash) {
        throw new Error("Transaction hash is null");
      }

      updateTxStatus({
        type: "TX_SUBMITTED",
        clientTxId: payload.clientTxId,
        chainId,
        txHash,
      });

      updateTxStatus({
        type: "TX_CONFIRMED",
        clientTxId: payload.clientTxId,
        txHash,
      });
    } catch (e) {
      if (e instanceof Error) {
        updateTxStatus({
          type: "SIGNATURE_ERROR",
          clientTxId: payload.clientTxId,
        });
      }
    }
  };

  return (
    <DeframeProvider
      config={{
        theme: {
          mode: "dark",
          preset: "default",
        },
        debug: true,
        DEFRAME_API_URL: envs.DEFRAME_API_URL,
        DEFRAME_API_KEY: envs.DEFRAME_API_KEY,
        walletAddress: safeWalletAddress ?? undefined,
        bytecodeOutput: BYTECODE_OUTPUT,
      }}
      processBytecode={handleProcessBytecode}
    >
      <div className="w-screen h-screen flex flex-col gap-4 justify-center items-center">
        <h1 className="text-2xl font-bold">Deframe Widget XoConnect example</h1>
        <p className="text-gray-500 text-xs leading-relaxed">
          EOA: {walletAddress}
        </p>
        <p className="text-gray-500 text-xs leading-relaxed">
          Safe: {safeWalletAddress}
        </p>
        <EarnWidget />
      </div>
    </DeframeProvider>
  );
};

export default DeframeWidget;
