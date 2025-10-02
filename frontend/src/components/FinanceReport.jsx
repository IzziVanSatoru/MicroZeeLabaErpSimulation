export default function FinanceReport({ transactions }) {
  const totalRevenue = transactions
    .filter((t) => t.type === "sale")
    .reduce((sum, t) => sum + t.total, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "purchase")
    .reduce((sum, t) => sum + t.total, 0);

  const profit = totalRevenue - totalExpense;

  return (
    <div className="finance-card max-w-md mx-auto mt-10 p-6 bg-white rounded-2xl shadow-xl border border-purple-200">
      <h2 className="text-2xl font-bold text-center mb-6 bg-gradient-to-r from-blue-500 to-purple-600 text-transparent bg-clip-text">
        Finance Report - Micro ERP
      </h2>

      <div className="space-y-2 text-gray-700">
        <p className="flex justify-between">
          <span className="font-medium">Total Revenue:</span>
          <span className="text-blue-600 font-semibold">Rp {totalRevenue}</span>
        </p>

        <p className="flex justify-between">
          <span className="font-medium">Total Expense:</span>
          <span className="text-purple-600 font-semibold">Rp {totalExpense}</span>
        </p>

        <p className="flex justify-between">
          <span className="font-medium">Profit:</span>
          <span
            className={`font-semibold ${
              profit >= 0 ? "text-green-600" : "text-red-600"
            }`}
          >
            Rp {profit}
          </span>
        </p>

        <p className="flex justify-between">
          <span className="font-medium">Status:</span>
          <span>
            {profit >= 0 ? "🟢 Positive" : "🔴 Negative"}
          </span>
        </p>
      </div>
    </div>
  );
}
