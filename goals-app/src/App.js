import { useState } from "react";
import CreateGoal from "./CreateGoal";
import VisualizeGoal from "./VisualizeGoal";
import GoalDashboard from "./GoalDashboard";
import GoalInsights from "./GoalInsights";
import GoalAchieved from "./GoalAchieved";

const initialGoals = [
  { icon: "home", name: "New Home" },
  { icon: "school", name: "Education" },
  { icon: "directions_car", name: "New Car" },
  { icon: "flight_takeoff", name: "Vacation" },
  { icon: "savings", name: "Retirement" },
  { icon: "health_and_safety", name: "Emergency Fund" },
];

function App() {
  const [currentScreen, setCurrentScreen] = useState("goal-list");
  const [goals, setGoals] = useState(initialGoals);

  const handleCreateGoal = (newGoal) => {
    setGoals((prevGoals) => [...prevGoals, { ...newGoal, icon: "add_circle" }]);
    setCurrentScreen("visualize-goal");
  };

  const reset = () => {
    setCurrentScreen("goal-list");
  }

  if (currentScreen === "create-goal") {
    return <CreateGoal onBack={() => setCurrentScreen("goal-list")} onCreateGoal={handleCreateGoal} />;
  }

  if (currentScreen === "visualize-goal") {
    return <VisualizeGoal onBack={() => setCurrentScreen("create-goal")} onComplete={() => setCurrentScreen("goal-dashboard")} />;
  }

  if (currentScreen === "goal-dashboard") {
    return <GoalDashboard onBack={() => setCurrentScreen("goal-list")} onDetails={() => setCurrentScreen("goal-insights")} />;
  }

  if (currentScreen === "goal-insights") {
    return <GoalInsights onBack={() => setCurrentScreen("goal-dashboard")} />;
  }

  if (currentScreen === "goal-achieved") {
    return <GoalAchieved onReset={reset} />;
  }

  return (
    <div className="bg-background-light dark:bg-background-dark font-display">
      <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
        {/* Top App Bar */}
        <div className="flex items-center p-4 pb-2">
          <div className="flex size-12 shrink-0 items-center justify-start text-zinc-900 dark:text-white">
            <span className="material-symbols-outlined">arrow_back</span>
          </div>
          <h1 className="flex-1 text-center text-lg font-bold leading-tight tracking-[-0.015em] text-zinc-900 dark:text-white">
            Create a New Goal
          </h1>
          <div className="size-12 shrink-0"></div> {/* Spacer */}
        </div>
        {/* Progress Indicator */}
        <div className="flex w-full flex-row items-center justify-center gap-2 py-4">
          <div className="h-1.5 w-6 rounded-full bg-primary"></div>
          <div className="h-1.5 w-6 rounded-full bg-primary/20"></div>
          <div className="h-1.5 w-6 rounded-full bg-primary/20"></div>
          <div className="h-1.5 w-6 rounded-full bg-primary/20"></div>
        </div>
        {/* Body Text */}
        <p className="px-4 pb-4 pt-2 text-base font-normal leading-normal text-zinc-600 dark:text-zinc-400">
          Let's get started. What are you saving for?
        </p>
        {/* Text Grid */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-4 p-4">
          {goals.map((goal) => (
            <div
              key={goal.name}
              className="flex flex-1 cursor-pointer flex-col items-start gap-3 rounded-xl border border-zinc-200 bg-white p-4 transition-all hover:border-primary/50 hover:bg-primary/5 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-primary/50 dark:hover:bg-primary/10"
              onClick={() => setCurrentScreen("goal-dashboard")}
            >
              <span className="material-symbols-outlined text-zinc-900 dark:text-white">
                {goal.icon}
              </span>
              <h2 className="text-base font-bold leading-tight text-zinc-900 dark:text-white">
                {goal.name}
              </h2>
            </div>
          ))}
        </div>
        {/* Custom Goal Card */}
        <div className="p-4 pt-0">
          <div
            className="flex w-full cursor-pointer flex-row items-center gap-4 rounded-xl border border-dashed border-primary/50 bg-primary/10 p-4 transition-all hover:bg-primary/20 dark:border-primary/40 dark:bg-primary/20 dark:hover:bg-primary/30"
            onClick={() => setCurrentScreen("create-goal")}
          >
            <span className="material-symbols-outlined text-primary">
              add_circle
            </span>
            <h2 className="text-base font-bold leading-tight text-primary">
              Create a Custom Goal
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
