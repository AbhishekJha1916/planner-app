import { useEffect, useState, useCallback } from "react";
import api from "../api/api";
import debounce from "lodash.debounce";

const PlannerPage = () => {
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [tasks, setTasks] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  // Fetch planner data
  useEffect(() => {
    const fetchPlanner = async () => {
      try {
        const res = await api.get(`/planner/${date}`);
        setTasks(res.data?.tasks || []);
        setNotes(res.data?.notes || "");
      } catch {
        setTasks([]);
        setNotes("");
      }
    };

    fetchPlanner();
  }, [date]);

  // Auto-save (debounced)
  const autoSave = useCallback(() => {
    const debouncedSave = debounce(async (tasks: string[], notes: string) => {
      setSaving(true);
      await api.post("/planner", { date, tasks, notes });
      setSaving(false);
    }, 800);
    return debouncedSave(tasks, notes);
  }, [date, tasks, notes]);

  useEffect(() => {
    autoSave();
  }, [tasks, notes, autoSave]);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-black dark:text-white">
      <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Daily Planner</h1>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border p-2 mb-4"
          title="date"
        />

        <h2 className="font-semibold mb-2">Tasks</h2>

        {tasks.map((task, index) => (
          <div key={index} className="flex gap-2 mb-2">
            <input
              className="border p-2 flex-1"
              value={task}
              title="task"
              onChange={(e) => {
                const updated = [...tasks];
                updated[index] = e.target.value;
                setTasks(updated);
              }}
            />
            <button
              onClick={() => setTasks(tasks.filter((_, i) => i !== index))}
              className="text-red-500"
            >
              ✕
            </button>
          </div>
        ))}

        <button
          onClick={() => setTasks([...tasks, ""])}
          className="bg-blue-600 text-white px-3 py-1 mb-4"
        >
          + Add Task
        </button>

        <h2 className="font-semibold mb-2">Notes</h2>

        <textarea
          className="border w-full p-2 h-24"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          title="notes"
        />

        <p className="text-sm mt-2 text-gray-500">
          {saving ? "Saving..." : "All changes saved"}
        </p>
      </div>
    </div>
  );
};

export default PlannerPage;
