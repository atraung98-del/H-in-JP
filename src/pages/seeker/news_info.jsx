import Nav from "./navbar"

import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import "../design.css";
function AppointmentIcon() {
  return (
    <div className="appointment-icon">
      <EventAvailableIcon />
    </div>
  );
}
export default function Noti(){
    return(

        <div>
            <Nav/>
            <p style={{textAlign:"center",paddingTop:"80px",fontSize:"20px"}}>You don't have any <span style={{color:"red"}}>notification!</span></p>
            
            <AppointmentIcon/>
           
        </div>
    )
}