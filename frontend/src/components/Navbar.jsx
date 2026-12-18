import "./Navbar.css";
import { Bell, UserRound } from "lucide-react";
export default function Navbar() {
  return (
    <div className='navbar'>
      <h1>Dashboard</h1>
      <div className="search-box">
        <input type="text" placeholder="Search transactions...."/>
      </div>
      <div className="navbar-right">
        <Bell size={20}/>

        <div className="profile">
            <UserRound size={20}/>
            <span>Admin</span>
        </div>
      </div>
    </div>
  )
}
