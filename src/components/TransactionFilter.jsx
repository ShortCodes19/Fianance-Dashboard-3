const TransactionFilter = ({
  filter,
  setFilter,
  categoryFilter,
  setCategoryFilter,
  sortBy,
  setSortBy,
}) => {
  const filterButton = (value) =>
    `rounded-xl px-3 py-2 text-sm font-semibold transition ${filter === value ? "bg-slate-900 text-white shadow-sm" : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"}`;

  return (
    <div className="flex flex-col gap-4 border-b border-slate-100 pb-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-emerald-400">
            Recent activity
          </h2>
          <p className="text-sm text-slate-500">
            Browse and manage your entries.
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setFilter("all")}
          className={filterButton("all")}
        >
          All
        </button>
        <button
          onClick={() => setFilter("income")}
          className={filterButton("income")}
        >
          Income
        </button>
        <button
          onClick={() => setFilter("expense")}
          className={filterButton("expense")}
        >
          Expense
        </button>

        <select
          className="ml-auto rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="all">All Categories</option>
          <option value="food">Food</option>
          <option value="transport">Transport</option>
          <option value="shopping">Shopping</option>
          <option value="bills">Bills</option>
          <option value="salary">Salary</option>
          <option value="other">Other</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100"
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="highest">Highest Amount</option>
          <option value="lowest">Lowest Amount</option>
        </select>
      </div>
    </div>
  );
};

export default TransactionFilter;
