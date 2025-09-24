// src/wagmiConfig.js
import { createConfig, http } from "wagmi";
import { mainnet } from "wagmi/chains";
import { injected } from "wagmi/connectors";

export const wagmiConfig = createConfig({
  chains: [mainnet],
  transports: {
    [mainnet.id]: http(), // boleh ganti ke Alchemy/Infura, tapi connect tdk perlu RPC khusus
  },
  connectors: [
    injected({
      target: "metaMask",
      shimDisconnect: true, // penting agar status connect/disconnect sinkron
    }),
  ],
  ssr: false,
  // optional, sering membantu agar reconnect tidak nyangkut
  // autoConnect: true,  // bisa nyalakan jika mau
});
