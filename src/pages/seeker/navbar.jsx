import "../design.css";
import {NavLink} from "react-router-dom";
import { useAuth } from "../../authcontext/AuthContext";
import FeedOutlinedIcon from '@mui/icons-material/FeedOutlined';
import UserProfileMenu from "./user_profile";
import EditCalendarOutlinedIcon from '@mui/icons-material/EditCalendarOutlined';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import Tooltip from '@mui/material/Tooltip';
export default function Nav(){
 
    const {user}=useAuth();
    
    console.log("current user",user)
  
    
    
    return(
        <>
        <div className="navbar2">
            
            <div className="navbar1">
                <div className="navbar">
                  <nav>
                        <NavLink className={({isActive})=>isActive?"nav-link":"active-link"} to="/Home"> <span style={{ color: "#e53935",fontWeight:"bold" }}>HO</span>
                <span style={{ color: "#1565c0",fontWeight:"bold" }}>MORA</span></NavLink>
                        <NavLink className={({isActive})=>isActive?"nav-link":"active-link" }  to="/Home">Home</NavLink>{""}
                        <NavLink className={({isActive})=>isActive?"nav-link":"active-link"} to="/Searchfilter">Search filter</NavLink>
                        <NavLink className={({isActive})=>isActive?"nav-link":"active-link"} to="/Saved">Saved</NavLink>
                  </nav>
                </div>
                <div className="favmes">
                      <NavLink className={({isActive})=>isActive?"nav-link":"active-link"} to="/news_letter"><Tooltip describeChild title="NewsLetter" arrow><FeedOutlinedIcon/></Tooltip></NavLink>
                    <NavLink className={({isActive})=>isActive?"nav-link":"active-link"} to="/message_news"><Tooltip describeChild title="Messages" arrow><EditCalendarOutlinedIcon/></Tooltip></NavLink>
                    <NavLink className={({isActive})=>isActive?"nav-link":"active-link"} to="/news_info"><Tooltip describeChild title="Notification" arrow><NotificationsNoneIcon/></Tooltip></NavLink>
                    <NavLink className={({isActive})=>isActive?"nav-link":"active-link"} to="/" id="be_provider">Be a provider</NavLink>
                    
                    <div style={{marginTop:"15px"}}>
                        <UserProfileMenu/>
                       
                        {/* <UserProfileMenu/> */}
                      

    {/* <span>
        {user?.profile?.full_name || user?.email || "Guest"}
    </span>

    <ChevronDown size={16} /> */}
                        {/* {user && (<span style={{color:"white"}}>
                            {use?.profile?.full_name }
                        </span>)} */}
                    </div>
                    
                    
                    
                </div>
            </div>
            
         </div>
         </>
    )
}
