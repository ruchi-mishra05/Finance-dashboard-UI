import { useContext, useState } from "react";
import { FinanceContext } from "./FinanceContext";

export default function Transaction() {
  const { transactions, role, setTransactions } = useContext(FinanceContext);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    category: "",
    amount: "",
    type: "Expense",
  });

  const filtered = transactions.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name.toLowerCase()]: value });
  };

  const handleAdd = () => {
    const newTransaction = {
      id: Date.now(),
      date: new Date().toISOString().split("T")[0],
      category: form.category,
      amount: parseFloat(form.amount) || 0,
      type: form.type,
    };

    setTransactions([...transactions, newTransaction]);
    setForm({ category: "", amount: "", type: "Expense" });
  };

  return (
    <div className="bg-white p-4 mt-7 rounded shadow w-[1450px] h-[450px]">
      <div className="grid gap-2">
        <input
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <input
          name="amount"
          type="number"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <select
          name="type"
          value={form.type}
          onChange={handleChange}
          className="border p-2 w-full"
        >
          <option value="Expense">Expense</option>
          <option value="Income">Income</option>
        </select>
        <button
          onClick={handleAdd}
          className="bg-blue-500 text-white px-3 py-1 mt-2 rounded"
        >
          Add Transaction
        </button>
      </div>

      <div className="mt-4">
        <input
          placeholder="Search by category"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 w-full"
        />
      </div>

      <div className="mt-4 space-y-2">
        {filtered.map((t) => (
          <div key={t.id} className="flex justify-between gap-4 text-sm">
            <span>{t.date}</span>
            <span>{t.category}</span>
            <span>{t.amount}</span>
            <span>{t.type}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

