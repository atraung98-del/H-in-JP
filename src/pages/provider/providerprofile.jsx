import "../design.css"
import ProviderNav from "./Dashboard"
import UserProfileMenu from "../seeker/user_profile"
export default function Provider(){
    return(

        <div>
            
            <div className="Provider">

                   
                    <ProviderNav/>
                     <div className="Home_Owner">
                        <h3>Provider Dashboard
                        
                     </h3>
                     <div style={{paddingTop:"10px"}}>
                         <UserProfileMenu/>
                     </div>
                    
                     </div>
                     
                     
            </div>
            
            
        </div>
    )
}