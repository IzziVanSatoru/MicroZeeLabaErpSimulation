import { useState } from "preact/hooks";
import Inventory from "./components/Inventory";
import FinanceReport from "./components/FinanceReport";
import TransactionList from "./components/TransactionList";
import './style/App.css';

export default function App() {
  const [transactions, setTransactions] = useState([]);

  const handleNewTransaction = (tx) => {
    setTransactions((prev) => [...prev, tx]);
  };

  return (
    <div className="app-container">
      <Inventory onTransaction={handleNewTransaction} />
      <FinanceReport transactions={transactions} />
      <TransactionList transactions={transactions} />
    </div>
  );
}
