const statusStyles = {
  Completed:
    "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20",
  Pending:
    "bg-amber-500/15 text-amber-400 border border-amber-500/20",
  Failed:
    "bg-rose-500/15 text-rose-400 border border-rose-500/20",
};

const TransactionRow = ({ transaction }) => {
  return (
    <tr className="border-b border-white/5 transition hover:bg-white/[0.03]">
      <td className="px-6 py-5">
        <div className="flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 font-semibold">
            {transaction.initials}
          </div>

          <div>
            <h3 className="font-medium text-white">
              {transaction.client}
            </h3>

            <p className="text-sm text-zinc-500">
              {transaction.email}
            </p>
          </div>
        </div>
      </td>

      <td className="px-6 py-5">
        <span className="font-semibold">
          ${transaction.amount.toLocaleString()}
        </span>
      </td>

      <td className="px-6 py-5">
        {transaction.type}
      </td>

      <td className="px-6 py-5">
        {transaction.method}
      </td>

      <td className="px-6 py-5">
        {transaction.date}
      </td>

      <td className="px-6 py-5">
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[transaction.status]}`}
        >
          {transaction.status}
        </span>
      </td>
    </tr>
  );
};

export default TransactionRow;