import "./SummaryCards.css";
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
export default function SummaryCards({transactions}) {
  
const income = transactions.filter((item)=>{
    return item.type === "income";
});

const totalIncome = income.reduce((sum,item)=>{
    return sum + item.amount;
},0);

const expense = transactions.filter((item)=>{
  return item.type==="expense";
});
const totalExpense = expense.reduce((sum,item)=>{
  return sum+ item.amount;
},0);

const totalBalance = totalIncome - totalExpense;

  return (
    <div className='summary-cards'>
      <div className="summary-card">
        <Wallet className="balance-icon" size={24}/>
        <h3>Total balance</h3>
        <p>₹{totalBalance.toLocaleString("en-IN")}</p>
        <p>Available balance</p>
      </div>
      <div className="summary-card">
        <TrendingUp className="income-icon" size={24}/>
       
        <h3>Total Income</h3>
        <p>₹{totalIncome.toLocaleString("en-IN")}</p>
        <p>This month's income</p>
      </div>
      <div className="summary-card">
        <TrendingDown className="expense-icon" size={24}/>
        <h3>Total Expense</h3>
        <p>₹{totalExpense.toLocaleString("en-IN")}</p>
        <p>This month's expense</p>
      </div>
    </div>
  )
}
