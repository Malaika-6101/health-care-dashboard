import React from 'react'
import PatientTable from '../components/PatientTable'
// import AccessLevelNavbar from '../components/AccessLevelNavbar'

const AddPatientstable = () => {
  return (
    <div>
       <div className="header">
        <div className="dash-img">
          <img src= './images/health-dashboard-removebg-preview.png' className='img-fluid w-100' alt="" />
          </div>
        
         <h1 className='fst-italic fw-bold head-text'>Admin Dashboard</h1>
    
      </div>
      {/* <AccessLevelNavbar/> */}
        <PatientTable/>

      

    </div>
  )
}

export default AddPatientstable
