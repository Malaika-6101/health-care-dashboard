import React from 'react'
import AccessLevelNavbar from '../components/AccessLevelNavbar'
// import Logout from './Logout'
import AuditorViewCards from '../components/AuditorViewCards'
import AuditorPatientCards from '../components/AuditorPatientCards '
// import AuditorPatientList from '../components/AuditorPatientCards '
import AuditorPatients from '../components/AuditorPatients'
import AuditorViewCases from '../components/AuditorViewCases'
import AuditorViewReports from '../components/AuditorViewReports'

const AuditorDashboard = () => {
  return (
    <div>
         <div className="header">
        <div className="dash-img">
          <img src= './images/health-dashboard-removebg-preview.png' className='img-fluid w-100' alt="" />
          </div>
        
         <h1 className='fst-italic fw-bold head-text'>Auditor Dashboard</h1>
    
      </div>
        <AccessLevelNavbar/>
       <div className="container-fluid">
        <div className="row my-5">
          <div className="col">
            <AuditorViewCards/>
          </div>
        </div>
        <div className="row m-5">
          <div className="col">
            <AuditorPatientCards/>
          </div>
        </div>
        <div className="row m-5">
          <div className="col">
            <AuditorPatients/>
          </div>
        </div>
        <div className="row m-5">
          <div className="col">
            <AuditorViewCases/>
          </div>
        </div>
        <div className="row m-5">
          <div className="col">
            <AuditorViewReports/>
          </div>
        </div>
       </div>
        <div className="footer">
          <h4>Visit our website at www.health_dashboard.com</h4>
        </div>
    </div>
  )
}

export default AuditorDashboard
