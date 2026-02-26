import axios from "axios";

const API_URL = "http://localhost:5000/api/invoices"; 
export const fetchInvoices = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data; // Server se array milega
  } catch (error) {
    console.error("Error fetching invoices:", error);
    return [];
  }
};


export const saveInvoice = async (invoiceData) => {
  try {
    const response = await axios.post(API_URL, invoiceData);
    return response.data;
  } catch (error) {
    console.error("Error saving invoice:", error);
    throw error;
  }
};


export const fetchInvoiceById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error("Fetch Error:", error.response?.data || error.message);
    throw error;
  }
};