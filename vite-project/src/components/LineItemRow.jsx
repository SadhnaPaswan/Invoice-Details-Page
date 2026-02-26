

const LineItemRow = ({ item, index, handleChange, handleRemove }) => {
  return (
    <div className="flex items-center gap-2 animate-fadeIn">
      <div className="w-1/2">
        <input
          placeholder="e.g. Graphic Design"
          className="w-full p-2 border border-gray-200 rounded-lg outline-none focus:border-blue-400"
          value={item.description}
          onChange={(e) => handleChange(index, "description", e.target.value)}
        />
        {item.description === "" && (
          <span className="text-[10px] text-red-500 ml-1">Required</span>
        )}
      </div>
      <div className="w-16">
        <input
          type="number"
          className="w-full p-2 border border-gray-200 rounded-lg text-center outline-none"
          value={item.quantity}
          onChange={(e) => handleChange(index, "quantity", e.target.value)}
        />
      </div>
      <div className="w-24">
        <input
          type="number"
          placeholder="0.00"
          className="w-full p-2 border border-gray-200 rounded-lg text-center outline-none"
          value={item.unitPrice}
          onChange={(e) => handleChange(index, "unitPrice", e.target.value)}
        />
      </div>
      <div className="w-20 text-right font-bold text-gray-700">
        ₹{(item.quantity * item.unitPrice).toLocaleString()}
      </div>
      <button 
        onClick={() => handleRemove(index)}
        className="w-10 flex justify-center text-gray-300 hover:text-red-500 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
};

export default LineItemRow;