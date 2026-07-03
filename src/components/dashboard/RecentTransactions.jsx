import transactionData from "../../data/transactionData";
import { Link } from "react-router-dom";

const RecentTransactions = () => {
  const recent = transactionData.slice(0, 5);

  return (
    <section className="rounded-3xl border border-white/5 bg-[#17181D] p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
            Transactions
          </p>

          <h2 className="mt-2 text-2xl font-bold">
            Recent Activity
          </h2>
        </div>

        <Link
            to="/transactions"
            className="rounded-xl border border-white/10 px-4 py-2 text-sm transition hover:bg-white/5"
            >
            View All
            </Link>
      </div>

      <div className="space-y-4">
        {recent.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between rounded-2xl bg-[#1D1F24] p-4"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 font-semibold">
                {item.initials}
              </div>

              <div>
                <p className="font-medium">{item.client}</p>
                <p className="text-sm text-zinc-500">{item.type}</p>
              </div>
            </div>

            <div className="text-right">
              <p className="font-semibold">
                ${item.amount.toLocaleString()}
              </p>

              <p className="text-sm text-zinc-500">
                {item.date}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecentTransactions;