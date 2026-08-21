import { useState } from "react";
import Summary from "./components/Summary";
import TransactionForm from "./components/TransactionForm";
const App = () => {
  const [transactions, setTransactions] = useState([]);

  const addTransactions = (transaction) => {
    setTransactions((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        ...transaction,
      },
    ]);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-stone-900-50% px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      <Summary />
      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)]">
        <TransactionForm onAdd={addTransactions} />
      </div>
    </div>
  );
};

export default App;
