
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import InvoiceForm from "../components/InvoiceForm";
import InvoicePreview from "../components/InvoicePreview";

const InvoiceDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // --- States ---
  const [invoiceNumber, setInvoiceNumber] = useState("INV-001");
  const [customerName, setCustomerName] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [status, setStatus] = useState("DRAFT");
  const [items, setItems] = useState([{ description: "", quantity: 1, unitPrice: 0 }]);
  const [amountPaid, setAmountPaid] = useState(0);

  // --- Derived State (Calculations) ---
  const total = items.reduce((acc, item) => 
    acc + (Number(item.quantity) * Number(item.unitPrice)), 0
  );
  const balanceDue = total - amountPaid;

  // --- 1. Fetch Data from Backend ---
  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/invoices/${id}`);
        const { invoice, lineItems } = res.data;

        if (invoice) {
          setInvoiceNumber(invoice.invoiceNumber || "");
          setCustomerName(invoice.customerName || "");
          setStatus(invoice.status || "DRAFT");
          setAmountPaid(invoice.amountPaid || 0);
          setStreet(invoice.street || "");
          setCity(invoice.city || "");
          setCountry(invoice.country || "");
        }
        if (lineItems) setItems(lineItems);
      } catch (err) {
        console.error("Fetch error:", err.message);
      }
    };

    if (id && id !== ":id" && id !== "new") {
      fetchDetails();
    }
  }, [id]);

  // --- Handlers ---
  const handleChange = (field, value) => {
    if (field === "customerName") setCustomerName(value);
    else if (field === "street") setStreet(value);
    else if (field === "city") setCity(value);
    else if (field === "country") setCountry(value);
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = field === "description" ? value : Number(value);
    setItems(newItems);
  };

  const handleAddItem = () => setItems([...items, { description: "", quantity: 1, unitPrice: 0 }]);
  const handleRemoveItem = (index) => setItems(items.filter((_, i) => i !== index));
  const handleStatusChange = (value) => setStatus(value);

  const handleSave = async () => {
    const updatedData = { customerName, street, city, country, items, status };
    try {
      let res;
      if (!id || id === ":id" || id === "new") {
        res = await axios.post(`http://localhost:5000/api/invoices`, updatedData);
      } else {
        res = await axios.put(`http://localhost:5000/api/invoices/${id}`, updatedData);
      }

      if (res.status === 200 || res.status === 201) {
        alert("Invoice Saved Successfully!");
        const savedId = res.data.invoice?._id || res.data._id;
        if (savedId && (id === ":id" || id === "new")) {
          navigate(`/invoices/${savedId}`);
        }
      }
    } catch (error) {
      alert("Save Failed: " + (error.response?.data?.message || error.message));
    }
  };

  const handlePayment = async () => {
    if (!id || id === ":id") {
      alert("Please save the invoice first!");
      return;
    }

    const amount = prompt(`Enter payment amount (Balance: ₹${balanceDue}):`);
    if (!amount || Number(amount) <= 0) return;

    try {
      const res = await axios.post(`http://localhost:5000/api/invoices/${id}/payments`, {
        amount: Number(amount)
      });
      
      alert("Payment Successful!");
      // Update UI with new data from backend
      setAmountPaid(res.data.invoice.amountPaid);
      setStatus(res.data.invoice.status);
    } catch (err) {
      alert(err.response?.data?.message || "Payment failed");
    }
  };

 const handleClose = () => navigate("/")
  return (
    <div className="flex flex-row gap-6 p-6 bg-gray-50 min-h-screen">
      <InvoiceForm
        id={id}
        invoiceNumber={invoiceNumber}
        customerName={customerName}
        street={street}
        city={city}
        country={country}
        items={items}
        status={status}
        handleChange={handleChange}
        handleItemChange={handleItemChange}
        handleAddItem={handleAddItem}
        handleRemoveItem={handleRemoveItem}
        handleStatusChange={handleStatusChange}
        handleSave={handleSave}
        handlePayment={handlePayment}
        handleClose={handleClose}
      />

      <InvoicePreview
        invoiceNumber={invoiceNumber}
        customerName={customerName}
        street={street}
        city={city}
        country={country}
        items={items}
        total={total}
        amountPaid={amountPaid}
        balanceDue={balanceDue}
        status={status}
      />
    </div>
  );
};

export default InvoiceDetails;