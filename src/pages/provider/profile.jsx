// import { Updateprofile } from "../../lib/api";
// import { useState } from "react";
// import { useAuth } from "../../authcontext/AuthContext";

// export default  function Profilehandle(){
//         const [formdata,setFormdata]=useState(
//             {full_name:"",
//              email:"",
//              phone_number:"",
//             }
//         );
//         const [loading,setLoading]=useState(true);
//             const {accessToken}=useAuth();
//             const formatphone=(phone)=>{
//                let changePhone=phone.replace(/\D/g,"");
//                if (changePhone.startsWith("0")) {
//     changePhone = "81" + changePhone.slice(1);
//   }
//    if (!changePhone.startsWith("81")) {
//     return phone;
//   }
// return "+"+changePhone
//             }
//             const handleChange=(e)=>{
                
//         setFormdata({...formdata,[e.target.name]:e.target.value})
// }
//        const handleSubmit=async (e)=>{
//         e.preventDefault()
//         console.table({
//          full_name:formdata.full_name.trim(),
//          email:formdata.email,
//          phone_number:formatphone(formdata.phone_number),
//         }
//         )
//         const payload={
//          full_name:formdata.full_name.trim(),
//          email:formdata.email,
//          phone_number:formatphone(formdata.phone_number)
//         }
//         console.log("result:",payload)
//         await Updateprofile(payload)
//          try{
//             const result=await Updateprofile(formdata,accessToken);
//             console.log("update profile",result);
//             alert("update successfully",result)
//          }catch(error){
//             console.error(error.message)
//          }finally{
//             setLoading(false);
//          }
//        }
//     return<>
//                 <div>
//                    <form onSubmit={handleSubmit}>
//                             <input type="text" value={formdata.full_name} name="full_name" onChange={handleChange}/>
//                             <input type="email" value={formdata.email} name="email" onChange={handleChange}/>
//                             <input type="phone" value={formdata.phone_number} name="phone_number" onChange={handleChange}/>
//                             <button type="submit" >{loading ? "Updating...":"updated"}</button>
//                    </form>
//                 </div>
//     </>
// }


import { Updateprofile } from "../../lib/api";
import { useState } from "react";
import { useAuth } from "../../authcontext/AuthContext";



export default function Profilehandle() {
    const { accessToken } = useAuth();

    const [formdata, setFormdata] = useState({
        full_name: "",
        email: "",
        phone_number: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const formatphone = (phone) => {
        let number = phone.replace(/\D/g, "");

        if (number.startsWith("0")) {
            number = "81" + number.slice(1);
        }

        if (!number.startsWith("81")) {
            number = "81" + number;
        }

        return "+" + number;
    };

    const handleChange = (e) => {
        setFormdata({
            ...formdata,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!accessToken) {
            setError("Please log in first.");
            return;
        }

        if (
            !formdata.full_name.trim() ||
            !formdata.email.trim() ||
            !formdata.phone_number.trim()
        ) {
            setError("Please complete all profile fields.");
            return;
        }

        const payload = {
            full_name: formdata.full_name.trim(),
            email: formdata.email.trim(),
            phone_number: formatphone(formdata.phone_number),
        };

        try {
            setLoading(true);

            const result = await Updateprofile(
                payload,
                accessToken
            );

            console.log("Updated profile:", result);

            setSuccess("Profile updated successfully!");

        } catch (error) {
            console.error("Profile update error:", error);
            setError(error.message);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2>Homeowner Profile</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="full_name"
                    placeholder="Full name"
                    value={formdata.full_name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formdata.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="tel"
                    name="phone_number"
                    placeholder="Phone number (e.g. 09012345678)"
                    value={formdata.phone_number}
                    onChange={handleChange}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Updating..." : "Update Profile"}
                </button>
            </form>

            {error && (
                <p style={{ color: "red" }}>{error}</p>
            )}

            {success && (
                <p style={{ color: "green" }}>{success}</p>
            )}
        </div>
    );
}
