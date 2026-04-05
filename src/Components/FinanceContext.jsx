import { createContext, useState } from "react";

export const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([
    { id: 1, date: "2026-04-01", category: "Food", amount: 2000, type: "Expense" },
    { id: 2, date: "2026-04-02", category: "Shopping", amount: 5000, type: "Expense" },
    { id: 3, date: "2026-04-03", category: "Salary", amount: 20000, type: "Income" },
  ]);

  const [role, setRole] = useState("viewer");
  const [dark, setDark] = useState(false);

  return (
    <FinanceContext.Provider value={{ transactions, setTransactions, role, setRole, dark, setDark }}>
      {children}
    </FinanceContext.Provider>
  );
};