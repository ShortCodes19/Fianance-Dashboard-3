import TransactionItem from "./TransactionItem";

const TransactionList = ({ transactions, onDelete, onEdit }) => {
  return (
    <ul className="mt-3 divide-y divide-slate-100">
      {transactions.length === 0 ? (
        <li className="grid min-h-64 place-items-center py-10 text-center">
          <div>
            <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-slate-100 text-xl">
              ✦
            </div>
            <p className="mt-4 font-semibold text-slate-700">
              No transactions yet
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Your new entries will show up here.
            </p>
          </div>
        </li>
      ) : (
        transactions.map((transaction) => (
          <TransactionItem
            key={transaction.id}
            transaction={transaction}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))
      )}
    </ul>
  );
};

export default TransactionList;
