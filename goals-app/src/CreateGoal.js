import React, { useState } from 'react';

const CreateGoal = ({ onBack, onCreateGoal }) => {
  const [goalName, setGoalName] = useState('');
  const [targetAmount, setTargetAmount] = useState('50,000');

  const isFormValid = goalName.trim() !== '' && parseFloat(targetAmount.replace(/,/g, '')) > 0;

  const handleCreateGoal = () => {
    if (isFormValid) {
      onCreateGoal({ name: goalName, amount: targetAmount });
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark">
      {/* Top App Bar */}
      <header className="sticky top-0 z-10 flex items-center justify-between bg-background-light/80 px-4 py-3 backdrop-blur-sm dark:bg-background-dark/80">
        <button
          onClick={onBack}
          className="flex size-10 shrink-0 items-center justify-center text-text-light-primary dark:text-text-dark-primary"
        >
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </button>
        <h1 className="flex-1 text-center text-lg font-bold text-text-light-primary dark:text-text-dark-primary">
          Create New Goal
        </h1>
        <div className="size-10 shrink-0"></div>
      </header>
      {/* Main Content */}
      <main className="flex-grow px-4 pb-28 pt-4">
        {/* Headline Text */}
        <h2 className="pb-6 pt-2 text-left text-3xl font-bold tracking-tight text-text-light-primary dark:text-text-dark-primary">
          What are you saving for?
        </h2>
        {/* Form */}
        <div className="flex flex-col gap-6">
          {/* Goal Name Text Field */}
          <label className="flex flex-col">
            <p className="pb-2 text-base font-medium text-text-light-primary dark:text-text-dark-primary">
              Goal Name
            </p>
            <input
              className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-border-light bg-card-light p-4 text-base font-normal leading-normal text-text-light-primary placeholder:text-text-light-secondary focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/30 dark:border-border-dark dark:bg-card-dark dark:text-text-dark-primary dark:placeholder:text-text-dark-secondary dark:focus:border-primary"
              placeholder="Warsaw Apartment Down Payment"
              value={goalName}
              onChange={(e) => setGoalName(e.target.value)}
            />
          </label>
          {/* Target Amount Text Field */}
          <label className="flex flex-col">
            <p className="pb-2 text-base font-medium text-text-light-primary dark:text-text-dark-primary">
              Target Amount
            </p>
            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-base text-text-light-secondary dark:text-text-dark-secondary">
                €
              </span>
              <input
                className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-border-light bg-card-light p-4 pl-8 text-base font-normal leading-normal text-text-light-primary placeholder:text-text-light-secondary focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/30 dark:border-border-dark dark:bg-card-dark dark:text-text-dark-primary dark:placeholder:text-text-dark-secondary dark:focus:border-primary"
                inputMode="decimal"
                type="text"
                value={targetAmount}
                onChange={(e) => setTargetAmount(e.target.value)}
              />
            </div>
          </label>
        </div>
        {/* Informational Card */}
        <div className="mt-8 @container">
          <div className="flex flex-col items-stretch justify-start rounded-xl bg-card-light shadow-sm dark:bg-card-dark">
            <div className="flex w-full min-w-72 grow flex-col items-stretch justify-center gap-2 p-5">
              <p className="text-lg font-bold text-text-light-primary dark:text-text-dark-primary">
                Goal Projection
              </p>
              <div className="flex items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <span className="material-symbols-outlined">
                      calendar_today
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <p className="text-sm font-normal text-text-light-secondary dark:text-text-dark-secondary">
                      Estimated Completion Date
                    </p>
                    <p className="text-base font-bold text-text-light-primary dark:text-text-dark-primary">
                      June 2028
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 rounded-lg bg-background-light p-3 dark:bg-background-dark">
                <span className="material-symbols-outlined text-xl text-text-light-secondary dark:text-text-dark-secondary">
                  info
                </span>
                <p className="text-sm font-normal text-text-light-secondary dark:text-text-dark-secondary">
                  Based on your current periodic investment of €500/month.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Fixed Bottom CTA Button */}
      <footer className="fixed bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-background-light to-transparent p-4 pb-6 dark:from-background-dark">
        <button
          className="flex h-14 w-full items-center justify-center rounded-full bg-primary text-base font-bold text-white transition-colors hover:bg-primary/90 disabled:opacity-50"
          disabled={!isFormValid}
          onClick={handleCreateGoal}
        >
          Create Goal
        </button>
      </footer>
    </div>
  );
};

export default CreateGoal;
