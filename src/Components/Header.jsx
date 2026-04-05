import { useContext } from "react";
import { FinanceContext } from "./FinanceContext";

export default function Header() {
  const { role, setRole, dark, setDark } = useContext(FinanceContext);

  return (
    <div className="flex justify-between items-center">
      <h1 className="text-3xl font-bold text-black dark:text-white">Finance Dashboard</h1>

      <div className="flex gap-3">
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>

        <button onClick={() => setDark(!dark)}
            className="px-3 py-1 bg-gray-800 text-white rounded"
    >
      {dark ? "Light ☀️" : "Dark 🌙"}</button>
      </div>
    </div>
  );
}