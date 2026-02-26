import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateInvoice({ invoices, setInvoices }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    customer: "",
    status: "Pending",
    issueDate: "",
    dueDate: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newInvoice = {
      id: `INV-${Date.now()}`,
      ...formData,
    };

    setInvoices([...invoices, newInvoice]);

    navigate("/");
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-6">Create Invoice</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="customer"
          placeholder="Customer Name"
          onChange={handleChange}
          required
          className="w-full border p-2 rounded"
        />

        <select
          name="status"
          onChange={handleChange}
          className="w-full border p-2 rounded"
        >
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
          <option value="Overdue">Overdue</option>
        </select>

        <input
          type="date"
          name="issueDate"
          onChange={handleChange}
          required
          className="w-full border p-2 rounded"
        />

        <input
          type="date"
          name="dueDate"
          onChange={handleChange}
          required
          className="w-full border p-2 rounded"
        />

        <button className="bg-purple-600 text-white px-4 py-2 rounded">
          Add Invoice
        </button>
      </form>
    </div>
  );
}

export default CreateInvoice;