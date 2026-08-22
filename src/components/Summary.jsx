import React from "react";

const Summary = ({ transactions }) => {
  const totalBalance = transactions.reduce((balance, item) => {
    const amount = Number(item.amount);
    return item.type === "income" ? balance + amount : balance - amount;
  }, 0);

  const totalIncome = transactions.reduce((income, item) => {
    const amount = Number(item.amount);
    return item.type === "income" ? income + amount : income;
  }, 0);

  const totalExpense = transactions.reduce((expense, item) => {
    const amount = Number(item.amount);
    return item.type === "expense" ? expense + amount : expense;
  }, 0);

  const balanceColor =
    totalBalance > 0
      ? "text-emerald-400"
      : totalBalance < 0
        ? "text-rose-400"
        : "text-slate-300";

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 p-6 text-white shadow-xl shadow-slate-900/15">
        <div className="absolute right-8 top-10 size-32 rounded-full bg-emerald-400/20"></div>
        <div className="flex justify-between">
          <p className="relative text-sm font-medium text-slate-300">
            Total Balance
          </p>
          <span className=" grid size-9 place-items-center rounded-xl  ">
            <p className="text-emerald-600">↙</p>
            <p className="text-rose-600">↗</p>
          </span>
        </div>
        <span
          className={`relative mt-2 block text-3xl font-bold tracking-tight ${balanceColor}`}
        >
          $ {totalBalance.toFixed(2)}
        </span>
      </div>

      <div className="rounded-3xl border bg-emerald-50 border-emerald-100 p-6">
        <div className="flex justify-between">
          <p className="text-sm font-medium text-emerald-400">Total Income</p>
          <span className=" grid size-9 place-items-center rounded-xl bg-emerald-100/60 text-emerald-600">
            ↙
          </span>
        </div>

        <span className=" mt-2 block text-3xl font-bold tracking-tight text-emerald-900">
          ${totalIncome.toFixed(2)}
        </span>
      </div>

      <div className="rounded-3xl border bg-rose-50 border-rose-100 p-6">
        <div className="flex justify-between">
          <p className="text-sm font-medium text-rose-800/70">Total Expense</p>
          <span className=" grid size-9 place-items-center rounded-xl bg-rose-100 text-rose-600">
            ↗
          </span>
        </div>
        <span className=" mt-2 block text-3xl font-bold tracking-tight text-rose-900">
          ${totalExpense.toFixed(2)}
        </span>
      </div>
    </div>
  );
};

export default Summary;
