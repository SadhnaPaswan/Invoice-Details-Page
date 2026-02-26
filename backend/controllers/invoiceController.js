







import Invoice from "../models/Invoice.js";
import InvoiceLine from "../models/InvoiceLine.js";
import Payment from "../models/Payment.js";

// 1. CREATE INVOICE (Naya data save karne ke liye)
export const createInvoice = async (req, res) => {
  try {
    const { customerName, street, city, country, items } = req.body;

    if (!customerName) {
      return res.status(400).json({ message: "Customer Name is required" });
    }

    // Pehle total calculate karein taaki dashboard pe 0 na dikhe
    let totalAmount = 0;
    if (items && items.length > 0) {
      items.forEach(item => {
        totalAmount += (item.quantity || 0) * (item.unitPrice || 0);
      });
    }

    const newInvoice = new Invoice({
      invoiceNumber: `INV-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName,
      street,
      city,
      country,
      status: "DRAFT",
      issueDate: new Date(),
      dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
      total: totalAmount,
      balanceDue: totalAmount,
      amountPaid: 0
    });

    const savedInvoice = await newInvoice.save();

    // Line Items save karein
    if (items && items.length > 0) {
      const lineItems = items
        .filter(item => item.description && item.description.trim() !== "")
        .map(item => ({
          invoiceId: savedInvoice._id,
          description: item.description,
          quantity: item.quantity || 1,
          unitPrice: item.unitPrice || 0,
          lineTotal: (item.quantity || 1) * (item.unitPrice || 0)
        }));

      if (lineItems.length > 0) {
        await InvoiceLine.insertMany(lineItems);
      }
    }

    res.status(201).json(savedInvoice);
  } catch (error) {
    console.error("Create Error:", error);
    res.status(500).json({ message: error.message });
  }
};


export const addPayment = async (req, res) => {
  try {
    const { id } = req.params;
    const { amount } = req.body;

    const invoice = await Invoice.findById(id);
    if (!invoice) return res.status(404).json({ message: "Invoice not found" });

    if (amount <= 0 || amount > invoice.balanceDue) {
      return res.status(400).json({ message: "Invalid payment amount" });
    }

    await Payment.create({ invoiceId: id, amount });

    invoice.amountPaid += amount;
    invoice.balanceDue -= amount;

    if (invoice.balanceDue === 0) {
      invoice.status = "PAID";
    } else {
      invoice.status = "UNPAID";
    }

    await invoice.save();

    res.status(201).json({ message: "Payment added successfully", invoice });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 4. GET ALL INVOICES (For Dashboard)
export const getAllInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find({ isArchived: false }).sort({ createdAt: -1 });
    res.status(200).json(invoices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 5. GET INVOICE DETAILS
export const getInvoiceDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const invoice = await Invoice.findById(id);
    if (!invoice) return res.status(404).json({ message: "Invoice not found" });

    const lineItems = await InvoiceLine.find({ invoiceId: id });
    const payments = await Payment.find({ invoiceId: id });

    res.json({ invoice, lineItems, payments });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 6. ARCHIVE & RESTORE
export const archiveInvoice = async (req, res) => {
  try {
    const { invoiceId } = req.body;
    await Invoice.findByIdAndUpdate(invoiceId, { isArchived: true });
    res.status(200).json({ success: true, message: "Archived" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const restoreInvoice = async (req, res) => {
  try {
    const { invoiceId } = req.body;
    await Invoice.findByIdAndUpdate(invoiceId, { isArchived: false });
    res.status(200).json({ success: true, message: "Restored" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const updateInvoice = async (req, res) => {
  try {
    const { id } = req.params;
    const { customerName, street, city, country, status, items } = req.body;

    // 1. Valid ID Check (Internship level detailing)
    // Agar frontend se ':id' ya galat format ki ID aati hai
    if (id === ":id" || id.length < 24) {
      return res.status(400).json({ 
        success: false, 
        message: "Invalid Invoice ID. Please save the invoice first." 
      });
    }

    let calculatedTotal = 0;
    
    // 2. Line items update aur total calculation
    if (items && items.length > 0) {
      await InvoiceLine.deleteMany({ invoiceId: id });
      
      const validItems = items
        .filter(item => item.description && item.description.trim() !== "")
        .map(item => {
          const lineTotal = (Number(item.quantity) || 0) * (Number(item.unitPrice) || 0);
          calculatedTotal += lineTotal;
          return {
            invoiceId: id,
            description: item.description,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            lineTotal: lineTotal
          };
        });

      if (validItems.length > 0) {
        await InvoiceLine.insertMany(validItems);
      }
    }

    // 3. Current Invoice dhundna
    const currentInvoice = await Invoice.findById(id);
    if (!currentInvoice) {
      return res.status(404).json({ 
        success: false, 
        message: "Invoice not found in database." 
      });
    }

    const newBalanceDue = calculatedTotal - (currentInvoice.amountPaid || 0);

    // 4. Update Database
    const updatedInvoice = await Invoice.findByIdAndUpdate(
      id,
      { 
        customerName, 
        street, 
        city, 
        country, 
        status,
        total: calculatedTotal,
        balanceDue: newBalanceDue > 0 ? newBalanceDue : 0
      },
      { new: true, runValidators: true } // runValidators zaroori hai backend validation ke liye
    );

    // 5. Success Response
    res.status(200).json({ 
      success: true, 
      message: "Invoice updated successfully", 
      invoice: updatedInvoice 
    });

  } catch (error) {
    console.error("Update Error:", error);
    
    // Internship Tip: Different types of errors handle karna professional hota hai
    if (error.name === "CastError") {
      return res.status(400).json({ success: false, message: "Resource not found: Invalid ID format" });
    }
    
    res.status(500).json({ 
      success: false, 
      message: "Server Error: " + error.message 
    });
  }
};


// Controller
export const getArchivedList = async (req, res) => {
  try {
    const archives = await Invoice.find({ isArchived: true }); // Sirf true wale
    res.json(archives);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

