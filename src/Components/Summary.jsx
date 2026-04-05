import { useContext } from "react";
import { FinanceContext } from "./FinanceContext";

export default function SummaryCards() {
  const { transactions } = useContext(FinanceContext);

  const income = transactions.filter(t => t.type === "Income").reduce((a,b)=>a+b.amount,0);
  const expense = transactions.filter(t => t.type === "Expense").reduce((a,b)=>a+b.amount,0);

  return (
    <div className="grid grid-cols-3 gap-10 p-5">
      <Card title="Total" value={income + expense} />
      <Card title="Income" value={income} />
      <Card title="Expense" value={expense} />
    </div>
  );
}
function Card({ title, value }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <p className="text-lg  text-black font-bold">{title}</p>
      <h2>₹{value}</h2>
    </div>
  );
}