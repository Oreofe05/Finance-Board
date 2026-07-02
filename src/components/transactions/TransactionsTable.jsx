import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import transactionData from "../../data/transactionData";
import TransactionRow from "./TransactionRow";

const TransactionsTable = () => {
  const [search, setSearch] = useState("");

  const filteredTransactions = useMemo(() => {
    return transactionData.filter((item) => {
      const value = search.toLowerCase();

      return (
        item.client.toLowerCase().includes(value) ||
        item.email.toLowerCase().includes(value) ||
        item.status.toLowerCase().includes(value) ||
        item.type.toLowerCase().includes(value)
      );
    });
  }, [search]);

  return (
    <section className="overflow-hidden rounded-3xl border border-white/5 bg-[#17181D]">

      <div className="flex flex-col gap-6 border-b border-white/5 p-8 lg:flex-row lg:items-center lg:justify-between">

        <div>
          <h2 className="text-2xl font-bold">
            Recent Transactions
          </h2>

          <p className="mt-2 text-zinc-500">
            Showing {filteredTransactions.length} transactions
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-white/5 bg-[#111113] px-4 py-3 lg:w-96">

          <Search
            size={18}
            className="text-zinc-500"
          />

          <input
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search clients..."
            className="w-full bg-transparent outline-none placeholder:text-zinc-600"
          />
        </div>

      </div>

      <div className="overflow-x-auto">

        <table className="w-full min-w-[900px]">

          <thead className="border-b border-white/5 bg-[#1D1F24]">

            <tr className="text-left text-xs uppercase tracking-[0.18em] text-zinc-500">

              <th className="px-6 py-5">
                Client
              </th>

              <th className="px-6 py-5">
                Amount
              </th>

              <th className="px-6 py-5">
                Type
              </th>

              <th className="px-6 py-5">
                Method
              </th>

              <th className="px-6 py-5">
                Date
              </th>

              <th className="px-6 py-5">
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredTransactions.map((transaction) => (

              <TransactionRow
                key={transaction.id}
                transaction={transaction}
              />

            ))}

          </tbody>

        </table>

      </div>

    </section>
  );
};

export default TransactionsTable;