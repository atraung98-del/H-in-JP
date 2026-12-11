

const API_Base="http://8080/api"
export async function Updateprofile(accessToken,payload){
   
    const profile= await fetch(`http://localhost:8080/api/me/profile`,{
     method:"PUT",
     headers:{"Content-type":"application/json","Authorization":`Bearer ${accessToken}`},
     body:JSON.stringify(payload),
      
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
// Public room creating//

export async function GettingProperties(accessToken) {
    if (!accessToken) {
        throw new Error("Missing access token");
    }

    // if (!id) {
    //     throw new Error("Missing property ID");
    // }

    try {
        const response = await fetch(
            `http://localhost:8080/api/me/properties`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "Content-Type": "application/json",
                },
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data?.error?.message ||
                data?.message ||
                `Failed to get property: ${response.status}`
            );
        }

        return data;

    } catch (error) {
        console.error("Getting property error:", error);
        throw error;
    }
}

    
export async function createRoom(propertyId, roomData, accessToken) {
    try {
        console.log("Property ID:", propertyId);
        console.log("Token exists:", Boolean(accessToken));

        const response = await fetch(
            `http://localhost:8080/api/properties/${propertyId}/rooms`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${accessToken}`,
                },
                body: JSON.stringify(roomData),
            }
        );

        const result = await response.json();

        console.log("HTTP Status:", response.status);
        console.log("Response:", result);

        if (!response.ok) {
            throw new Error(
                result.message || `HTTP Error: ${response.status}`
            );
        }

        return result;

    } catch (error) {
        console.error("Create Room Failed:", error);
        throw error;
    }
}
// Get room data//

export async function Getroom_Data(accessToken,id){
    if(!accessToken){
        throw new Error("missing token");
    }
    const Get_Room=await fetch(`http://localhost:8080/api/properties/${id}`,{
        method:"GET",
        headers:{
            "Content-type":"application/json",
            Authorization:`Bearer ${accessToken}`
        },
        
     
    });
    const raw =await Get_Room.text();
    let Roomdata;
    try{
        Roomdata=raw? JSON.parse(raw):{};
    }catch{
        Roomdata={message:raw};
    }
    // const Roomdata=await Get_Room.json();

    if (!Get_Room.ok) {
        console.error("HTTP status:", Get_Room.status);
        console.error("Backend error:", Roomdata);
        throw new Error(
            Roomdata?.error?.message || "Failed to fetch properties"
        );
    }

    return Roomdata;
}

// Get room data//
// Public room creating//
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