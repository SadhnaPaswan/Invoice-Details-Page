
import React from "react";
import LineItemRow from "./LineItemRow";

const InvoiceForm = ({
  id,
  invoiceNumber,
  customerName,
  street,
  city,
  country,
  items,
  status,
  handleChange,
  handleItemChange,
  handleAddItem,
  handleRemoveItem,
  handleStatusChange,
  handleSave,
  handlePayment,
}) => {
  // Check if invoice is already saved in DB
  const isSaved = id && id !== ":id" && id !== "new";

  return (
    <div className="w-1/2 bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative">
      <button
        onClick={() => (window.location.href = "/")}
        className="absolute top-4 right-4 text-gray-400 hover:text-black font-bold text-2xl transition-colors"
      >
        ×
      </button>

      <h2 className="font-bold text-2xl mb-6 text-gray-800">Invoice #{invoiceNumber}</h2>

      {/* Customer Details */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="col-span-2">
          <label className="block text-sm font-semibold text-gray-600 mb-1">Customer Name</label>
          <input
            type="text"
            className="border border-gray-200 p-2 rounded-lg w-full outline-none focus:ring-2 focus:ring-blue-100"
            value={customerName}
            onChange={(e) => handleChange("customerName", e.target.value)}
          />
        </div>
        <div className="col-span-2">
          <label className="block text-sm font-semibold text-gray-600 mb-1">Street</label>
          <input
            type="text"
            className="border border-gray-200 p-2 rounded-lg w-full outline-none"
            value={street}
            onChange={(e) => handleChange("street", e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-1">City</label>
          <input
            type="text"
            className="border border-gray-200 p-2 rounded-lg w-full outline-none"
            value={city}
            onChange={(e) => handleChange("city", e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-1">Country</label>
          <input
            type="text"
            className="border border-gray-200 p-2 rounded-lg w-full outline-none"
            value={country}
            onChange={(e) => handleChange("country", e.target.value)}
          />
        </div>
      </div>

      <div className="mb-8">
        <label className="block text-sm font-semibold text-gray-600 mb-1">Status</label>
        <select
          className="border border-gray-200 p-2 rounded-lg w-full outline-none bg-gray-50"
          value={status}
          onChange={(e) => handleStatusChange(e.target.value)}
        >
          <option value="DRAFT">Draft</option>
          <option value="PAID">Paid</option>
          <option value="UNPAID">Unpaid</option>
        </select>
      </div>

      {/* Product List */}
      <div>
        <h3 className="font-bold text-lg mb-4 text-gray-800">Product List</h3>
        <div className="space-y-3">
          {items.map((item, idx) => (
            <LineItemRow
              key={idx}
              item={item}
              index={idx}
              handleChange={handleItemChange}
              handleRemove={handleRemoveItem}
            />
          ))}
        </div>

        <button
          onClick={handleAddItem}
          className="w-full mt-6 p-3 bg-gray-50 hover:bg-blue-50 text-gray-500 font-bold rounded-xl border-2 border-dashed border-gray-200 transition-all"
        >
          + Add New Product
        </button>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 mt-10 border-t pt-6">
        <button 
          onClick={handleSave} 
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold transition-colors shadow-md"
        >
          Save Invoice
        </button>

        <button 
          onClick={handlePayment}
          disabled={!isSaved}
          title={!isSaved ? "Please save invoice first to enable payment" : ""}
          className={`px-8 py-3 rounded-xl font-bold transition-colors shadow-md ${
            !isSaved 
              ? "bg-gray-300 cursor-not-allowed text-gray-500" 
              : "bg-green-600 hover:bg-green-700 text-white"
          }`}
        >
          Add Payment
        </button>
      </div>
    </div>
  );
};

export default InvoiceForm;