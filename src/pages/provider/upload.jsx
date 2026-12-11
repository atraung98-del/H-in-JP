import { useState } from "react";
import ProviderNav from "./Dashboard";
import { createProperty, createRoom } from "../../lib/api";
import { useAuth } from "../../authcontext/AuthContext";
import {v4 as uuidv4} from "uuid"
import { useParams } from "react-router";


export default function Uploads(){
  const [formData,setFormdata]=useState({
            property_id:uuidv4(),
            country:"",
            city:"",
            title: "",
            property_type: "",
            rent: "",
            deposit: "",
            price_amount:"",
            avaliable_from_date: "",
            avaliable_until_date:"",
            floor: "",
            layout: "",
            bedcount: "",
            guest:"",
            gender:"",
            description: "",
  });


  const [loading,setLoading]=useState(false)

  const [error,setError]=useState('')

  const [success,setSuccess]=useState('')


  const [properties,setProperties]=useState([])
  const {accessToken}=useAuth();
  const {propertyId}=useParams();
  
  const handleChange=(e)=>{
    const { name, value } = e.target;

    setFormdata((prevData) => ({
        ...prevData,
        [name]: value
    }));
  }
  
const handleSubmit = async (e) => {
    e.preventDefault();
  
    setLoading(true);
    setError("");
    setSuccess("");
    
    // test console.table file and then must be delete exctly//
    console.table({
            property_id:uuidv4(),
            country:(formData.country),
            township:(formData.township.trim()),
            address_line:(formData.address_line.trim()),
            city:(formData.city)||String,
            title: (formData.title)||String,
            property_type:(formData.property_type)||String,
            rent: Number(formData.rent),
            deposit: Number(formData.deposit)|| undefined,
            floor: Number(formData.floor),
            bedcount: Number(formData.bedcount),
            price_amount:Number(formData.price_amount),
            avaliable_from_date: new Date(formData.avaliable_from_date).toISOString(),
            avaliable_until_date:new Date(formData.avaliable_until_date).toISOString(),
            
            layout:String(formData.layout),
            
            guest:Number(formData.guest),
            gender:String(formData.gender),
            description: (formData.description)||undefined,
});
// test console.table file and then must be delete exctly//
    try {
        // Prepare data for backend
        const propertyData = {
            ...formData,
            property_id:uuidv4(),
            country:(formData.country),
            township:(formData.township),
            address_line:(formData.address_line),
            city:(formData.city)||String,
            title: (formData.title)||String,
            property_type:(formData.property_type)||String,
            rent: Number(formData.rent),
            deposit: Number(formData.deposit)|| undefined,
            floor: Number(formData.floor),
            bedcount: Number(formData.bedcount),
            price_amount:Number(formData.price_amount),
            avaliable_from_date: Date(formData.avaliable_from_date),
            avaliable_until_date:Date(formData.avaliable_until_date),
            
            layout:String(formData.layout),
            
            guest:Number(formData.guest),
            gender:String(formData.gender),
            description: (formData.description)||undefined,
        };

        // Send data to backend API
        const result = await createProperty(propertyData,accessToken);

        console.log("Created property:", formData);
        const propertyId=propertyData.property_id;
        console.log("PropertyId",propertyId)
        

        // Update local UI after successful API request
        const newProperty = result.property || result.data || result;

        setProperties((prevData) => [
            ...prevData,
            newProperty
        ]);

        setSuccess("Property uploaded successfully!");

        // Clear form
        setFormdata({
                property_id:uuidv4(),
                
                country:formData.country,
                township:formData.township,
                address_line:formData.address_line,
                city:formData.city,
                title:formData.title,
                property_type: formData.proprty_type,
                rent:formData.rent,
                deposit:formData.deposit,
                price_amount:formData.price_amount,
                avaliable_from_date:formData.avaliable_from_date,
                avaliable_until_date:formData.avaliable_until_date,
                floor:formData.floor,
                layout:formData.layout,
                bedcount:formData.bedcount,
                guest:formData.guest,
                gender:formData.gender,
                description:formData.description,
        });
          
    } catch (err) {
        console.error("Upload error:", err);
        setError(err.message || "Something went wrong!");

    } finally {
        setLoading(false);
    }
    
// room create//
    try{
    
      const room= {
        ...formData,
            propertyId:createProperty.property.id,
            country:(formData.country),
            township:(formData.township),
            city:(formData.city?? ""),
            title: (formData.title ?? ""),
            property_type:(formData.property_type ?? ""),
            rent: Number(formData.rent),
            deposit: Number(formData.deposit)|| undefined,
            floor: Number(formData.floor),
            bedcount: Number(formData.bedcount),
            price_amount:Number(formData.price_amount),
            avaliable_from_date: formData.avaliable_from_date,
            avaliable_until_date:formData.avaliable_until_date,
            
            layout:String(formData.layout),
            
            guest:Number(formData.guest),
            gender:String(formData.gender),
            description: (formData.description)||undefined,
      }
      if(!propertyId){
        throw new Error("Property id is missing")
      }
      
      const Rooms=await createRoom(room.propertyId,room,accessToken);

      console.log("create room",Rooms)
    }catch(err){
      console.error(err.message)
    }finally{
      setLoading(false)
    }
};

// room create//

    // setProperties((prevData)=>[
    //   ...prevData,{
    //     ...formData,id:Date.now()
    //   }
    // ])
    // console.log(formData
    // )
  
  return<>
  
      <div className="navigate">
      <ProviderNav />
      
      <form className="Property-form" onSubmit={handleSubmit} style={{marginLeft:"180px"}}>
       <div className="form-group">
          <label>Country</label>
          <input 
            type="text"
            name="country"
            value={formData.country}
            onChange={handleChange}
            placeholder="JP"
            required
          />
          </div>
          <div className="form-group">
          <label>Township(県)</label>
          <input 
            type="text"
            name="township"
            value={formData.township}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Address_line(JR line)</label>
          <input 
            type="text"
            name="address_line"
            value={formData.address_line}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>City's name</label>
          <input 
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Room Title</label>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Property Type</label>
          <select
            name="property_type"
            value={formData.property_type}
            onChange={handleChange}
            required
          >
            <option value="">Select property type</option>
            {["house","apartment","condo","dorm","or other"].map((property_type)=>(
              <option key={property_type} value={property_type} onChange={handleChange} required>
                {property_type}
              </option>
            ))}
          </select>
        </div>  

        <div className="form-group">
          <label>Monthly Rent (¥)</label>
          <input
            type="number"
            name="rent"
            min="0"
            value={formData.rent}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Deposit (¥)</label>
          <input
            type="number"
            name="deposit"
            min="0"
            value={formData.deposit}
            onChange={handleChange}
            required
          />
        </div>
         <div className="form-group">
          <label>Price Amount</label>
          <input
            type="number"
            name="price_amount"
            min="0"
            value={formData.price_amount}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Available From</label>
          <input
            type="date"
            name="avaliable_from_date"
            value={formData.avaliable_from_date}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Available until</label>
          <input
            type="date"
            name="avaliable_until_date"
            value={formData.avaliable_until_date}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Floor</label>
          <select
            name="floor"
            value={formData.floor}
            onChange={handleChange}
            required
          >
            <option value="">Select floor</option>
            {[1, 2, 3, 4, 5].map((floor) => (
              <option key={floor} value={floor}>
                {floor}
              </option>
            ))}
          </select>
        </div>
         <div className="form-group">
          <label>Max Guest</label>
          <input 
            type="number"
            name="guest"
            min="1"
            value={formData.guest}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Layout</label>
          <select
            name="layout"
            value={formData.layout}
            onChange={handleChange}
            required
          >
            <option value="">Select layout</option>
            {["1Ldk","2Ldk","3Ldk"].map((layout)=>(
              <option key={layout} value={layout} onChange={handleChange}>{layout} </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Bed Count</label>
          <input
            type="number"
            name="bedcount"
            min="0"
            value={formData.bedcount}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Gender</label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
          >
            <option value="">Select gender</option>
            {["Male","Female","Any"].map((gender)=>(
              <option key={gender} value={gender} onChange={handleChange} 
              required >{gender}</option>
            ))}
          </select>
        </div>
        <div className="form-group full-width">
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            maxLength={1500}
            rows={6}
            required
          />
        </div>

        <button type="submit" disabled={loading}>
    {loading ? "Uploading..." : "Post Property"}
</button>

{error && <p className="error">{error}</p>}

{success && <p className="success">{success}</p>}
          {/* <input type="submit"/>  */}
        {/* <div className="submit">
          <button
            type="button"
            className="cancle"
            onSubmit={handleSubmit}
            
          >
            Cancel
          </button>

          <button
            type="submit"
            className="submit1"
            onSubmit={handleSubmit}
          >
            Post
          </button>
        </div> */}
      
      </form>
      
   {properties.map((item,index) => (
    <div key={item.id} value={index}>
        <h3>{item.title}</h3>
        <p>{item.property}</p>
        <p>Rent: ¥{item.rent}</p>
        <p>Deposit: ¥{item.deposit}</p>
        <p>Layout: {item.layout}</p>
        <p>Floor: {item.floor}</p>
        <p>Bed count:{item.bedcount}</p>
    </div>
))}
</div>
    
  </>
}