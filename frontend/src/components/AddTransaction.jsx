import "./AddTransaction.css";
import { useState, useEffect } from "react";
export default function AddTransaction({onAddTransaction, editTransaction, onUpdateTransaction}) {
    const [title,setTitle] = useState("");
    const [amount,setAmount] = useState("");
    const [category,setCategory] = useState("");
    const [type,setType] = useState("");
    const [date,setDate] = useState("");

    useEffect(()=>{
        if(editTransaction){
            setTitle(editTransaction.title);
            setAmount(String(editTransaction.amount));
            setCategory(editTransaction.category);
            setType(editTransaction.type);
            if(editTransaction.date.includes("-")){
                setDate(editTransaction.date);
            }else{
                const months = {
                    Jan: "01", Feb: "02", Mar: "03",
                    Apr: "04", May: "05", Jun: "06",
                    Jul: "07", Aug: "08", Sep: "09",
                    Oct: "10", Nov: "11", Dec: "12"
                };
                const parts = editTransaction.date.split(" ");
                const day = parts[0];
                const month = months[parts[1]];
                const year = parts[2];
                
                setDate(`${year}-${month}-${day}`);
            }
        }
    },[editTransaction]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if(title.trim()===""){
            alert("Please enter transaction title");
            return;
        }
        if(amount==="" || Number(amount)<=0){
            alert("Please enter an amount greater than 0");
            return;
        }
        if(category === "select" || category === ""){
            alert("Please select category ");
            return;
        }
        if(type === "select" || type ===""){
            alert("Please select Transaction type");
            return;
        }
        if(date===""){
            alert("Please select Date");
            return;
        }
        const newTransaction = {
            _id: editTransaction ? editTransaction._id : undefined,
            title: title,
            amount: Number(amount),
            category: category,
            type: type,
            date: date
        }
       
        if(editTransaction){
            onUpdateTransaction(newTransaction);
        }else{
            onAddTransaction(newTransaction);
        }

        setTitle("");
        setAmount("");
        setCategory("");
        setType("");
        setDate("");
    };
  return (
    <form className="transContainer" onSubmit={handleSubmit}>
        <h2>{ editTransaction ? "Edit Transaction" : "Add New Transaction"}</h2>
        <div className="form-group">
        <label htmlFor="title">Title</label>
        <input id="title" type="text" placeholder="Enter transaction title" value={title} onChange={(e)=> setTitle(e.target.value)}/>
        </div>

        <div className="form-group">
        <label htmlFor="amount">Amount</label>
        <input id="amount" type="number" placeholder="Enter transaction amount" value={amount} onChange={(e) => setAmount(e.target.value)}/>
        </div>

        <div className="form-group">
        <label htmlFor="category">Category</label>
        <select id="category" value={category} onChange={(e)=>setCategory(e.target.value)}>
            <option value="select">Select</option>
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Shopping">Shopping</option>
            <option value="Bills">Bills</option>
            <option value="Job">Job</option>
            <option value="Other">Other</option>
        </select>
        </div>

        <div className="form-group">
        <label htmlFor="type">Transaction Type</label>
        <select id="type" value={type} onChange={(e)=>setType(e.target.value)}>
            <option value="select">Select</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
        </select>
        </div>

        <div className="form-group">
        <label htmlFor="date">Date</label>
        <input type="date" id="date" value={date} onChange={(e)=>setDate(e.target.value)}/>
        </div>
        <button className="trans-btn" type="submit">{editTransaction ? "Update Transaction" : "Add Transaction"}</button>
    </form>
  )
}
