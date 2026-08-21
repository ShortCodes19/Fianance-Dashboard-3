import { useState } from "react";

const TransactionForm = ({ onAdd }) => {
  const [inputs, setInputs] = useState({
    description: "",
    amount: "",
    type: "",
    category: "",
    date: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !inputs.description ||
      !inputs.amount ||
      !inputs.type ||
      !inputs.category ||
      !inputs.date
    ) {
      return;
    }
    onAdd(inputs);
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
        <p className="mt-2 text-sm leading-6 text-slate-400">
          Keep your balance current in just a few details.
        </p>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <input
            type="text"
            name="description"
            value={inputs.description}
            onChange={handleChange}
            placeholder="Enter Description"
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-e-mist-400 focus:ring-4 focus:ring-emerald-400/10"
          />

          <input
            type="number"
            name="amount"
            value={inputs.amount}
            onChange={handleChange}
            placeholder="$"
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-e-mist-400 focus:ring-4 focus:ring-emerald-400/10"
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
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-e-mist-400 focus:ring-4 focus:ring-emerald-400/10"
          >
            <option value="">Select Category</option>
            <option value="food">Food</option>
            <option value="salary">Salary</option>
            <option value="transport">Transport</option>
            <option value="shopping">Shopping</option>
            <option value="bills">Bills</option>
            <option value="other">Other</option>
          </select>

          <input
            type="date"
            name="date"
            value={inputs.date}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-3 text-sm text-white outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/10"
          />

          <button
            type="submit"
            className="w-full rounded-xl bg-emerald-400 px-4 py-3 text-sm font-bold text-emerald-950 transition hover:bg-emerald-300 focus:outline-none focus:ring-4 focus:ring-emerald-400/30 sm:col-span-2"
          >
            Add
          </button>
        </form>
      </div>
    </div>
  );
};

export default TransactionForm;
