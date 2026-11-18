import Nav from "./navbar"
import { useEffect, useState } from "react"
export default function Message_news(){
    const [News,setNews]=useState([])
    const [load,setLoad]=useState(true);
    const [error,setError]=useState("")
   useEffect(()=>{
    async function News_letter(){
        try{
            const newsletter=await fetch("http://localhost:8080/api/rooms");
            const paper=await newsletter.json();
            console.log("news",paper)
            setNews(paper.data)
            
        }catch(err){
                console.error("fail to fetch",err);
                setError("fail to fetch")
        }finally{
            setLoad(false);
        }
    }
    News_letter()
   },[])
    if (load) {
        return <p className="load_room" style={{marginLeft:"45%"}}>Loading data...</p>;
       
    }
     if(error){
              return(<p>{error}</p>)  
            }
    return<>
    <Nav/>
        <h4>Hello from News_Letter_Session {News.length}</h4>
        {News.map((item)=>{
            <div key={item.id}>
               

                <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              Read more
            </a>
            </div>
        })}

    </>
}