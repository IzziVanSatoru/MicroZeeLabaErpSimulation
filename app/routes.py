# app/routes.py
from flask import Blueprint, request, jsonify
from models.models import InventoryManager, TransactionManager, FinanceManager, InventoryError

bp = Blueprint("main", __name__)

# in-memory singletons
inventory = InventoryManager()
transactions = TransactionManager()
finance = FinanceManager(inventory=inventory, transactions=transactions)

def snapshot():
    return {
        "inventory": inventory.summary(),
        "finance": finance.summary(),
        "transactions": transactions.recent(5)
    }

# Endpoint 1: Inventory (beli / jual)
@bp.route("/inventory", methods=["POST"])
def inventory_ops():
    """
    POST payload:
    {
      "type": "purchase" | "sale",
      "sku": "SKU-001",
      "name": "Mie Ayam",    # required if purchase
      "qty": 10,
      "unit_price": 2500
    }
    """
    data = request.get_json(force=True)
    tx_type = data.get("type")
    sku = data.get("sku")
    qty = float(data.get("qty", 0))
    price = float(data.get("unit_price", 0))

    if tx_type == "purchase":
        tx = transactions.create_transaction("purchase", sku, data.get("name"), qty, price)
        inventory.apply_purchase(sku, data.get("name"), qty, price)
        finance.on_purchase(tx)
        return jsonify({"ok": True, "transaction": tx, "snapshot": snapshot()}), 201

    elif tx_type == "sale":
        try:
            avg_cost = inventory.peek_avg_cost(sku)
            tx = transactions.create_transaction("sale", sku, inventory.get_name(sku), qty, price)
            inventory.apply_sale(sku, qty)
            finance.on_sale(tx, cost_per_unit=avg_cost)
            return jsonify({"ok": True, "transaction": tx, "snapshot": snapshot()}), 201
        except InventoryError as e:
            return jsonify({"error": str(e)}), 400
        except KeyError as e:
            return jsonify({"error": f"SKU not found: {sku}"}), 400

    else:
        return jsonify({"error": "type must be 'purchase' or 'sale'"}), 400

# Endpoint 2: Finance Report
@bp.route("/finance/report", methods=["POST"])
def finance_report():
    """
    POST payload (optional):
    {
      "since": "2025-10-01T00:00:00",
      "until": "2025-10-02T00:00:00"
    }
    """
    filters = request.get_json(force=True) if request.data else {}
    report = finance.generate_report(
        since=filters.get("since"),
        until=filters.get("until")
    )
    return jsonify({"ok": True, "report": report}), 200
