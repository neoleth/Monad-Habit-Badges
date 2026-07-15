import { useAccount, useReadContracts } from 'wagmi';
import { CONTRACT_ADDRESS, CONTRACT_ABI } from '../config/wagmi';
import { HABITS } from './HabitList';
import { Shield, Trophy, Flame } from 'lucide-react';

export function Profile() {
  const { address } = useAccount();

  // Read all badges for the current user
  const { data: badgeResults, isLoading } = useReadContracts({
    contracts: HABITS.map(habit => ({
      address: CONTRACT_ADDRESS as `0x${string}`,
      abi: CONTRACT_ABI,
      functionName: 'hasBadge',
      args: [address as `0x${string}`, BigInt(habit.id)],
    }) as const),
    query: {
      enabled: !!address,
    }
  });

  const earnedBadges = HABITS.filter((_, index) => badgeResults?.[index]?.result);

  return (
    <div className="bg-[#121214] border border-[#222224] rounded-[24px] p-6 flex flex-col">
      <div>
        <h2 className="text-[12px] uppercase tracking-[1px] text-[#a1a1aa] mb-4 font-semibold">Profile Activity</h2>
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-[#1a1a1c] p-4 rounded-[16px] border border-[#222224]">
            <div className="text-[12px] text-[#a1a1aa] mb-1">Current Streak</div>
            <div className="text-[24px] font-bold text-[#836ef9]">3</div>
          </div>
          <div className="bg-[#1a1a1c] p-4 rounded-[16px] border border-[#222224]">
            <div className="text-[12px] text-[#a1a1aa] mb-1">Total Badges</div>
            <div className="text-[24px] font-bold text-[#836ef9]">
              {isLoading ? '-' : earnedBadges.length.toString().padStart(2, '0')}
            </div>
          </div>
        </div>

        <h2 className="text-[12px] uppercase tracking-[1px] text-[#a1a1aa] mb-4 font-semibold mt-2">Consistency</h2>
        <div className="grid grid-cols-7 gap-1.5 mb-8">
          {Array.from({ length: 28 }).map((_, i) => (
            <div key={i} className={`aspect-square rounded-[4px] ${[0, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 16, 17, 18, 19, 20, 21, 23, 24, 25, 26, 27].includes(i) ? 'bg-[#836ef9] shadow-[0_0_10px_rgba(131,110,249,0.3)]' : 'bg-[#222224]'}`} />
          ))}
        </div>

        <h2 className="text-[12px] uppercase tracking-[1px] text-[#a1a1aa] mb-4 font-semibold mt-8">Onchain Soulbound Collection</h2>
        <div className="grid grid-cols-3 gap-3">
          {earnedBadges.map(habit => {
            const Icon = habit.icon;
            return (
              <div key={habit.id} className="aspect-square bg-[#1e1b2e] border-2 border-[#836ef9] rounded-[12px] flex items-center justify-center text-[#836ef9]" title={habit.name}>
                <Icon className="w-6 h-6" />
              </div>
            );
          })}
          {Array.from({ length: Math.max(0, 6 - (earnedBadges.length || 0)) }).map((_, i) => (
            <div key={`empty-${i}`} className="aspect-square bg-[#1a1a1c] border border-dashed border-[#3f3f46] rounded-[12px] flex items-center justify-center text-[#3f3f46]" />
          ))}
        </div>
      </div>
    </div>
  );
}
