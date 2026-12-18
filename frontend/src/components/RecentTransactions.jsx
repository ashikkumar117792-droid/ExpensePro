import { useState, useEffect } from "react";
import "./RecentTransactions.css";
import { ReceiptText } from "lucide-react";

export default function RecentTransactions({
  transactions,
  onDeleteTransaction,
  onEditTransaction,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const [dateFilter, setDateFilter] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const Categories = transactions.map((item)=>{
    return item.category;
  });
  const uniqueCategory = new Set(Categories);
  const categories = Array.from(uniqueCategory);

  console.log(transactions.map((item) => item.date));

  // filter/sort transaction
  const filteredTransactions = transactions.filter((item) => {
    const matchSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchType = filterType === "all" || item.type === filterType;
    const matchCategory = filterCategory === "all" || item.category === filterCategory;

    // Date
    const today = new Date();
    const transactionDate = new Date(item.date);

    const currentDay = today.getDay();
    const diff = currentDay === 0 ? 6 : currentDay - 1;

    // Monday 
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - diff);

    // Sunday
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59, 999);

    const matchDate = dateFilter ==="all" || 
    (
      dateFilter === "today" && transactionDate.getDate() === today.getDate() && transactionDate.getMonth() === today.getMonth() && transactionDate.getFullYear() === today.getFullYear()
    ) || 
    ( 
      dateFilter === "week" && transactionDate >= startOfWeek && transactionDate <= endOfWeek
    ) || 
    (
      dateFilter === "month" && transactionDate.getMonth() === today.getMonth() && transactionDate.getFullYear() === today.getFullYear()
    ) || 
    (
      dateFilter === "year" && transactionDate.getFullYear() === today.getFullYear()
    ) || 
    (
      dateFilter === "custom" && startDate != "" && endDate != "" && startDate <= endDate && item.date >= startDate && item.date <= endDate
    );

    return matchSearch && matchType && matchCategory && matchDate;
  });

  // sort transaction by priority
  const sortTransactions = [...filteredTransactions].sort((a,b)=> {
    if(sortOrder === "newest"){
      return new Date(b.date) - new Date(a.date);
    }
    if(sortOrder === "oldest"){
      return new Date(a.date) - new Date(b.date);
    }
    if(sortOrder === "lowToHigh"){
      return a.amount - b.amount;
    }
    if(sortOrder === "highToLow"){
      return b.amount - a.amount;
    }
  });

  // Pagination per page content
  const itemsPerPage = 5;
  const totalPages = Math.ceil(sortTransactions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentTransactions = sortTransactions.slice(startIndex,endIndex);

  useEffect(()=>{
    if(currentPage>totalPages){
      setCurrentPage(totalPages);
    }
  },[currentPage, totalPages]);

  return (
    <div className="recent-transactions table-responsive">
      <h3>Recent Transactions</h3>
      <input
        type="text"
        placeholder="Search transactions..."
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setCurrentPage(1);
        }}
      />
      <select
        value={filterType}
        onChange={(e) => {
          setFilterType(e.target.value);
          setCurrentPage(1);
        }}
      >
        <option value="all">All Transaction</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <select
        value={filterCategory}
        onChange={(e) => {
          setFilterCategory(e.target.value);
          setCurrentPage(1); 
        }}
       
      >
        <option value="all">All Categories</option>
        {categories.map((category) => (
          <option key={category} value={category}>{category}</option>
        ))}
        {/* <option value="all">All Categories</option>
        <option value="Food">Food</option>
        <option value="Transport">Transport</option>
        <option value="Shopping">Shopping</option>
        <option value="Bills">Bills</option>
        <option value="Job">Job</option>
        <option value="Other">Other</option> */}
      </select>
      <select value={sortOrder} 
      onChange={(e)=> {
        setSortOrder(e.target.value);
        setCurrentPage(1);
      }}
      >
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
        <option value="lowToHigh">Amount: Low to High</option>
        <option value="highToLow">Amount: High to Low</option>
      </select>

      <select value={dateFilter} onChange={(e)=> {
        setDateFilter(e.target.value);
        setCurrentPage(1);
      }}>
      <option value="all">All Dates</option>
        <option value="today">Today</option>
        <option value="week">This Week</option>
        <option value="month">This Month</option>
        <option value="year">This Year</option>
      </select>
      <input type="date" value={startDate} onChange={(e)=> {
        setStartDate(e.target.value);
        setDateFilter("custom");
        setCurrentPage(1);
        min={startDate}
      }} />
      <input type="date" value={endDate} onChange={(e)=> {
        setEndDate(e.target.value);
        setDateFilter("custom");
        setCurrentPage(1);
        max={endDate}
      }} />
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Date</th>
            <th>Amount</th>
            <th>Type</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {transactions.length === 0 ? (
            <tr>
              <td colSpan="6">
                <div className="empty-state">
                  <ReceiptText size={30} />
                  <p>No transactions yet</p>
                  <span>Start by adding your first transaction.</span>
                </div>
              </td>
            </tr>
          ) : filteredTransactions.length === 0 ? (
            <tr>
              <td colSpan="6">
                <div className="empty-state">
                  <ReceiptText size={30}/>
                  <p>No matching transactions found.</p>
                  <span>Try changing your search or filters.</span>
                </div>
              </td>
            </tr>
          ) : (
            currentTransactions.map((item) => {
              return (
                <tr key={item._id}>
                  <td>{item.title} </td>
                  <td> {item.category} </td>
                  <td> {item.date} </td>
                  <td> ₹{item.amount.toLocaleString("en-IN")} </td>
                  <td
                    className={
                      item.type === "income" ? "income-type" : "expense-type"
                    }
                  >
                    {" "}
                    {item.type}{" "}
                  </td>
                  <td>
                    <button onClick={() => onEditTransaction(item)}>
                      Edit
                    </button>
                    <button onClick={() => onDeleteTransaction(item._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
     {totalPages > 0 && (
       <div className="pagination">
       <button onClick={()=>setCurrentPage(currentPage-1)} disabled={currentPage ===1}>Previous</button>
       <span>Page {currentPage} of {totalPages} </span>
       <button onClick={()=>setCurrentPage(currentPage+1)} disabled={currentPage === totalPages}>Next</button>
     </div>
     )
     }
    </div>
  );
}
