import { defineChain } from 'viem';
import { createConfig, http } from 'wagmi';
import { injected } from 'wagmi/connectors';

export const monadTestnet = defineChain({
  id: 10143,
  name: 'Monad Testnet',
  nativeCurrency: { name: 'Monad', symbol: 'MON', decimals: 18 },
  rpcUrls: {
    default: { http: ['https://testnet-rpc.monad.xyz/'] },
  },
  blockExplorers: {
    default: { name: 'Monad Explorer', url: 'https://testnet.monadexplorer.com/' },
  },
});

export const monadMainnet = defineChain({
  id: 1014, // Replace with actual if different
  name: 'Monad',
  nativeCurrency: { name: 'Monad', symbol: 'MON', decimals: 18 },
  rpcUrls: {
    default: { http: ['https://rpc.monad.xyz/'] },
  },
  blockExplorers: {
    default: { name: 'Monad Explorer', url: 'https://explorer.monad.xyz/' },
  },
});

export const wagmiConfig = createConfig({
  chains: [monadTestnet, monadMainnet],
  connectors: [
    injected(),
  ],
  transports: {
    [monadTestnet.id]: http(),
    [monadMainnet.id]: http(),
  },
});

export const CONTRACT_ADDRESS = "0x036Ce9De80e8b875622d1013c0d578411075fe70"; // Replace with your deployed contract address!

export const CONTRACT_ABI = [
  {
    "inputs": [{"internalType": "uint256","name": "habitId","type": "uint256"}],
    "name": "claimBadge",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "address","name": "","type": "address"},
      {"internalType": "uint256","name": "","type": "uint256"}
    ],
    "name": "hasBadge",
    "outputs": [{"internalType": "bool","name": "","type": "bool"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "uint256","name": "","type": "uint256"}],
    "name": "badgeNames",
    "outputs": [{"internalType": "string","name": "","type": "string"}],
    "stateMutability": "view",
    "type": "function"
  }
] as const;
