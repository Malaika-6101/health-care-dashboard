import React from 'react'
// import Login from './Login'
import NavBar from '../components/NavBar'
import  { useEffect } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate } from "react-router-dom";
// import AccessLevelNavbar from '../components/AccessLevelNavbar';


const HomePage = () => {

  const { isAuthenticated, isLoading } = useAuth0();
  const navigate = useNavigate();

  useEffect(() => {
    // If user is logged in, send to Profile
    if (!isLoading && isAuthenticated) {
      navigate("/profile");
    }
  }, [isLoading, isAuthenticated, navigate]);
  return (
    <div className='main-home'>
        <NavBar/>
        {/* <AccessLevelNavbar/> */}
        <div className="home-img">
         <div className="writing">
          <h1>Medical Clinic  </h1>
          <h1 className='writing-2'> Your Health Is Our Priority</h1>
          <p>Log-In to Continue</p>
         </div>
        </div>
        <div className="home-inner-1">
          <div className="cards">
            <h4>User can create   </h4>
            <h5>his own clinic just by </h5>
            <h5>simply Log-In</h5>
          </div>
          <div className="arrows">
            <i className="fa-solid fa-arrow-right"></i>
          </div>
          <div className="cards">
            <h4>User can select</h4>
            <h5>his role in the</h5>
            <h5>clinic</h5>
          </div>
          <div className="arrows">
            <i className="fa-solid fa-arrow-right"></i>
          </div>
          <div className="cards">
            <h4>User will have his</h4>
            <h5>own dashboard  to</h5>
            <h5> handle data</h5>
          </div>
        </div>
        <div className="footer">
          <h4>Visit our website at www.health_dashboard.com</h4>
        </div>
     
        
    </div>
  )
}

export default HomePage
