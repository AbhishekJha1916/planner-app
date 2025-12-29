import { useState } from "react";
import PlannerPage from "./PlannerPage";

const getWeekDates = () => {
  const today = new Date();
  const start = new Date(today);
  start.setDate(today.getDate() - today.getDay() + 1); // Monday

  return Array.from({ length: 7 }).map((_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d.toISOString().split("T")[0];
  });
};

const WeeklyPlanner = () => {
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const week = getWeekDates();

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Weekly Planner</h1>

      <div className="flex gap-2 mb-6">
        {week.map((date) => (
          <button
            key={date}
            onClick={() => setSelectedDate(date)}
            className={`px-3 py-2 rounded ${
              selectedDate === date
                ? "bg-blue-600 text-white"
                : "bg-gray-200"
            }`}
          >
            {new Date(date).toLocaleDateString("en-US", {
              weekday: "short",
              day: "numeric",
            })}
          </button>
        ))}
      </div>

      <PlannerPage key={selectedDate} />
    </div>
  );
};

export default WeeklyPlanner;