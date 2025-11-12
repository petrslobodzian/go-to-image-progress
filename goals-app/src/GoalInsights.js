import React from 'react';

const GoalInsights = ({ onBack }) => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-x-hidden font-display">
      {/* TopAppBar */}
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10">
        <div
          onClick={onBack}
          className="text-black dark:text-white flex size-12 shrink-0 items-center justify-center"
        >
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </div>
        <h1 className="text-black dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
          Dream Vacation Fund
        </h1>
        <div className="flex size-12 shrink-0 items-center justify-center">
          {/* Placeholder for another icon if needed */}
        </div>
      </div>
      {/* Card: Streak Tracker */}
      <div className="p-4 @container">
        <div className="flex flex-col items-stretch justify-start rounded-xl @xl:flex-row @xl:items-start shadow-[0_0_4px_rgba(0,0,0,0.1)] bg-zinc-100 dark:bg-[#1C271F]">
          <div className="flex w-full min-w-72 grow flex-col items-stretch justify-center gap-2 p-6 @xl:p-8 text-center">
            <div className="flex justify-center">
              <div className="flex items-center justify-center bg-orange-500/10 dark:bg-orange-400/20 rounded-full h-16 w-16">
                <span className="material-symbols-outlined text-4xl text-orange-500 dark:text-orange-400">
                  local_fire_department
                </span>
              </div>
            </div>
            <p className="text-zinc-600 dark:text-[#9DB9A6] text-base font-medium leading-normal">
              Your Investment Streak
            </p>
            <p className="text-black dark:text-white text-6xl font-bold leading-tight tracking-tighter">
              12
            </p>
            <p className="text-zinc-500 dark:text-[#9DB9A6] text-lg font-normal leading-normal">
              Month Streak
            </p>
          </div>
        </div>
      </div>
      {/* TextGrid: Key Metrics */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4">
        <div className="flex flex-1 gap-3 rounded-xl border border-transparent dark:border-[#3B5443] bg-zinc-100 dark:bg-[#1C271F] p-4 flex-col">
          <div className="text-zinc-600 dark:text-white">
            <span className="material-symbols-outlined">calendar_today</span>
          </div>
          <div className="flex flex-col gap-1">
            <h2 className="text-black dark:text-white text-base font-bold leading-tight">
              Dec 2028
            </h2>
            <p className="text-zinc-500 dark:text-[#9DB9A6] text-sm font-normal leading-normal">
              Target Date
            </p>
          </div>
        </div>
        <div className="flex flex-1 gap-3 rounded-xl border border-transparent dark:border-[#3B5443] bg-zinc-100 dark:bg-[#1C271F] p-4 flex-col">
          <div className="text-zinc-600 dark:text-white">
            <span className="material-symbols-outlined">payments</span>
          </div>
          <div className="flex flex-col gap-1">
            <h2 className="text-black dark:text-white text-base font-bold leading-tight">
              $250
            </h2>
            <p className="text-zinc-500 dark:text-[#9DB9A6] text-sm font-normal leading-normal">
              Monthly Contribution
            </p>
          </div>
        </div>
        <div className="flex flex-1 gap-3 rounded-xl border border-transparent dark:border-[#3B5443] bg-zinc-100 dark:bg-[#1C271F] p-4 flex-col">
          <div className="text-zinc-600 dark:text-white">
            <span className="material-symbols-outlined">pie_chart</span>
          </div>
          <div className="flex flex-col gap-1">
            <h2 className="text-black dark:text-white text-base font-bold leading-tight">
              $5,400
            </h2>
            <p className="text-zinc-500 dark:text-[#9DB9A6] text-sm font-normal leading-normal">
              Total Invested
            </p>
          </div>
        </div>
        <div className="flex flex-1 gap-3 rounded-xl border border-transparent dark:border-[#3B5443] bg-zinc-100 dark:bg-[#1C271F] p-4 flex-col">
          <div className="text-zinc-600 dark:text-white">
            <span className="material-symbols-outlined">trending_up</span>
          </div>
          <div className="flex flex-col gap-1">
            <h2 className="text-black dark:text-white text-base font-bold leading-tight">
              +$350 (6.9%)
            </h2>
            <p className="text-zinc-500 dark:text-[#9DB9A6] text-sm font-normal leading-normal">
              Total Return
            </p>
          </div>
        </div>
      </div>
      {/* Charts: Growth Trajectory */}
      <div className="flex flex-wrap gap-4 px-4 py-6">
        <div className="flex min-w-72 flex-1 flex-col gap-2">
          <p className="text-zinc-800 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">
            Growth Trajectory
          </p>
          <div className="flex items-baseline gap-4">
            <p className="text-zinc-800 dark:text-white tracking-tight text-[32px] font-bold leading-tight truncate">
              Actual Progress
            </p>
            <div className="flex gap-1 items-center">
              <p className="text-zinc-500 dark:text-[#9DB9A6] text-sm font-normal leading-normal">
                Projected
              </p>
              <p className="text-primary text-sm font-medium leading-normal">
                +6.9%
              </p>
            </div>
          </div>
          <div className="flex min-h-[180px] flex-1 flex-col gap-8 py-4">
            <svg
              fill="none"
              height="148"
              preserveAspectRatio="none"
              viewBox="-3 0 478 150"
              width="100%"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  gradientUnits="userSpaceOnUse"
                  id="paint0_linear_1131_5935"
                  x1="236"
                  x2="236"
                  y1="1"
                  y2="149"
                >
                  <stop stopColor="#13EC5B" stopOpacity="0.2"></stop>
                  <stop offset="1" stopColor="#13EC5B" stopOpacity="0"></stop>
                </linearGradient>
              </defs>
              {/* Projected Path */}
              <path
                d="M0 109C18.1538 109 18.1538 21 36.3077 21C54.4615 21 54.4615 41 72.6154 41C90.7692 41 90.7692 93 108.923 93C127.077 93 127.077 33 145.231 33C163.385 33 163.385 101 181.538 101C199.692 101 199.692 61 217.846 61C236 61 236 45 254.154 45C272.308 45 272.308 121 290.462 121C308.615 121 308.615 149 326.769 149C344.923 149 344.923 1 363.077 1C381.231 1 381.231 81 399.385 81C417.538 81 417.538 129 435.692 129C453.846 129 453.846 25 472 25"
                stroke="#9DB9A6"
                strokeDasharray="4 4"
                strokeWidth="2"
              ></path>
              {/* Actual Path with fill */}
              <path
                d="M0 120C18.1538 120 18.1538 41 36.3077 41C54.4615 41 54.4615 51 72.6154 51C90.7692 51 90.7692 103 108.923 103C127.077 103 127.077 53 145.231 53C163.385 53 163.385 111 181.538 111C199.692 111 199.692 81 217.846 81C236 81 236 65 254.154 65C272.308 65 272.308 131 290.462 131C308.615 131 308.615 149 326.769 149V149H0V120Z"
                fill="url(#paint0_linear_1131_5935)"
              ></path>
              <path
                d="M0 120C18.1538 120 18.1538 41 36.3077 41C54.4615 41 54.4615 51 72.6154 51C90.7692 51 90.7692 103 108.923 103C127.077 103 127.077 53 145.231 53C163.385 53 163.385 111 181.538 111C199.692 111 199.692 81 217.846 81C236 81 236 65 254.154 65C272.308 65 272.308 131 290.462 131C308.615 131 308.615 149 326.769 149"
                stroke="#13ec5b"
                strokeLinecap="round"
                strokeWidth="3"
              ></path>
            </svg>
            <div className="flex justify-around">
              <p className="text-zinc-500 dark:text-[#9DB9A6] text-[13px] font-bold leading-normal tracking-[0.015em]">
                Jan
              </p>
              <p className="text-zinc-500 dark:text-[#9DB9A6] text-[13px] font-bold leading-normal tracking-[0.015em]">
                Mar
              </p>
              <p className="text-zinc-500 dark:text-[#9DB9A6] text-[13px] font-bold leading-normal tracking-[0.015em]">
                May
              </p>
              <p className="text-zinc-500 dark:text-[#9DB9A6] text-[13px] font-bold leading-normal tracking-[0.015em]">
                Jul
              </p>
              <p className="text-zinc-500 dark:text-[#9DB9A6] text-[13px] font-bold leading-normal tracking-[0.015em]">
                Sep
              </p>
              <p className="text-zinc-500 dark:text-[#9DB9A6] text-[13px] font-bold leading-normal tracking-[0.015em]">
                Nov
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* SectionHeader: Goal Health */}
      <h3 className="text-black dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">
        Goal Health
      </h3>
      {/* Status Indicators */}
      <div className="flex flex-col gap-3 p-4 pt-2">
        {/* Safety Buffer */}
        <div className="flex flex-col gap-3 rounded-xl bg-zinc-100 dark:bg-[#1C271F] p-4">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-zinc-600 dark:text-white">
              health_and_safety
            </span>
            <p className="flex-1 text-black dark:text-white text-base font-medium leading-tight">
              Safety Buffer
            </p>
            <p className="text-zinc-800 dark:text-white font-bold">80% Funded</p>
          </div>
          <div className="w-full bg-zinc-200 dark:bg-zinc-700 rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full"
              style={{ width: '80%' }}
            ></div>
          </div>
          <p className="text-zinc-500 dark:text-[#9DB9A6] text-sm font-normal leading-normal">
            Your buffer protects your goal from market dips.
          </p>
        </div>
        {/* Liquidity */}
        <div className="flex items-center gap-3 rounded-xl bg-zinc-100 dark:bg-[#1C271F] p-4">
          <span className="material-symbols-outlined text-zinc-600 dark:text-white">
            water_drop
          </span>
          <div className="flex-1">
            <p className="text-black dark:text-white text-base font-medium leading-tight">
              Liquidity Assurance
            </p>
            <p className="text-zinc-500 dark:text-[#9DB9A6] text-sm font-normal leading-normal">
              Your funds are liquid and can be accessed.
            </p>
          </div>
          <span className="material-symbols-outlined text-primary text-3xl">
            check_circle
          </span>
        </div>
      </div>
      {/* Spacer for Floating Button */}
      <div className="h-28"></div>
      {/* Floating CTA Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm">
        <button className="w-full bg-primary text-black font-bold py-4 px-6 rounded-lg text-base">
          Invest More
        </button>
      </div>
    </div>
  );
};

export default GoalInsights;
