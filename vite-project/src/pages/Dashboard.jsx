

























import { useNavigate } from "react-router-dom";
import { useMemo, useState, useEffect } from "react";
import axios from "axios";

function Dashboard() {
  const navigate = useNavigate();
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- PAGINATION STATES ---
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // 1. Archive Logic
  const handleArchive = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm("Kya aap ise archive karna chahte hain? Ye dashboard se hat jayega.")) return;

    try {
      const res = await axios.post(`http://localhost:5000/api/invoices/archive`, { invoiceId: id });
      if (res.data.success) {
        alert("Invoice Archived!");
        setInvoices(prevInvoices => prevInvoices.filter(inv => inv._id !== id));
      }
    } catch (err) {
      alert("Archive error: " + (err.response?.data?.message || err.message));
    }
  };

  // 2. Fetch Data
  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:5000/api/invoices");
        setInvoices(res.data);
      } catch (err) {
        console.error("Error fetching invoices", err);
      } finally {
        setLoading(false);
      }
    };
    fetchInvoices();
  }, []);

  // 3. Calculation Logic
  const calculate = (inv) => {
    const total = inv.total || 0;
    const balance = inv.balanceDue || 0;
    let displayStatus = inv.status || "DRAFT";

    if (total > 0) {
      if (balance === 0) displayStatus = "PAID";
      else if (balance < total && balance > 0) displayStatus = "PARTIAL";
      else if (balance === total) displayStatus = "UNPAID";
    }

    return { total, balance, status: displayStatus };
  };

  // 4. Summary Cards Logic
  const summary = useMemo(() => {
    let totalAmount = 0, totalPaid = 0, totalBalanceDue = 0, overdueCount = 0;

    invoices.forEach((inv) => {
      const { total, balance, status } = calculate(inv);
      totalAmount += total;
      totalPaid += (inv.amountPaid || 0);
      totalBalanceDue += balance;
      if (status !== "PAID" && inv.dueDate && new Date(inv.dueDate) < new Date()) overdueCount++;
    });

    return { totalAmount, totalPaid, totalBalanceDue, overdueCount };
  }, [invoices]);

  // --- PAGINATION LOGIC ---
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentInvoices = invoices.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(invoices.length / itemsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  if (loading) return <div className="p-10 text-center font-bold text-gray-600">Loading Dashboard...</div>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Payment Overview</h1>
          <p className="text-gray-500">Real-time financial status from Database</p>
        </div>
        <button 
          onClick={() => navigate("/invoices/new")}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all font-semibold"
        >
          + Create New Invoice
        </button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card title="Total Sales" value={`₹${summary.totalAmount}`} color="text-blue-600" />
        <Card title="Total Received" value={`₹${summary.totalPaid}`} color="text-green-600" />
        <Card title="Balance Pending" value={`₹${summary.totalBalanceDue}`} color="text-red-600" />
        <Card title="Overdue Invoices" value={summary.overdueCount} color="text-orange-600" />
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b bg-white">
          <h2 className="text-xl font-semibold text-gray-700">Recent Invoices</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b text-gray-400 uppercase text-xs font-bold">
              <tr>
                <th className="p-4">Invoice ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4 text-right">Total</th>
                <th className="p-4 text-right">Balance Due</th>
                <th className="p-4 text-center">Status</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {currentInvoices.length > 0 ? (
                currentInvoices.map((inv) => {
                  const { total, balance, status } = calculate(inv);
                  return (
                    <tr
                      key={inv._id}
                      onClick={() => navigate(`/invoices/${inv._id}`)}
                      className="cursor-pointer hover:bg-blue-50/50 transition-colors group"
                    >
                      <td className="p-4 font-medium text-blue-600">
                        #{inv.invoiceNumber || (inv._id && inv._id.slice(-6)) || "N/A"}
                      </td>
                      <td className="p-4 font-semibold text-gray-700">{inv.customerName || "Unknown"}</td>
                      <td className="p-4 text-right">₹{total}</td>
                      <td className={`p-4 text-right font-bold ${balance > 0 ? 'text-red-500' : 'text-gray-400'}`}>
                        ₹{balance}
                      </td>
                      <td className="p-4 text-center">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          status === 'PAID' ? 'bg-green-100 text-green-700' : 
                          status === 'PARTIAL' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {status}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <button 
                          onClick={(e) => handleArchive(e, inv._id)}
                          className="text-gray-400 hover:text-orange-600 p-2 rounded-lg hover:bg-orange-50 transition-all"
                          title="Archive Invoice"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan="6" className="p-10 text-center text-gray-400">No active invoices found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* --- PAGINATION UI --- */}
        <div className="flex justify-between items-center p-4 bg-gray-50 border-t">
          <p className="text-sm text-gray-500 font-medium">
            Showing {invoices.length > 0 ? indexOfFirstItem + 1 : 0} to {Math.min(indexOfLastItem, invoices.length)} of {invoices.length} entries
          </p>
          
          <div className="flex gap-2">
            <button
              onClick={() => paginate(currentPage - 1)}
              disabled={currentPage === 1}
              className={`px-3 py-1.5 rounded-lg border text-sm transition-all ${
                currentPage === 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'hover:bg-blue-50 hover:border-blue-200 text-gray-700'
              }`}
            >
              Previous
            </button>
            
            <div className="flex gap-1">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i + 1}
                  onClick={() => paginate(i + 1)}
                  className={`w-9 h-9 rounded-lg border text-sm font-bold transition-all ${
                    currentPage === i + 1 
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm' 
                      : 'hover:bg-gray-100 text-gray-600 border-gray-200'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <button
              onClick={() => paginate(currentPage + 1)}
              disabled={currentPage === totalPages || totalPages === 0}
              className={`px-3 py-1.5 rounded-lg border text-sm transition-all ${
                currentPage === totalPages || totalPages === 0 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'hover:bg-blue-50 hover:border-blue-200 text-gray-700'
              }`}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const Card = ({ title, value, color }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
    <p className="text-gray-500 text-sm font-medium">{title}</p>
    <h2 className={`text-2xl font-bold mt-2 ${color}`}>{value}</h2>
  </div>
);

export default Dashboard;