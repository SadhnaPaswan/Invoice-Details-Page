import express from "express";
import {
   updateInvoice,
   getAllInvoices,
  getInvoiceDetails,
  addPayment,
  archiveInvoice,
  restoreInvoice,
  createInvoice,
  getArchivedList
} from "../controllers/invoiceController.js";

const router = express.Router();

router.get("/", getAllInvoices);
router.get("/archived-list", getArchivedList); 

router.get("/:id", getInvoiceDetails); 
router.put("/:id", updateInvoice);
router.post("/restore", restoreInvoice);
router.post("/archive", archiveInvoice);
router.post("/", createInvoice);
router.post("/:id/payments", addPayment);

export default router;
