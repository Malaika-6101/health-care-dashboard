import React from 'react'
import AccessLevelNavbar from '../components/AccessLevelNavbar'
import AdminSideNavbar from '../components/AdminSideNavbar'
// import AddPatientstable from './AddPatientstable'
import PatientTable from '../components/PatientTable'

const Patients = () => {
  return (
    <div>
      <div className="header">
             <div className="dash-img">
               <img src= './images/health-dashboard-removebg-preview.png' className='img-fluid w-100' alt="" />
               </div>
             
              <h1 className='fst-italic fw-bold head-text'>Admin Dashboard</h1>
         
           </div>
           <AccessLevelNavbar/>
        
          <div className="container-fluid my-4">
            <div className="row">

              <div className="col-3">
                <AdminSideNavbar/>
              </div>
              <div className="col-9">
                <h3>Add New Patient</h3>
                <PatientTable/>
              </div>
            </div>
          </div>
             
            
             
    </div>
  )
}

export default Patients
