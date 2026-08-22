const Header = ({ transaction }) => {
  return (
    <header className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
      <div>
        <div className="flex items-center gap-2.5">
          <div className="grid size-9 place-items-center rounded-xl bg-slate-900 text-lg text-white shadow-lg shadow-slate-900/15">
            ⌁
          </div>
          <div className="text-2xl font-extrabold tracking-tight text-slate-900">
            balan<span className="text-emerald-500">Cy</span>
          </div>
        </div>
        <p className="mt-3 text-sm font-medium text-slate-700">
          A clearer view of your everyday money.
        </p>
      </div>
      <div className="flex items-center gap-3 self-start rounded-2xl border border-white bg-white/80 px-4 py-3 shadow-sm backdrop-blur sm:self-auto">
        <div className="grid size-9 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
          ↗
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Recorded
          </p>
          <p className="text-sm font-bold text-slate-800">
            {transaction.length} transaction
            {transaction.length === 1 ? "" : "s"}
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;
