import mongoose from "mongoose";

const invoiceSchema = new mongoose.Schema(
  {
    invoiceNumber: { type: String, required: true },
    customerName: { type: String, required: true },
    issueDate: { type: Date, required: true },
    dueDate: { type: Date, required: true },
    status: {
      type: String,
      enum: ["DRAFT", "UNPAID","PAID"],
      default: "DRAFT"
    },

    street: { type: String },
  city: { type: String },
  country: { type: String },
    total: { type: Number, default: 0 },
    amountPaid: { type: Number, default: 0 },
    balanceDue: { type: Number, default: 0 },
    isArchived: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model("Invoice", invoiceSchema);