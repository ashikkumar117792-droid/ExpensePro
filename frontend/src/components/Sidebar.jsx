import "./Sidebar.css";
import {House, ArrowLeftRight, LayoutGrid, Target, ChartNoAxesColumn, UserRound, LogOut } from "lucide-react";
function Sidebar() {
    return ( 
        <div className="sidebar">
            <h2>ExpensePro</h2>
            <nav>
                <ul>
                    <li><House size={20}/>Dashboard</li>
                    <li><ArrowLeftRight size={20}/>Transactions</li>
                    <li><LayoutGrid size={20}/>categories</li>
                    <li><Target size={20}/>Budgets</li>
                    <li><ChartNoAxesColumn size={20}/>Analytics</li>
                    <li><UserRound size={20}/>Profile</li>
                    <li><LogOut size={20}/>Logout</li>
                </ul>
            </nav>
        </div>
     );
}

export default Sidebar;