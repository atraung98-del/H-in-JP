
import ProviderNav from "./Dashboard";
import "../design.css"
import Profilehandle from "./profile";
export default function Settings(){
    return(

        <div>
            <div className="navigate">
                            <ProviderNav/>
                        <h1>Settings</h1>
                        <Profilehandle/>
                        </div>
        </div>
    )
}