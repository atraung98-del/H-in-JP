const API_Base="http://8080/api"
export async function Updateprofile(payload,accessToken){
   
    const profile= await fetch(`http://localhost:8080/api/me/profile`,{
     method:"PUT",headers:{"Content-type":"application/json","Authorization":`Bearer ${accessToken}`},body:JSON.stringify(payload),
      
    })
    return profile.json()
}
export async function GetProperty(id){
    const properties=await fetch(`${API_Base}/me/properties`,{
        method:"GET",
        body:"property",id,
    })
    return properties.data
}
export async function createProperty(propertydata,accessToken){

    
    const Pro_perty=await fetch(`http://localhost:8080/api/properties`,{
        method:"POST",
        headers:{
            "Authorization":`Bearer ${accessToken}`,
            "Content-type":"application/json"},
        
        body:JSON.stringify(propertydata)
    });
    const data=await Pro_perty.json();

    console.log("Http status",Pro_perty.status);
    console.log("Backend erroer:",data);

    if (!Pro_perty.ok) {
    throw new Error(
        data?.error?.message ||
        data?.message ||
        JSON.stringify(data)
    );
}
    return data
}
export async function UpdateProperty(id){
    const Update_Property=await fetch(`${API_Base}/properties/${id}`,{
        method:"PUT",
        body:"property",id
    })
    return Update_Property.data
}
export async function Delete_Property(id){
    const Deleteproperty=await fetch(`${API_Base}/properties/${id}`,{
        method:"DELETE"
    })
    return Deleteproperty.data
}