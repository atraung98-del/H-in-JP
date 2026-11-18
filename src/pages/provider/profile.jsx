import { Updateprofile } from "../../lib/api";
import { useState } from "react";
import { useAuth } from "../../authcontext/AuthContext";

export default  function Profilehandle(){
        const [formdata,setFormdata]=useState(
            {full_name:"",
             email:"",
             phone_number:"",
            }
        );
        const [loading,setLoading]=useState(true);
            const {accessToken}=useAuth();
            const formatphone=(phone)=>{
               let changePhone=phone.replace(/\D/g,"");
               if (changePhone.startsWith("0")) {
    changePhone = "81" + changePhone.slice(1);
  }
   if (!changePhone.startsWith("81")) {
    return phone;
  }
return "+"+changePhone
            }
            const handleChange=(e)=>{
                
        setFormdata({...formdata,[e.target.name]:e.target.value})
}
       const handleSubmit=async (e)=>{
        e.preventDefault()
        console.table({
         full_name:formdata.full_name.trim(),
         email:formdata.email,
         phone_number:formatphone(formdata.phone_number),
        }
        )
        const payload={
         full_name:formdata.full_name.trim(),
         email:formdata.email,
         phone_number:formatphone(formdata.phone_number)
        }
        console.log("result:",payload)
        await Updateprofile(payload)
         try{
            const result=await Updateprofile(formdata,accessToken);
            console.log("update profile",result);
            alert("update successfully",result)
         }catch(error){
            console.error(error.message)
         }finally{
            setLoading(false);
         }
       }
    return<>
                <div>
                   <form onSubmit={handleSubmit}>
                            <input type="text" value={formdata.full_name} name="full_name" onChange={handleChange}/>
                            <input type="email" value={formdata.email} name="email" onChange={handleChange}/>
                            <input type="phone" value={formdata.phone_number} name="phone_number" onChange={handleChange}/>
                            <button type="submit" >{loading ? "Updating...":"updated"}</button>
                   </form>
                </div>
    </>
}