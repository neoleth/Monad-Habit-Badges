/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { useAccount, useConnect, useDisconnect, useSwitchChain } from 'wagmi';
import { Providers } from './components/Providers';
import { HabitList } from './components/HabitList';
import { Profile } from './components/Profile';
import { Activity, LayoutDashboard, UserCircle, Wallet, AlertCircle } from 'lucide-react';
import { monadTestnet } from './config/wagmi';

function AppContent() {
  const { address, isConnected, chain } = useAccount();
  const { connectors, connect, error } = useConnect();
  const { disconnect } = useDisconnect();
  const { chains, switchChain } = useSwitchChain();
  const isWrongNetwork = isConnected && chain?.id !== monadTestnet.id;
  const inIframe = window.self !== window.top;

  useEffect(() => {
    if (isWrongNetwork && switchChain) {
      switchChain({ chainId: monadTestnet.id });
    }
  }, [isWrongNetwork, switchChain]);
  
  return (
    <div className="min-h-screen bg-[#080808] text-[#ffffff] font-sans selection:bg-[#836ef9]/30">
      {/* Header */}
      <header className="border-b border-[#222224] bg-[#0d0d0f] sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-[72px] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#836ef9] flex items-center justify-center">
              <span className="text-[20px] font-bold text-white leading-none">M</span>
            </div>
            <div>
              <div className="text-[18px] font-bold text-[#ffffff] leading-tight tracking-tight">MonSkills</div>
              <div className="text-[11px] font-semibold text-[#a1a1aa] tracking-[0.5px] uppercase leading-tight">HABIT TRACKER</div>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-6 text-[14px] text-[#a1a1aa] font-medium mr-4">
              <span className="hover:text-white cursor-pointer transition-colors">Dashboard</span>
              <span className="hover:text-white cursor-pointer transition-colors">Leaderboard</span>
            </div>
            {isConnected ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-[#1a1a1c] border border-[#2d2d30] rounded-full px-4 py-2">
                  {chain && (
                    <>
                      <div className="w-2 h-2 rounded-full bg-[#10b981] shadow-[0_0_8px_#10b981]"></div>
                      <span className="text-[14px] text-white hidden sm:inline mr-1">{chain.name}</span>
                      <span className="text-[#52525b] hidden sm:inline mr-1">|</span>
                    </>
                  )}
                  <span className="text-[14px] font-mono text-[#ffffff]">
                    {address?.slice(0, 6)}...{address?.slice(-4)}
                  </span>
                  <button 
                    onClick={() => disconnect()}
                    className="ml-1 hover:text-[#836ef9] transition-colors text-[#a1a1aa]"
                    title="Disconnect"
                  >
                    <Wallet className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                {error && (
                  <span className="text-red-400 text-xs hidden sm:inline max-w-[200px] truncate" title={error.message}>
                    {inIframe ? "Try opening in a new tab." : "Connection failed."}
                  </span>
                )}
                <button
                  onClick={() => connect({ connector: connectors[0], chainId: monadTestnet.id })}
                  className="px-5 py-2.5 rounded-[12px] bg-[#836ef9] text-white text-[14px] font-semibold hover:opacity-90 transition-opacity border-none cursor-pointer"
                >
                  Connect Wallet
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-8">
        {!isConnected ? (
          <div className="flex flex-col items-center justify-center text-center py-24 px-4">
            <div className="w-20 h-20 bg-[#1e1b2e] border border-[#836ef9]/30 rounded-2xl flex items-center justify-center mb-6">
              <Wallet className="w-10 h-10 text-[#836ef9]" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white mb-4">
              Build Onchain Habits
            </h2>
            <p className="text-[#a1a1aa] max-w-md mx-auto mb-8 text-lg">
              Connect your wallet to earn soulbound badges for completing daily and weekly tasks on the Monad network.
            </p>
            {error && (
              <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm max-w-md mx-auto">
                {inIframe 
                  ? "Wallet connection often fails inside embedded previews. Please open this app in a new tab using the button in the top right corner." 
                  : error.message}
              </div>
            )}
            <button
              onClick={() => connect({ connector: connectors[0], chainId: monadTestnet.id })}
              className="px-8 py-3 rounded-[12px] bg-[#836ef9] text-white font-semibold hover:opacity-90 transition-opacity"
            >
              Get Started
            </button>
          </div>
        ) : isWrongNetwork ? (
          <div className="flex flex-col items-center justify-center text-center py-24 px-4">
            <div className="w-20 h-20 bg-[#1e1b2e] border border-[#836ef9]/30 rounded-2xl flex items-center justify-center mb-6">
              <AlertCircle className="w-10 h-10 text-[#836ef9]" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white mb-4">
              Wrong Network
            </h2>
            <p className="text-[#a1a1aa] max-w-md mx-auto mb-8 text-lg">
              Please switch your wallet to Monad Testnet to use this application.
            </p>
            <button
              onClick={() => switchChain({ chainId: monadTestnet.id })}
              className="px-8 py-3 rounded-[12px] bg-[#836ef9] text-white font-semibold hover:opacity-90 transition-opacity"
            >
              Switch to Monad Testnet
            </button>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-2 flex flex-col gap-8 w-full lg:w-2/3">
              <HabitList />
            </div>
            <div className="flex-1 w-full lg:w-1/3">
              <Profile />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Providers>
      <AppContent />
    </Providers>
  );
}
