import { useTheme } from "../context/useTheme";
import { useAuth } from "../context/useAuth";

const Settings = () => {
  const { theme, toggleTheme } = useTheme();
  const { logout } = useAuth();

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Settings</h1>

      <div className="bg-white dark:bg-gray-800 p-4 rounded shadow space-y-4">
        <div className="flex justify-between items-center">
          <span>Theme</span>
          <button
            onClick={toggleTheme}
            className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded"
          >
            {theme === "dark" ? "Dark" : "Light"}
          </button>
        </div>

        <div className="flex justify-between items-center">
          <span>Logout</span>
          <button
            onClick={logout}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;