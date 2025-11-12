import React from 'react';

const GoalDashboard = ({ onBack, onDetails }) => {
  return (
    <div className="relative flex h-screen w-full flex-col bg-background-light dark:bg-background-dark font-display">
      {/* Top App Bar */}
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between shrink-0">
        <div className="flex size-12 shrink-0 items-center justify-start text-zinc-900 dark:text-white">
          <span className="material-symbols-outlined text-3xl">menu</span>
        </div>
        <h2 className="text-zinc-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
          My Goal
        </h2>
        <div className="flex w-12 items-center justify-end">
          <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 bg-transparent text-zinc-900 dark:text-white gap-2 text-base font-bold leading-normal tracking-[0.015em] min-w-0 p-0">
            <span className="material-symbols-outlined text-3xl">
              account_circle
            </span>
          </button>
        </div>
      </div>
      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-4 py-2">
        {/* Goal Image Card */}
        <div className="relative w-full overflow-hidden rounded-xl shadow-lg">
          <div
            className="bg-cover bg-center"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCd43T071IbQHrNAc9Ay8U4kCKUag8Yp-_nuoX5Y9E1aCKBTBDEt8zpn-nfchX9473dwP8xU0n6KKaLjSV1uLEPXASYMAS4ZIF7BU252_R9bcyYp76qGis0SndSVSlAnWHyO2Qn_T5nRhfwAtxEJSrefiLLMDPjPUQxE0dR4rUwKSD6fm7w8yUCJh4kwDduTP246R3caB-EmtANvf7cCOEF5swo8S7ThsGLMPAqgl4UG1R7zz8X3oGMuFsYyV-zB1Fe8NXgtoh7va_o")',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/10"></div>
            {/* Progress Overlay */}
            <div
              className="absolute bottom-0 left-0 w-full bg-primary/70 dark:bg-primary/50"
              style={{ height: '75%', transition: 'height 0.5s ease-in-out' }}
            ></div>
            <div className="relative flex flex-col justify-end min-h-[350px] p-4">
              <div className="flex items-end justify-between gap-4">
                <div className="flex flex-1 flex-col gap-1">
                  <h1 className="text-white text-3xl font-bold leading-tight">
                    Dream Vacation to Japan
                  </h1>
                </div>
                <div className="relative flex size-20 items-center justify-center shrink-0">
                  <svg
                    className="size-full -rotate-90 transform"
                    viewBox="0 0 100 100"
                  >
                    <circle
                      className="stroke-current text-white/20"
                      cx="50"
                      cy="50"
                      fill="transparent"
                      r="45"
                      strokeWidth="8"
                    ></circle>
                    <circle
                      className="stroke-current text-primary transition-all duration-500 ease-in-out"
                      cx="50"
                      cy="50"
                      fill="transparent"
                      r="45"
                      strokeDasharray="282.74"
                      strokeDashoffset="70.685"
                      strokeLinecap="round"
                      strokeWidth="8"
                    ></circle>
                  </svg>
                  <span className="absolute text-2xl font-bold text-white">
                    75%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Progress Details */}
        <div className="flex flex-col gap-3 p-4 bg-zinc-100 dark:bg-zinc-800/30 rounded-lg mt-6">
          <div className="flex gap-6 justify-between items-center">
            <p className="text-zinc-800 dark:text-zinc-100 text-base font-medium leading-normal">
              Progress
            </p>
            <p className="text-zinc-900 dark:text-white text-base font-bold leading-normal">
              $7,500 / $10,000
            </p>
          </div>
          <div className="rounded-full bg-zinc-200 dark:bg-zinc-700/50 h-2">
            <div
              className="h-2 rounded-full bg-primary"
              style={{ width: '75%' }}
            ></div>
          </div>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm font-normal leading-normal text-center pt-1">
            You're so close! Keep it up!
          </p>
        </div>
      </main>
      {/* Button Group */}
      <div className="flex flex-col gap-3 p-4 pt-2 shrink-0">
        <button className="flex min-w-[84px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-5 bg-primary text-background-dark text-base font-bold leading-normal tracking-[0.015em]">
          <span className="truncate">Invest Now</span>
        </button>
        <button
          onClick={onDetails}
          className="flex min-w-[84px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-5 bg-primary/20 text-zinc-900 dark:text-primary dark:bg-primary/20 text-base font-bold leading-normal tracking-[0.015em]"
        >
          <span className="truncate">Goal Details</span>
        </button>
      </div>
      {/* Bottom Navigation Bar */}
      <div className="flex gap-2 border-t border-zinc-200 dark:border-zinc-800 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm px-4 pb-3 pt-2 shrink-0">
        <a
          className="flex flex-1 flex-col items-center justify-end gap-1 rounded-full text-zinc-500 dark:text-zinc-400"
          href="#"
        >
          <span className="material-symbols-outlined">home</span>
          <p className="text-xs font-medium leading-normal tracking-[0.015em]">
            Home
          </p>
        </a>
        <a
          className="flex flex-1 flex-col items-center justify-end gap-1 text-primary"
          href="#"
        >
          <span
            className="material-symbols-outlined"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            flag
          </span>
          <p className="text-xs font-bold leading-normal tracking-[0.015em]">
            Goals
          </p>
        </a>
        <a
          className="flex flex-1 flex-col items-center justify-end gap-1 text-zinc-500 dark:text-zinc-400"
          href="#"
        >
          <span className="material-symbols-outlined">bar_chart</span>
          <p className="text-xs font-medium leading-normal tracking-[0.015em]">
            Reports
          </p>
        </a>
        <a
          className="flex flex-1 flex-col items-center justify-end gap-1 text-zinc-500 dark:text-zinc-400"
          href="#"
        >
          <span className="material-symbols-outlined">person</span>
          <p className="text-xs font-medium leading-normal tracking-[0.015em]">
            Profile
          </p>
        </a>
      </div>
    </div>
  );
};

export default GoalDashboard;
