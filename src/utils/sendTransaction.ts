import type { Signer } from "ethers";

const sendTransaction = async (
  to: string,
  value: string,
  data: string,
  signer: Signer | null
) => {
  if (!signer) return;
  try {
    const tx = {
      to,
      value,
      data,
    };
    const sentTx = await signer.sendTransaction(tx);
    await sentTx.wait();
    return sentTx.hash;
  } catch (e) {
    console.error(`Send transaction error: ${e}`);
    return null;
  }
};

export default sendTransaction;
