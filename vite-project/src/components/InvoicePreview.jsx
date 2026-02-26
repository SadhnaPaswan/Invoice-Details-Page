

const InvoicePreview = ({
  invoiceNumber,
  customerName,
  street,
  city,
  country,
  items,
  total,
  amountPaid,
  balanceDue,
  status,
  handleClose,
}) => {
  const statusColors = {
    Paid: "bg-green-100 text-green-700 border-green-200",
    Draft: "bg-gray-100 text-gray-700 border-gray-200",
    Unpaid: "bg-red-100 text-red-700 border-red-200",
  };

  return (
    <div className="w-1/2 bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden">
      <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-10 ${status === 'Paid' ? 'bg-green-500' : 'bg-blue-500'}`}></div>
      
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="font-black text-3xl text-gray-800 tracking-tight">PREVIEW</h2>
          <p className="text-gray-400 font-medium">#{invoiceNumber}</p>
        </div>
        <span className={`px-4 py-1.5 rounded-full text-xs font-bold border ${statusColors[status] || statusColors.Draft}`}>
          {status.toUpperCase()}
        </span>
      </div>

      <div className="mb-8">
        <h3 className="text-xs uppercase font-bold text-gray-400 mb-2 tracking-widest">Bill To</h3>
        <div className="text-gray-700 font-bold text-lg">{customerName || "Customer Name"}</div>
        <div className="text-gray-500">{street || "Street Address"}</div>
        <div className="text-gray-500">{city} {country}</div>
      </div>

      <table className="w-full mb-8">
        <thead>
          <tr className="text-left border-b-2 border-gray-50">
            <th className="py-3 text-xs uppercase font-bold text-gray-400">Description</th>
            <th className="py-3 text-center text-xs uppercase font-bold text-gray-400 w-16">Qty</th>
            <th className="py-3 text-right text-xs uppercase font-bold text-gray-400 w-24">Price</th>
            <th className="py-3 text-right text-xs uppercase font-bold text-gray-400 w-24">Total</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, idx) => (
            <tr key={idx} className="border-b border-gray-50 last:border-0">
              <td className="py-4 text-gray-700 font-medium">{item.description || "Untitled Item"}</td>
              <td className="py-4 text-center text-gray-600">{item.quantity}</td>
              <td className="py-4 text-right text-gray-600">₹{item.unitPrice.toLocaleString()}</td>
              <td className="py-4 text-right text-gray-800 font-bold">₹{(item.quantity * item.unitPrice).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="bg-gray-50 p-6 rounded-2xl space-y-3">
        <div className="flex justify-between text-gray-500">
          <span>Subtotal</span>
          <span className="font-semibold">₹{total.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-green-600">
          <span>Amount Paid</span>
          <span className="font-semibold">- ₹{amountPaid.toLocaleString()}</span>
        </div>
        <div className="flex justify-between border-t border-gray-200 pt-3 text-xl">
          <span className="font-bold text-gray-800">Balance Due</span>
          <span className="font-black text-blue-600">₹{balanceDue.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

export default InvoicePreview;