import { useEffect, useState } from "react";

const TransactionForm = ({
  onAdd,
  editingTransaction,
  onEdit,
  setEditingTransaction,
}) => {
  const [inputs, setInputs] = useState({
    description: editingTransaction?.description ?? "",
    amount: editingTransaction?.amount ?? "",
    type: editingTransaction?.type ?? "",
    category: editingTransaction?.category ?? "",
    date: editingTransaction?.date ?? "",
  });

  useEffect(() => {
    setInputs({
      description: editingTransaction?.description ?? "",
      amount: editingTransaction?.amount ?? "",
      type: editingTransaction?.type ?? "",
      category: editingTransaction?.category ?? "",
      date: editingTransaction?.date ?? "",
    });
  }, [editingTransaction]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setInputs((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { description, amount, type, category, date } = inputs;
    if (!description || !amount || !type || !category || !date) return;

    if (editingTransaction) {
      onEdit({ ...inputs, id: editingTransaction.id });
    } else {
      onAdd(inputs);
    }

    setEditingTransaction(null);
    setInputs({
      description: "",
      amount: "",
      type: "",
      category: "",
      date: "",
    });
  };

  return (
    <div className="h-fit rounded-3xl bg-slate-900 p-5 text-white shadow-xl shadow-slate-900/15 sm:p-7">
      <div className="mb-6">
        <p className="text-sm font-semibold text-emerald-400">
          {editingTransaction ? "Make changes" : "Quick entry"}
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight">
          {editingTransaction ? "Edit transaction" : "Add a transaction"}
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          Keep your balance current in just a few details.
        </p>
      </div>
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        <input
          type="text"
          name="description"
          value={inputs.description}
          onChange={handleChange}
          placeholder="Enter description"
          className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/10"
        />
        <input
          type="number"
          name="amount"
          value={inputs.amount}
          onChange={handleChange}
          placeholder="$"
          className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/10"
        />
        <label
          className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-3 text-sm font-semibold transition ${inputs.type === "income" ? "border-emerald-400 bg-emerald-400/10 text-emerald-300" : "border-slate-700 bg-slate-800 text-slate-300"}`}
        >
          <input
            type="radio"
            name="type"
            value="income"
            checked={inputs.type === "income"}
            onChange={handleChange}
            className="accent-green-600"
          />
          Income
        </label>
        <label
          className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-3 text-sm font-semibold transition ${inputs.type === "expense" ? "border-rose-400 bg-rose-400/10 text-rose-300" : "border-slate-700 bg-slate-800 text-slate-300"}`}
        >
          <input
            type="radio"
            name="type"
            value="expense"
            checked={inputs.type === "expense"}
            onChange={handleChange}
            className="accent-red-600"
          />
          Expense
        </label>
        <select
          name="category"
          value={inputs.category}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-3 text-sm text-white outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/10"
        >
          <option value="">Select Category</option>
          <option value="food">Food</option>
          <option value="transport">Transport</option>
          <option value="shopping">Shopping</option>
          <option value="bills">Bills</option>
          <option value="salary">Salary</option>
          <option value="other">Other</option>
        </select>
        <input
          type="date"
          name="date"
          value={inputs.date}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-3 text-sm text-white outline-none scheme:dark focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/10"
        />
        <button
          type="submit"
          className="w-full rounded-xl bg-emerald-400 px-4 py-3 text-sm font-bold text-emerald-950 transition hover:bg-emerald-300 focus:outline-none focus:ring-4 focus:ring-emerald-400/30 sm:col-span-2"
        >
          {editingTransaction ? "Update" : "Add"}
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;
