import "./App.css";
import React, { useState, useEffect } from "react";
import axios from "axios";
import TopSpots from "./TopSpots";

const App = () => {
  const [topspots, setTopspots] = useState([]);
  const [userLatitude, setUserLatitude] = useState(null);
  const [userLongitude, setUserLongitude] = useState(null);

  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = (position.coords.latitude * Math.PI) / 180; //get position's location and calculate its equivalent in radians
        const lng = (position.coords.longitude * Math.PI) / 180;  //since we need radians for Haversine formula
        setUserLatitude(lat);
        setUserLongitude(lng);
      },
      (error) => {
        console.error("Error getting location:", error.message);
      },
    );
  } else {
    console.log("Geolocation is not supported by this browser.");
  }

  useEffect(() => {
    axios
      .get("https://ccc.helloworldbox.com/items/top_spots")
      .then((response) => response.data.data)
      .then((data) => setTopspots(data));
  }, []);

  return (
    <div className="container">
      <div className="title-area">
        <h1>San Diego Top Spots</h1>
        <p>A list of the top 30 places to see in San Diego, California.</p>
      </div>
      <div>
        <TopSpots spots={topspots} userLat={userLatitude} userLong={userLongitude}/>
      </div>
    </div>
  );
};

export default App;
