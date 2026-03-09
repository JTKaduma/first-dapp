import "@rainbow-me/rainbowkit/styles.css";
import "dotenv/config";
import { getDefaultConfig } from "@rainbow-me/rainbowkit";
// import { WagmiProvider } from "wagmi";
import { sepolia } from "wagmi/chains";
// import { QueryClientProvider, QueryClient } from "@tanstack/react-query";


export const config = getDefaultConfig({
  appName: 'My RainbowKit App',
  projectId: "PROJECT_ID",
  chains: [sepolia],
  ssr: true, // If your dApp uses server side rendering (SSR)
});
