import { useContext } from "react";
import { FinanceContext } from "./FinanceContext";

export default function Breakdown() {
  const { transactions } = useContext(FinanceContext);

  const data = {};
  transactions.forEach(t=>{
    if(t.type==="Expense"){
      data[t.category]=(data[t.category]||0)+t.amount;
    }
  });

  return (
    <div className="bg-white  p-4 rounded shadow">
      <h3 className="text-xl font-bold  text-black">Spending Breakdown</h3>
      {Object.keys(data).map(key=>(
        <div key={key} className="flex justify-between">
          <span>{key}</span>
          <span>₹{data[key]}</span>
        </div>
      ))}
    </div>
  );
}