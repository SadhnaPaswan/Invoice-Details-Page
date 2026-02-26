

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Wallet from "./pages/Wallet";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Help from "./pages/Help";
import InvoiceDetails from "./pages/InvoiceDetails";
import CreateInvoice from "./pages/CreateInvoice";
import Archive from "./pages/Archive";
function App() {
  
  const [invoices, setInvoices] = useState([
    {
      _id: "65db1234567890abcdef1234",
      customer: "Rahul Sharma",
      issueDate: "2026-02-01",
      dueDate: "2026-02-28",
      items: [],
      payments: [],
    },
  ]);

  return (
    <Router>
      <div className="flex">

        {/* LEFT SIDEBAR (Always Same) */}
        <Sidebar />

        {/* RIGHT CONTENT AREA */}
        <div className="ml-64 flex-1 p-8 bg-gray-100 min-h-screen">
          <Routes>

            {/* Dashboard */}
            <Route
              path="/"
              element={<Dashboard invoices={invoices} />}
            />
            

            {/* Create Invoice */}
            <Route
              path="/create"
              element={
                <CreateInvoice
                  invoices={invoices}
                  setInvoices={setInvoices}
                />
              }
            />

            {/* Other Pages */}
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/wallet" element={<Wallet />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/help" element={<Help />} />
             <Route path="/Archive" element={<Archive />} />

            {/* Invoice Details */}
            <Route
              path="/invoices/:id"
              element={
                <InvoiceDetails
                  invoices={invoices}
                  setInvoices={setInvoices}
                />
              }
            />

          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;