import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Archive = () => {
  const [archivedInvoices, setArchivedInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchArchived = async () => {
    try {
      setLoading(true);
      
      const res = await axios.get("http://localhost:5000/api/invoices/archived-list");
      setArchivedInvoices(res.data);
    } catch (err) {
      console.error("Error fetching archives", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArchived();
  }, []);

  const handleRestore = async (id) => {
    try {
      const res = await axios.post(`http://localhost:5000/api/invoices/restore`, { invoiceId: id });
      if (res.data.success) {
        alert("Restored!");
        setArchivedInvoices(prev => prev.filter(inv => inv._id !== id));
      }
    } catch (err) {
      alert("Restore failed");
    }
  };

  if (loading) return <div className="p-10 text-center font-bold">Loading...</div>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Archive Bin</h1>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b text-gray-400 uppercase text-xs font-bold">
            <tr>
              <th className="p-4">Customer</th>
              <th className="p-4 text-right">Total</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {archivedInvoices.length > 0 ? (
              archivedInvoices.map((inv) => (
                <tr key={inv._id}>
                  <td className="p-4 font-semibold text-gray-700">{inv.customerName}</td>
                  <td className="p-4 text-right">₹{inv.total}</td>
                  <td className="p-4 text-center">
                    <button 
                      onClick={() => handleRestore(inv._id)}
                      className="text-blue-600 hover:underline font-medium"
                    >
                      Restore ↺
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="p-10 text-center text-gray-400">No items in Archive.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Archive;