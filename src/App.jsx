import { useEffect, useState } from "react";
import Summary from "./components/Summary";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import Header from "./components/Header";
const App = () => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    if (!saved) return [];
    try {
      return JSON.parse(saved);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const [editingTransaction, setEditingTransaction] = useState(null);

  const addTransactions = (transaction) => {
    setTransactions((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        ...transaction,
      },
    ]);
  };

  const deleteTransactions = (id) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
  };

  const editTransaction = (updatedItem) => {
    setTransactions((prev) =>
      prev.map((item) => {
        return item.id === updatedItem.id ? updatedItem : item;
      }),
    );
  };

  return (
    <div className="min-h-screen bg-linear-to-tr from-slate-900 via-stone-900-20% px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      <Header transaction={transactions} />
      <Summary transactions={transactions} />
      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)]">
        <TransactionForm
          onAdd={addTransactions}
          editingTransaction={editingTransaction}
          onEdit={editTransaction}
          setEditingTransaction={setEditingTransaction}
        />
        <div className="rounded-3xl bg-slate-900 p-4 shadow-[0_16px_45px_-24px_rgba(15,23,42,0.28)] sm:p-6">
          <TransactionList
            transactions={transactions}
            onDelete={deleteTransactions}
            onEdit={setEditingTransaction}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
