import mongoose from "mongoose";

const invoiceLineSchema = new mongoose.Schema(
  {
    invoiceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Invoice",
      required: true
    },
    description: { type: String, required: true },
    quantity: { type: Number, required: true },
    unitPrice: { type: Number, required: true },
    lineTotal: { type: Number }
  },
  { timestamps: true }
);

invoiceLineSchema.pre("save", function (next) {
  this.lineTotal = this.quantity * this.unitPrice;
  next();
});

export default mongoose.model("InvoiceLine", invoiceLineSchema);