import { useState,useEffect } from "react";
const API_ORIGIN = "http://localhost:8080";

function getImageUrl(url) {
    if (!url) {
        return null;
    }

    // If backend already gives a complete URL
    if (
        url.startsWith("http://") ||
        url.startsWith("https://")
    ) {
        return url;
    }

    // If backend gives /uploads/...
    if (url.startsWith("/")) {
        return `${API_ORIGIN}${url}`;
    }

    // If backend gives uploads/...
    return `${API_ORIGIN}/${url}`;
}
export default function Room_details(){
 const [RoomData, setRoomdata] = useState([]);
    const [load, setLoad] = useState(true);
    const [error, setError] = useState("");
    const [SelectHome,setSelectHome]=useState(null);
   
    useEffect(() => {
        async function roomData() {
            try {
                const response = await fetch(
                    `http://localhost:8080/api/rooms`
                );

                const result = await response.json();

                
                console.log("Full response:", result);
               
                console.log("result.data:", result.data);
                console.log(
                    "Is result.data Array?",
                    Array.isArray(result.data)
                );
               

                if (!response.ok) {
                    throw new Error(
                        `Server returned ${response.status}`
                    );
                }

                // Backend returns: { data: [...] }
                if (Array.isArray(result.data)) {
                    setRoomdata(result.data);
                }

                // Backend returns: [...]
                else if (Array.isArray(result)) {
                    setRoomdata(result);
                }

                else {
                    console.error(
                        "Room API did not return an array:",
                        result
                    );

                    setRoomdata([]);
                    setError("Room data format is incorrect.");
                }

            } catch (err) {
                console.error("Room fetch error:", err);
                setError("Cannot load rooms.");
            } finally {
                setLoad(false);
            }
        }

        roomData();
    }, []);

    if (load) {
        return <p className="load_room" style={{marginLeft:"45%"}}>Loading rooms...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

   <> <div className="room-list-header">
      <h3>Available rooms</h3>
      <span>{RoomData.length} rooms</span>
    </div></>
   
    {SelectHome && (
        
        <div className="home-detail">
          <button onClick={() => setSelectHome(null)}>
            ← Back to homes
          </button>

          <h2>{SelectHome.title||"Room Details"}</h2>
          <img
      src={getImageUrl(SelectHome.cover_photo?.thumb_url)}
      alt={SelectHome.title || "Room"}
      onError={(e) => {
        e.currentTarget.style.display = "none";
      }}
      style={{
        width: "100%",
        maxWidth: "500px",
        height: "300px",
        objectFit: "cover",
        borderRadius: "12px",
      }}
    />

          <h3>
      ¥{Number(
        SelectHome.price_amount || 0
      ).toLocaleString()} / {SelectHome.price_period || "month"}
    </h3>

    <p>
      <strong>Address:</strong>{" "}
      {SelectHome.address || SelectHome.city || "Not provided"}
    </p>

    <p>
      <strong>City:</strong> {SelectHome.city || "Not provided"}
    </p>

    <p>
      <strong>Room type:</strong> {SelectHome.room_type || "Not provided"}
    </p>

    <p>
      <strong>Bedrooms:</strong> {SelectHome.bed_count ?? "Not provided"}
    </p>

    <p>
      <strong>Bathroom:</strong> {SelectHome.bathroom_type || "Not provided"}
    </p>

    <p>
      <strong>Deposit:</strong> ¥{Number(
        SelectHome.deposit_amount || 0
      ).toLocaleString()}
    </p>

    <p>
      <strong>Description:</strong>{" "}
      {SelectHome.description || "No description available."}
    </p>
  </div>
)}
}