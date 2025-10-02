import { useState } from "preact/hooks";

export default function Inventory({ onTransaction }) {
  const [sku, setSku] = useState("");
  const [name, setName] = useState("");
  const [qty, setQty] = useState("");
  const [price, setPrice] = useState("");
  const [type, setType] = useState("purchase");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const tx = {
      type,
      sku,
      name: type === "purchase" ? name : undefined,
      qty: parseFloat(qty),
      unit_price: parseFloat(price),
      total: parseFloat(qty) * parseFloat(price),
    };

    try {
      const res = await fetch("http://127.0.0.1:5000/inventory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tx),
      });

      if (!res.ok) throw new Error("Failed to submit transaction");

      window.alert("✅ Transaction submitted successfully!");
      onTransaction(tx);

      setSku("");
      setName("");
      setQty("");
      setPrice("");
      setType("purchase");
    } catch (err) {
      window.alert("❌ Error: " + err.message);
    }
  };

  return (
    <div className="inventory-card max-w-md mx-auto mt-10 p-6 bg-white rounded-2xl shadow-xl border border-indigo-200">
      <h2 className="text-2xl font-bold text-center mb-6 bg-gradient-to-r from-blue-500 to-purple-600 text-transparent bg-clip-text">
        Inventory Transaction
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          <span className="text-gray-700 font-medium">Type</span>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="mt-1 w-full p-2 border rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-purple-400"
          >
            <option value="purchase">Purchase</option>
            <option value="sale">Sale</option>
          </select>
        </label>

        <label className="block">
          <span className="text-gray-700 font-medium">SKU</span>
          <input
            value={sku}
            onChange={(e) => setSku(e.target.value)}
            required
            className="mt-1 w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
          />
        </label>

        {type === "purchase" && (
          <label className="block">
            <span className="text-gray-700 font-medium">Name</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="mt-1 w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
            />
          </label>
        )}

        <label className="block">
          <span className="text-gray-700 font-medium">Quantity</span>
          <input
            type="number"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            required
            className="mt-1 w-full p-2 border rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-purple-400"
          />
        </label>

        <label className="block">
          <span className="text-gray-700 font-medium">Unit Price</span>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            className="mt-1 w-full p-2 border rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-purple-400"
          />
        </label>

        <button
          type="submit"
          className="w-full py-2 px-4 rounded-lg font-semibold text-white bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
