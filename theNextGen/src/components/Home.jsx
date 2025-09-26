import "./Home.css";
import { React, useState, useEffect } from "react";

import robot from "../assets/robot.jpg";
import search from "../assets/search.png";
import robo from "../assets/robo.png";
import play from "../assets/play.png";
import settings from "../assets/settings.png";
import download from "../assets/download.png";
import volume from "../assets/volume.png";


export const Home = () => {

  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [largeCursor, setLargeCursor] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX -5 , y: e.clientY -5 });
      setLargeCursor({ x: e.clientX -22 , y: e.clientY -22 });

    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);


  return (
    
    <div className="main">

    <div className="smallCursor"
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
      }}>
    </div>
    <div className="largeCursor"
      style={{
        transform: `translate(${largeCursor.x}px, ${largeCursor.y}px)`,
      }}>
    </div>

      <div className="banner">
        <div className="left-box">
          <div className="wrapper">
            <img src={robot} alt="" className="logo" /> 

            <div className="search-box">
              <img src={search} alt="" />
              <input type="text" placeholder="Search" />
            </div>

            <div className="vertical-line"></div>

            <ul>
              <li><a href="#">PRODUCTION</a></li>
              <li><a href="#">FACILITY</a></li>
              <li><a href="#">MECHANISM</a></li>
              <li><a href="#">OUR TEAM</a></li>
              <li><a href="#">OUT IDIAS</a></li>
            </ul>
          </div>
        </div>

        <div className="right-box">
          <nav>
            <ul>
              <li><a href="#">HOME</a></li>
              <li><a href="#">ABOUT</a></li>
              <li><a href="#">TECHNOLOGY</a></li>
              <li><a href="#">PRODUCTS</a></li>
            </ul>
          </nav>

          <h2>THE NEXT <br />GENERATION</h2>
          
          <div className="robot">
            <img src={robo} alt="" />
            <h1>ROBOTICS</h1>
            <div className="features">
              <div>
                <small>WATCH PREVIEW</small>
                <img src={play} alt="" />
              </div>
              <div>
                <small>THE MAKING</small>
                <img src={settings} alt="" />
              </div>
              <div>
                <small>DOWNLOAD PDF</small>
                <img src={download} alt="" />
              </div>
            </div>
          </div>

          <div className="circle"></div>

          <div className="pagination">
            <ul>
              <li className="active"><a href="#">01</a></li>
              <li><a href="#">02</a></li>
              <li><a href="#">03</a></li>
              <li><a href="#">04</a></li>
              <li><a href="#">05</a></li>
            </ul>
          </div>

          <img src={volume} alt="" className="volume" />
        </div>
      </div>

      {/* <div className="smallCursor"></div>
      <div className="largeCursor"></div> */}
    </div>
  );
}