
// import ProviderNav from "./Dashboard";
// import { useState, useEffect } from "react";
// import {  GettingProperties} from "../../lib/api";
// import { useAuth } from "../../authcontext/AuthContext";
// import "../design.css";







// export default function AllProperties() {
//     const [property, setProperty] = useState([{name:'hello',age:"40"},{age:'hello',brand:"new"}]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState("");
//     // const {id}=GettingProperty.id
//     const { accessToken } = useAuth();
    
//     useEffect(() => {

//         // Wait until authentication restores the token
//         if (!accessToken) {
            
//             return;
//         }

       

//         async function GetData() {
//             try {
//                 setLoading(true);
//                 setError("");

//                 const res = await GettingProperties(accessToken)
//                 // test the property//
//                 const properties=Array.isArray(res)?res:res?.properties??res.data?.properties??res.data??[];
//                 if(!Array.isArray(properties)){
//                     throw new Error("API does not work")
//                 }
//                 console.log(properties)
               
//                setProperty(
//     Array.isArray(res) ? res : res.properties || []
// );
            

//             } catch (err) {
//                 console.error("Property fetching error:", err.message);

                

//             } finally {
//                 setLoading(false)
//             }
//         }

//         GetData();

        

//     }, [accessToken]);

//     // Authentication is not ready
//     // if(error){
//     //     return <p style={{color:}}>{error}</p>
//     // }
//     if (!accessToken) {
//         return <p>Waiting for authentication...</p>;
//     }

//     if (loading) {
//         return <p>Loading...</p>;
//     }

//     return (
//         <div>
//             <div className="navigate">

//                 <ProviderNav />

//                 <div>
//                     <h1>All Properties</h1>

//                     {error && (
//                         <p style={{ color: "red" }}>
//                             {error}
//                         </p>
//                     )}

                    
// <div>
//    {property.length==0 ? (
//     <p>No properties uploaded yet.</p>
// ) : (
//     property.map((item) => (
//         <div key={item.id} className="property-card" style={{marginLeft:"600px"}}>
//             <h3>{item.title}</h3>
//             <p>{item.description}</p>
//             <p>Type: {item.property_type}</p>
//             <p>Country: {item.country}</p>
//         </div>
//     ))
// )}
// </div>


//                 </div>
//             </div>
//         </div>
//     );
// }

import ProviderNav from "./Dashboard";
import { useState, useEffect } from "react";
import { GettingProperties } from "../../lib/api";
import { useAuth } from "../../authcontext/AuthContext";
import "../design.css";

export default function AllProperties() {

    const [property, setProperty] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const { accessToken } = useAuth();

    useEffect(() => {

        if (!accessToken) {
            return;
        }

        let ignore = false;

        async function GetData() {
            try {
                setLoading(true);
                setError("");

                const res = await GettingProperties(accessToken);

                console.log("API RESPONSE:", res);

                // Extract properties from API response
                const properties =
                    Array.isArray(res) ? res :
                    Array.isArray(res?.properties) ? res.properties :
                    Array.isArray(res?.data?.properties) ? res.data.properties :
                    Array.isArray(res?.data) ? res.data :
                    null;

                if (!properties) {
                    throw new Error(
                        "Invalid API response: properties not found"
                    );
                }

                if (!ignore) {
                    setProperty(properties);
                }

            } catch (err) {

                console.error("Property fetching error:", err);

                if (!ignore) {
                    setError(err.message || "Failed to fetch properties");
                }

            } finally {

                if (!ignore) {
                    setLoading(false);
                }
            }
        }

        GetData();

        return () => {
            ignore = true;
        };

    }, [accessToken]);


    if (!accessToken) {
        return <p>Waiting for authentication...</p>;
    }

    if (loading) {
        return <p>Loading properties...</p>;
    }

    return (
        <div className="navigate">

            <ProviderNav/>

            <div className="properties-container" style={{marginLeft:"150px"}}>

                <h1>All Properties</h1>

                {error && (
                    <p style={{ color: "red" }}>
                        {error}
                    </p>
                )}

                
<div className="property-grid" >

    {property.length === 0 ? (

        <p>No properties uploaded yet.</p>

    ) : (

        property.map((item, index) => (

            <div
                key={item.id || item.property_id || index}
                className="property-card"
            >

                {/* Property Image */}
                <div className="property-image">
                    <img
                        src={item.image_url || "/default-property.jpg"}
                        alt={item.title || "Property"}
                    />
                </div>

                {/* Property Information */}
                <div className="property-content">

                    <h3>{item.title}</h3>

                    <p className="property-description">
                        {item.description}
                    </p>

                    <div className="property-info">

                        <span>
                            <strong>အိမ်ခန်းအမျိုးအစား:</strong>
                            {item.property_type}
                        </span>

                        <span>
                            <strong>Country:</strong>
                            {item.country}
                        </span>

                    </div>

                    <div className="property-actions">

                        <button
                            className="view-btn"
                            onClick={() => {
                                console.log("Property:", item);
                            }}
                        >
                            View Details
                        </button>

                        <button
                            className="edit-btn"
                            onClick={() => {
                                console.log("Edit:", item);
                            }}
                        >
                            Edit
                        </button>

                    </div>

                </div>

            </div>

        ))

    )}

</div>


            </div>

        </div>
    );
}
