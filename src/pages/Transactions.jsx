import TransactionsTable from "../components/transactions/TransactionsTable";

const Transactions = () => {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
          Transactions
        </p>

        <h1 className="mt-2 text-4xl font-bold">
          Transaction History
        </h1>

        <p className="mt-2 max-w-2xl text-zinc-400">
          Review payments, invoices, transfers, and transaction activity.
        </p>
      </div>

      <TransactionsTable />
    </div>
  );
};

export default Transactions;