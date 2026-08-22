const TransactionItem = ({ transaction, onDelete, onEdit }) => {
  const isIncome = transaction.type === "income";
  const date = new Date(`${transaction.date}T00:00:00`).toLocaleDateString(
    undefined,
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    },
  );

  return (
    <li className="group flex items-center gap-3 py-4 first:pt-4">
      <div
        className={`grid size-11 shrink-0 place-items-center rounded-2xl text-lg ${isIncome ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"}`}
      >
        {isIncome ? "↙" : "↗"}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-semibold text-slate-300 capitalize">
          {transaction.description}
        </h3>
        <p className="mt-0.5 text-xs font-medium capitalize text-slate-400">
          {transaction.category} · {date}
        </p>
      </div>
      <div className="text-right">
        <p
          className={`font-bold ${isIncome ? "text-emerald-600" : "text-rose-600"}`}
        >
          {isIncome ? "+" : "−"}${Number(transaction.amount).toFixed(2)}
        </p>
        <div className="mt-1 flex justify-end gap-1 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
          <button
            aria-label={`Edit ${transaction.description}`}
            onClick={() => onEdit(transaction)}
            className="rounded-md px-1.5 py-0.5 text-xs font-semibold text-slate-400 hover:bg-slate-100 hover:text-slate-800"
          >
            Edit
          </button>
          <button
            aria-label={`Delete ${transaction.description}`}
            onClick={() => onDelete(transaction.id)}
            className="rounded-md px-1.5 py-0.5 text-xs font-semibold text-slate-400 hover:bg-rose-50 hover:text-rose-600"
          >
            Delete
          </button>
        </div>
      </div>
    </li>
  );
};

export default TransactionItem;
