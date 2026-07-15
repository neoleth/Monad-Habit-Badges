import React from 'react';
import { Droplet, Activity, Rocket, CheckCircle2, Loader2 } from 'lucide-react';
import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { CONTRACT_ADDRESS, CONTRACT_ABI } from '../config/wagmi';

export const HABITS = [
  { id: 1, name: 'Daily Faucet Claimer', description: 'Claim testnet MON from the official faucet today.', frequency: 'Daily', icon: Droplet, color: 'from-blue-500 to-cyan-500' },
  { id: 2, name: 'Weekly Active User', description: 'Complete at least 5 transactions on Monad this week.', frequency: 'Weekly', icon: Activity, color: 'from-green-500 to-emerald-500' },
  { id: 3, name: 'Monad Pioneer', description: 'Interact with a core protocol or smart contract.', frequency: 'One-time', icon: Rocket, color: 'from-purple-500 to-pink-500' },
];

export function HabitList() {
  const { address } = useAccount();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-[12px] uppercase tracking-[1px] text-[#a1a1aa] mb-4 font-semibold">Daily Missions</h2>
        <div className="flex flex-col gap-4">
          {HABITS.filter(h => h.frequency === 'Daily').map(habit => (
            <HabitCard key={habit.id} habit={habit} address={address} />
          ))}
        </div>
      </div>
      <div>
        <h2 className="text-[12px] uppercase tracking-[1px] text-[#a1a1aa] mb-4 font-semibold">Weekly Objectives</h2>
        <div className="flex flex-col gap-4">
          {HABITS.filter(h => h.frequency !== 'Daily').map(habit => (
            <HabitCard key={habit.id} habit={habit} address={address} />
          ))}
        </div>
      </div>
    </div>
  );
}

const HabitCard: React.FC<{ habit: typeof HABITS[0], address?: `0x${string}` }> = ({ habit, address }) => {
  // Check if user has badge
  const { data: hasBadge, refetch } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: CONTRACT_ABI,
    functionName: 'hasBadge',
    args: address ? [address, BigInt(habit.id)] : undefined,
    query: { enabled: !!address }
  });

  const { writeContract, data: hash, isPending } = useWriteContract();
  
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const isClaimed = hasBadge || isSuccess;

  const handleClaim = () => {
    // In a real hackathon project, you might verify via an API first.
    // Here we just let them claim directly via the contract.
    writeContract({
      address: CONTRACT_ADDRESS as `0x${string}`,
      abi: CONTRACT_ABI,
      functionName: 'claimBadge',
      args: [BigInt(habit.id)],
    } as any);
  };

  const Icon = habit.icon;

  return (
    <div className="bg-[#16161a] border border-[#222224] rounded-[20px] p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 hover:border-[#3f3f46] transition-colors">
      
      <div className="flex gap-4 sm:gap-5 items-center flex-1 min-w-0">
        <div className={`w-16 h-16 shrink-0 rounded-[16px] bg-[#1e1b2e] border-2 flex items-center justify-center text-[#836ef9] ${isClaimed ? 'border-[#222224] text-[#3f3f46] bg-[#121214]' : 'border-[#836ef9]'}`}>
          <Icon className="w-8 h-8" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="text-[16px] sm:text-[18px] font-semibold text-white mb-1 truncate">{habit.name}</div>
          <div className="text-[13px] sm:text-[14px] text-[#a1a1aa] leading-tight sm:leading-normal">{habit.description}</div>
        </div>
      </div>

      <button
        onClick={handleClaim}
        disabled={isClaimed || isPending || isConfirming}
        className={`w-full sm:w-auto px-5 py-2.5 rounded-[12px] font-semibold text-[14px] transition-all whitespace-nowrap shrink-0 ${
          isClaimed 
            ? 'bg-transparent border border-[#222224] text-[#52525b] cursor-not-allowed'
            : isPending || isConfirming
            ? 'bg-transparent border border-[#222224] text-[#a1a1aa] cursor-wait'
            : 'bg-[#836ef9] text-white hover:opacity-90 border border-transparent'
        }`}
      >
        {isClaimed ? 'Claimed' : (isPending || isConfirming) ? 'Minting...' : 'Verify & Mint'}
      </button>
    </div>
  );
}
