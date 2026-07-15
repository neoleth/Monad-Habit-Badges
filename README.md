# Monad Habit Badges

A production-ready web application built for the Monad blockchain where users can connect their wallets and earn onchain Soulbound badges for completing daily or weekly crypto habits.

## 🚀 Features

- **Wallet Connection:** Supports MetaMask/WalletConnect via Wagmi and Viem.
- **Monad Network:** Configured for Monad Testnet with auto-switching if the wrong network is detected.
- **Soulbound Badges:** Onchain ERC-721 tokens that represent completed habits (non-transferable).
- **Elegant Dark UI:** Beautiful, responsive UI built with Tailwind CSS.

## 🛠️ Tech Stack

- **Frontend:** React, TypeScript, Tailwind CSS, Vite
- **Web3:** Wagmi, Viem, TanStack Query
- **Smart Contracts:** Solidity, OpenZeppelin

---

## 📜 Smart Contract Deployment (Remix IDE)

To deploy the smart contract on the Monad network, follow these steps:

1. Go to [Remix IDE](https://remix.ethereum.org/).
2. Create a new file in the `contracts` folder named `HabitBadgeTracker.sol`.
3. Copy the contents of `src/contracts/HabitBadgeTracker.sol` from this repository and paste it into Remix.
4. Go to the **Solidity Compiler** tab and ensure the compiler version is set to `^0.8.24`. Click **Compile HabitBadgeTracker.sol**.
5. Go to the **Deploy & Run Transactions** tab.
6. Set the **Environment** to `Injected Provider - MetaMask`.
7. Ensure your MetaMask is connected to the **Monad Testnet**.
   - *RPC URL:* `https://testnet-rpc.monad.xyz/`
   - *Chain ID:* `10143`
   - *Currency Symbol:* `MON`
8. Click **Deploy** and confirm the transaction in your wallet.
9. Once deployed, copy the **Contract Address**.

## 💻 Frontend Configuration

1. Open `src/config/wagmi.ts`.
2. Locate the `CONTRACT_ADDRESS` constant.
3. Replace the placeholder address with your newly deployed contract address:
   ```typescript
   export const CONTRACT_ADDRESS = "0xYourDeployedContractAddressHere";
   ```
4. Save the file.

## 🏃‍♂️ Running the App Locally

If you exported this project, you can run it locally:

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

## ⚠️ Notes for IFRAME/AI Studio Preview
Wallet connection extensions (like MetaMask) often block connections inside embedded iframes for security reasons. If you are previewing this app inside AI Studio:
- **Click the "Open in new tab" icon** in the top right corner of the preview window to interact with the wallet features seamlessly.
