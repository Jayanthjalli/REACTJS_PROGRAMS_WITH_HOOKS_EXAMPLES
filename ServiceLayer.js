
import axios from "axios";
const Ap="http://localhost:9999/expense"
export const getI=()=>axios.get(Ap+"/hello");
export const insertEx=(stat)=>axios.post(Ap+"/create",stat);
export const getDetails=()=>axios.get(Ap+"/getExpenses");
export const getDelete=(id)=>axios.delete(`${Ap}/del/${id}`);
export const getEdit = (id) => axios.get(`${Ap}/getExpense/${id}`);
export const updateExpense = (id, data) => axios.put(`${Ap}/update/${id}`, data);