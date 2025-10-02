# models/models.py
import threading
import itertools
from datetime import datetime

class InventoryError(Exception):
    pass

class TransactionManager:
    def __init__(self):
        self._lock = threading.Lock()
        self._id_iter = itertools.count(1)
        self._transactions = []

    def create_transaction(self, tx_type, sku, name, qty, unit_price):
        with self._lock:
            tx_id = next(self._id_iter)
            tx = {
                "id": tx_id,
                "type": tx_type,
                "sku": sku,
                "name": name,
                "qty": qty,
                "unit_price": unit_price,
                "total": qty * unit_price,
                "timestamp": datetime.utcnow().isoformat()
            }
            self._transactions.append(tx)
            return tx

    def recent(self, n=5):
        return list(reversed(self._transactions[-n:]))

    def all(self):
        return list(self._transactions)

class InventoryManager:
    def __init__(self, allow_negative=False):
        self._lock = threading.Lock()
        self._items = {}
        self.allow_negative = allow_negative

    def apply_purchase(self, sku, name, qty, unit_price):
        with self._lock:
            if sku not in self._items:
                self._items[sku] = {"name": name, "qty": 0, "avg_cost": 0}
            rec = self._items[sku]
            total_cost = rec["avg_cost"] * rec["qty"] + qty * unit_price
            rec["qty"] += qty
            rec["avg_cost"] = total_cost / rec["qty"]

    def apply_sale(self, sku, qty):
        with self._lock:
            if sku not in self._items:
                raise InventoryError(f"SKU {sku} not found")
            rec = self._items[sku]
            if not self.allow_negative and rec["qty"] < qty:
                raise InventoryError(f"Insufficient stock for {sku}")
            rec["qty"] -= qty

    def peek_avg_cost(self, sku):
        return self._items[sku]["avg_cost"]

    def get_name(self, sku):
        return self._items[sku]["name"]

    def summary(self):
        return self._items

class FinanceManager:
    def __init__(self, inventory, transactions):
        self._lock = threading.Lock()
        self.revenue = 0.0
        self.cogs = 0.0
        self.gross_profit = 0.0
        self.net_profit = 0.0
        self.inventory = inventory
        self.transactions = transactions

    def on_purchase(self, tx):
        pass  # purchases cuma update inventory

    def on_sale(self, tx, cost_per_unit):
        with self._lock:
            self.revenue += tx["total"]
            self.cogs += cost_per_unit * tx["qty"]
            self.gross_profit = self.revenue - self.cogs
            self.net_profit = self.gross_profit  # no other expenses

    def summary(self):
        return {
            "revenue": self.revenue,
            "cogs": self.cogs,
            "gross_profit": self.gross_profit,
            "net_profit": self.net_profit
        }

    def generate_report(self, since=None, until=None):
        txs = self.transactions.all()
        return {
            "transactions_count": len(txs),
            "finance_summary": self.summary(),
            "inventory_snapshot": self.inventory.summary()
        }
