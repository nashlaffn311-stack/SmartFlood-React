import {useEffect,useState} from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import MonitoringCard from "../components/MonitoringCard";
import Footer from "../components/Footer";
function Home(){
    const[data,setData]=useState([]);
        useEffect(()=>{
            api.get("/monitoring")
            .then((res)=>{
            setData(res.data.data);
            });
        },[]);
    return(
        <>
        <Navbar/>
            <div className="hero">
                <h1>Monitoring Ketinggian Air Sungai</h1>
                <p>Sistem Monitoring Banjir Berbasis Smart City</p>
            </div>
            <div className="stats">
                <div className="stat">
                    <h2>{data.length}</h2>
                    <span>Total Monitoring</span>
                </div>
                <div className="stat">
                    <h2>
                        {data.filter(item=>item.status_banjir==="Aman").length}
                    </h2>
                    <span>Aman</span>
                </div>
                <div className="stat">
                    <h2>
                        {data.filter(item=>item.status_banjir==="Waspada").length}
                    </h2>
                    <span>Waspada</span>
                </div>
                <div className="stat">
                    <h2>
                        {data.filter(item=>item.status_banjir==="Bahaya").length}
                    </h2>
                    <span>Bahaya</span>
                </div>
            </div>
            <div className="container"> 
                { data.map((item)=>(
                <MonitoringCard key={item.id} item={item} />
            ))
                }
            </div>
        <Footer/>
        </>
        )}
export default Home;
