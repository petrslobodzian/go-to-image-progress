import React from 'react';

const GoalAchieved = ({ onReset }) => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark font-display group/design-root overflow-x-hidden">
      <header className="absolute top-0 right-0 z-10 p-4">
        <button
          onClick={onReset}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-white/80 hover:text-white"
        >
          <span className="material-symbols-outlined text-2xl"> close </span>
        </button>
      </header>
      <main className="flex w-full grow flex-col">
        <div className="relative w-full @container">
          <div className="w-full gap-1 overflow-hidden @[480px]:gap-2 aspect-[2/3] flex">
            <div
              className="w-full bg-center bg-no-repeat bg-cover aspect-auto rounded-none flex-1"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCuAUKZyHZ6G1zK3zoyAorx0b2QXYjLPfa6x_JcJXOKyAp-Pw4jG2HU-c6z2p_AO3h6f0Tj9YTWxP4b7pk2ZzrhR9N6xJ6xHKER2IjxQ-Lx4LKutkfncbYmMpTAqnCns6tcwFVk44m307L2iUq2ycoLjlnkrYfeYE6iDfqZzEOL6wFkbOu-zo0-RKvX6YL1pXXDCHjz02FKXrRON11TTAmmHfvLRQd7G3Fuhmk4Hvfa34ivegcJpMGfegb3ak4hl3su4tnlr34JHoGX")',
              }}
            ></div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/70 to-transparent"></div>
          <div className="absolute bottom-4 right-4">
            <button className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20">
              <span className="material-symbols-outlined"> share </span>
            </button>
          </div>
        </div>
        <div className="relative z-10 -mt-24 flex flex-col items-center justify-end px-4 pb-6 text-center">
          <h1 className="text-white tracking-light text-4xl font-bold leading-tight drop-shadow-lg md:text-5xl">
            Goal Achieved!
          </h1>
          <p className="mt-2 text-white/90 text-base font-normal leading-normal drop-shadow-md">
            You saved $25,000 for your New Car!
          </p>
        </div>
        <div className="flex flex-col items-center px-4">
          <p className="text-white/90 text-lg font-semibold leading-normal pt-4 pb-4">
            What's next?
          </p>
          <div className="flex w-full max-w-[480px] flex-col items-stretch gap-3 py-3">
            <button
              onClick={onReset}
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-5 bg-primary text-[#102216] text-base font-bold leading-normal tracking-[0.015em] w-full transition-transform hover:scale-105"
            >
              <span className="truncate">Withdraw Funds</span>
            </button>
            <button
              onClick={onReset}
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-5 bg-primary/20 text-white text-base font-bold leading-normal tracking-[0.015em] w-full transition-colors hover:bg-primary/30"
            >
              <span className="truncate">Keep Investing</span>
            </button>
            <button
              onClick={onReset}
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-5 bg-transparent text-white/80 text-base font-bold leading-normal tracking-[0.015em] w-full transition-colors hover:text-white hover:bg-white/10"
            >
              <span className="truncate">Create New Goal</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default GoalAchieved;
