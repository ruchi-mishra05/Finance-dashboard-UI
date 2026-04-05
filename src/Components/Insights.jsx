import { useContext } from "react";
import { FinanceContext } from "./FinanceContext";

export default function Insights() {
  const { transactions } = useContext(FinanceContext);
  const income = transactions.filter(t => t.type === "Income").reduce((a,b)=>a+b.amount,0);
  const expense = transactions.filter(t => t.type === "Expense").reduce((a,b)=>a+b.amount,0);

  const totalExpense = {};
  transactions.forEach(t=>{
    if(t.type==="Expense"){
      totalExpense[t.category]=(totalExpense[t.category]||0)+t.amount;
    }
  });

  const highest = Object.keys(totalExpense).reduce((a,b)=> totalExpense[a]>totalExpense[b]?a:b, "-");

  return (
    <div className="bg-white  text-black p-4 rounded shadow w-[1450px] h-[150px] ">
      <h3 className="text-xl text-black font-bold">Insights</h3>
      <p>Highest Spending: {highest}</p>
    </div>
  );
}