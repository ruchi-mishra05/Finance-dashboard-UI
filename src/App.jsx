import React, { useContext } from 'react';
import Header from './Components/Header';
import SummaryCards from './Components/Summary';
import Chart from './Components/Chart';
import Breakdown from './Components/Breakdown';
import Insights from './Components/Insights';
import Transaction from './Components/Transaction';
import { FinanceContext } from './Components/FinanceContext';

function App() {
  const { dark } = useContext(FinanceContext);
  return (
       <div className={dark ? "dark" : ""}>   
    <div className="p-4 space-y-6  min-h-screen bg-white dark:bg-gray-900 text-black   p-4 rounded">
      <Header /> 
      <SummaryCards />
      <div className="grid grid-cols-2 gap-10 p-5">
        < Chart />
        <Breakdown />
        <div>
          <Insights />
          <Transaction />
        </div>
      </div>
      </div>
    
    </div>
  );
}

export default App;