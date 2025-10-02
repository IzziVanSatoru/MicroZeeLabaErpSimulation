# 📘 MicroZeeLabaErpSimulation

Mini ERP Simulation dengan **Flask (Python)** untuk backend dan **Vite + Preact (JavaScript)** untuk frontend. Project ini dibuat untuk mensimulasikan **Inventory Management**, **Finance Auto Calculation**, dan **Transaction Reporting** tanpa database.

---

## 🚀 Fitur Utama

1. **Inventory Management (On the Fly)**
   - POST pembelian → stok naik
   - POST penjualan → stok turun

2. **Finance AutoCalc**
   - Setiap transaksi otomatis update revenue, expense, dan profit.
   - Insight positif (profit) atau negatif (rugi).

3. **Auto Instant Report**
   - Report keuangan langsung terlihat.
   - Transaction List menampilkan riwayat transaksi.

---

## 📂 Struktur Project

### Backend (`/backend`)
```
│── app/
│   ├── __init__.py   # Inisialisasi Flask + CORS + Health Check
│   ├── routes.py     # Endpoint API (Inventory & Finance)
│   └── models.py     # Model sederhana: Inventory, Transaction, Finance
│
├── run.py            # Entry point untuk menjalankan Flask server
└── requirements.txt  # Dependensi Python
```

### Frontend (`/frontend`)
```
frontend/
│── src/
│   ├── App.jsx             # Root Component
│   ├── main.jsx            # Entry point Vite + Preact
│   └── components/
│       ├── Inventory.jsx   # Form transaksi (purchase/sale)
│       ├── FinanceReport.jsx # Laporan keuangan realtime
│       └── TransactionList.jsx # Daftar transaksi
│
├── index.html
├── package.json
└── vite.config.js
```

---

## 🔧 Cara Instalasi & Run

### 1. Clone Repository
```bash
git clone https://github.com/IzziVanSatoru/MicroZeeLabaErpSimulation.git
cd MicroZeeLabaErpSimulation
```

### 2. Setup Backend (Flask)
```bash
python -m venv venv
venv\Scripts\activate   # Windows
source venv/bin/activate # Linux / Mac

pip install -r requirements.txt
python run.py
```

👉 Backend berjalan di: `http://127.0.0.1:5000`

### 3. Setup Frontend (Vite + Preact)
```bash
cd ../frontend
npm install
npm run dev
```

👉 Frontend berjalan di: `http://localhost:5173`

---

## 🧪 Cara Testing API (Postman / curl)

### Test Health Check
```http
GET http://127.0.0.1:5000/health
```
Response:
```json
{
  "status": "ok",
  "app": "MicroZeeLabaErpSimulation"
}
```

### Test Purchase (Tambah Stok)
```http
POST http://127.0.0.1:5000/inventory
Content-Type: application/json

{
  "type": "purchase",
  "sku": "ABC123",
  "name": "Indomie Goreng",
  "qty": 10,
  "unit_price": 3000
}
```
Response:
```json
{
  "message": "Purchase recorded successfully",
  "inventory": {"sku": "ABC123", "name": "Indomie Goreng", "qty": 10}
}
```

### Test Sale (Kurangi Stok)
```http
POST http://127.0.0.1:5000/inventory
Content-Type: application/json

{
  "type": "sale",
  "sku": "ABC123",
  "qty": 5,
  "unit_price": 4000
}
```
Response:
```json
{
  "message": "Sale recorded successfully",
  "inventory": {"sku": "ABC123", "name": "Indomie Goreng", "qty": 5}
}
```

---

## 📊 Flowchart Backend ↔ Frontend

```mermaid
flowchart TD
    A[User Input di Frontend (Inventory Form)] -->|POST JSON| B[Flask Backend /inventory]
    B --> C[Models.py: Inventory & Transaction]
    C --> D[Finance AutoCalc Update]
    D --> E[Return JSON Response]
    E -->|fetch API| F[Frontend Update: FinanceReport + TransactionList]
```

---

## 📖 Contoh Alur Penggunaan

1. User buka **Frontend** → Isi form `Purchase` barang (misalnya: Indomie, qty 10, harga 3000).
2. Data dikirim ke **Backend** → `Inventory` bertambah, `Finance` mencatat expense Rp 30,000.
3. User isi form `Sale` barang (misalnya: Indomie, qty 5, harga 4000).
4. Data dikirim ke **Backend** → `Inventory` berkurang 5, `Finance` mencatat revenue Rp 20,000.
5. **FinanceReport** langsung update:
   - Total Revenue: Rp 20,000
   - Total Expense: Rp 30,000
   - Profit: -Rp 10,000 → Status: 🔴 Negative
6. Semua transaksi tampil di **TransactionList**.

---

## ✅ Ringkasan
- **Backend**: Flask REST API untuk inventory, transaction, finance.
- **Frontend**: Preact + Tailwind, 3 komponen utama.
- **Testing**: Bisa via Postman / langsung dari frontend.
- **Flow**: Form Input → API Flask → Update Model → Return JSON → Frontend render ulang.

---

🔥 Dengan project ini, lu bisa belajar fullstack ERP mini mulai dari **API design**, **frontend integration**, sampai **finance reporting**.

