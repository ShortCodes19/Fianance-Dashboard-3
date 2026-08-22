import { useEffect, useState } from "react";
import Summary from "./components/Summary";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import Header from "./components/Header";
import TransactionFilter from "./components/TransactionFilter";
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
  const [filter, setFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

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

  const filteredTransactions = transactions.filter((item) => {
    const typeMatches = filter === "all" || item.type === filter;

    const categoryMatches =
      categoryFilter === "all" || item.category === categoryFilter;
    return typeMatches && categoryMatches;
  });

  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
    if (sortBy === "highest") return Number(b.amount) - Number(a.amount);
    if (sortBy === "lowest") return Number(a.amount) - Number(b.amount);
    if (sortBy === "newest") return new Date(b.date) - new Date(a.date);
    if (sortBy === "oldest") return new Date(a.date) - new Date(b.date);
    return 0;
  });

  return (
    <div className="min-h-screen bg-linear-to-tr from-slate-900 bg-emerald-400 px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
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
          <TransactionFilter
            filter={filter}
            setFilter={setFilter}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
          <TransactionList
            transactions={sortedTransactions}
            onDelete={deleteTransactions}
            onEdit={setEditingTransaction}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
