import Sidebar from "./components/Sidebar.jsx";
import Navbar from "./components/Navbar.jsx";
import SummaryCards from "./components/SummaryCards.jsx";
import RecentTransactions from "./components/RecentTransactions.jsx";
import AddTransaction from "./components/AddTransaction.jsx";
import { useState, useEffect } from "react";
const API_URL = import.meta.env.VITE_API_URL;
// import axios from "axios";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [editTransaction, setEditTransaction] = useState(null);
  const [loading,setLoading] = useState(true);

  useEffect(() => {
    const fetchTransaction = async () => {
      try{
        const response = await fetch(`${API_URL}/transactions`);
        if(!response.ok){
          throw new Error("Failed to fetch transactions");
        }
        const data = await response.json();
        setTransactions(data);
      }catch(error){
        console.log(error);
      }finally{
        setLoading(false);
      }
    };
    fetchTransaction();
  }, []);

  // add new transaction
  const handleAddTransaction = async (newTransaction) => {
    try {
      const response = await fetch(`${API_URL}/transactions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newTransaction),
      });
      if(!response.ok){
        throw new Error("Failed to add transactions");
      }
      const savedTransaction = await response.json();
        setTransactions([...transactions, savedTransaction]);
    } catch (error) {
      console.log(error);
    }
  };
  // delete transaction
  const handleDeleteTransaction = async (id) => {
    try{
      const response = await fetch(`${API_URL}/transactions/${id}`, {
        method: "DELETE",
      });
      if(!response.ok){
        throw new Error("Faild to delete transactions");
      }
      setTransactions(transactions.filter((item) => item._id !== id));
    }catch(error){
      console.log(error);
    }
  };

  // edit transaction
  const handleEditTransaction = async (transaction) => {
    setEditTransaction(transaction);
  };

  // update transaction
  const handleUpdateTransaction = async (updatedTransaction) => {
    try{
      const response = await fetch(
        `${API_URL}/transactions/${updatedTransaction._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedTransaction),
        }
      );
      if(!response.ok){
        throw new Error("Faild to update transactions");
      }
      const savedTransaction = await response.json();
        setTransactions(
          transactions.map((item) => {
            if (item._id === updatedTransaction._id) {
              return savedTransaction.data;
            } else {
              return item;
            }
          })
        );
        setEditTransaction(null);
        console.log("PUT API successful");
    }catch(error){
      console.log(error);
    }
  };
  return (
    <>
      <div className="app-layout">
        <Sidebar />
        <div className="main-content">
          <Navbar />
          <AddTransaction
            onAddTransaction={handleAddTransaction}
            editTransaction={editTransaction}
            onUpdateTransaction={handleUpdateTransaction}
          />
          <SummaryCards transactions={transactions} />
          {loading ? (
            <p>Loading transactions...</p>
          ): (
            <RecentTransactions
            onDeleteTransaction={handleDeleteTransaction}
            transactions={transactions}
            onEditTransaction={handleEditTransaction}
            />
          )}
        </div>
      </div>
    </>
  );
}

export default App;
