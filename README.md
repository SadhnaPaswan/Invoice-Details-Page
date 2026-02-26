# Invoice Details Module

A full-stack Invoice Details application built using React (Vite), Node.js, Express and MongoDB.

The UI is inspired by the provided Dribbble reference (structure only, not copied).

---

## Features

Database Models:
- Invoice
- InvoiceLine
- Payment

Backend APIs:
GET /api/invoices/
→ Get all invoices

GET /api/invoices/archived-list
→ Get archived invoices

GET /api/invoices/:id
→ Get invoice details (invoice + line items + payments + totals)

POST /api/invoices/
→ Create new invoice

PUT /api/invoices/:id
→ Update invoice

POST /api/invoices/:id/payments
→ Add payment (validation: amount > 0 and ≤ balanceDue)

POST /api/invoices/archive
→ Archive invoice

POST /api/invoices/restore
→ Restore archived invoice

Frontend Route:
- /invoices/:id

Page Includes:
- Header (Invoice Number, Customer Name, Status, Dates)
- Line Items Table
- Totals Section
- Payments Section with Add Payment Modal

---

## Business Logic

- Line Total = quantity × unit price  
- Total = sum of all line totals  
- BalanceDue = total – amountPaid  
- Overpayment not allowed  
- If fully paid → status becomes PAID  

---

## Tech Stack

Frontend:
- React (Vite)
- Axios
- Tailwind CSS

Backend:
- Node.js
- Express
- MongoDB
- Mongoose

---

## Setup Instructions

Clone the repository:

git clone <your-repo-link>
cd invoice-details-page

---

Run Backend:

cd backend
npm install
npm run dev

Create a .env file inside backend:

MONGODB_URL=your_mongodb_connection_string
PORT=5000

Backend runs on:
http://localhost:5000

---

Run Frontend:

cd vite-project
npm install
npm run dev

Frontend runs on:
http://localhost:5173

---

Note:
- Clean modular structure maintained.
- Business rules strictly implemented.
- Overpayment validation included.
