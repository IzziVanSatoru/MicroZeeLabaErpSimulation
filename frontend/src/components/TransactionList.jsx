export default function TransactionList({ transactions }) {
  if (transactions.length === 0) {
    return (
      <div className="transaction-card max-w-4xl mx-auto mt-10 p-6 bg-white rounded-2xl shadow-xl border border-blue-200">
        <h2 className="text-2xl font-bold text-center mb-4 bg-gradient-to-r from-blue-500 to-purple-600 text-transparent bg-clip-text">
          Transaction List
        </h2>
        <p className="text-center text-gray-500">No transactions yet.</p>
      </div>
    );
  }

  return (
    <div className="transaction-card max-w-4xl mx-auto mt-10 p-6 bg-white rounded-2xl shadow-xl border border-blue-200">
      <h2 className="text-2xl font-bold text-center mb-6 bg-gradient-to-r from-blue-500 to-purple-600 text-transparent bg-clip-text">
        Transaction List
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
              <th className="py-2 px-4 text-left">Type</th>
              <th className="py-2 px-4 text-left">SKU</th>
              <th className="py-2 px-4 text-left">Name</th>
              <th className="py-2 px-4 text-left">Qty</th>
              <th className="py-2 px-4 text-left">Unit Price</th>
              <th className="py-2 px-4 text-left">Total</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t, idx) => (
              <tr
                key={idx}
                className={`border-b ${
                  t.type === "sale"
                    ? "bg-green-50 hover:bg-green-100"
                    : "bg-purple-50 hover:bg-purple-100"
                }`}
              >
                <td className="py-2 px-4 font-medium capitalize">{t.type}</td>
                <td className="py-2 px-4">{t.sku}</td>
                <td className="py-2 px-4">{t.name || "-"}</td>
                <td className="py-2 px-4">{t.qty}</td>
                <td className="py-2 px-4">Rp {t.unit_price}</td>
                <td className="py-2 px-4 font-semibold">Rp {t.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
