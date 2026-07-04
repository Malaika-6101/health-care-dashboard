import React from 'react'
import AccessLevelNavbar from '../components/AccessLevelNavbar'
// import CliniciansCards from '../components/CliniciansCards'
import PatientReadOnlyTable from '../components/PatientReadOnlyTable'
import CasesCards from '../components/CasesCards'
// import CasesTable from '../components/CasesTable'
import ReportsCards from '../components/ReportsCards'
// import PatientCards from '../components/PatientReadOnlyTable'
import TreatingDoctorCards from '../components/TreatingDoctorcards'
import AuditorViewCards from '../components/AuditorViewCards'


const ClinicianDashboard = () => {
  return (
    <div>
      <div className="header">
        <div className="dash-img">
          <img src= './images/health-dashboard-removebg-preview.png' className='img-fluid w-100' alt="" />
          </div>
        
         <h1 className='fst-italic fw-bold head-text'>Clinician Dashboard</h1>
    
      </div>
        <AccessLevelNavbar/>

        <div className="container-fluid">
          <div className="row mt-5">
            <div className="col-12">
              <AuditorViewCards/>
            </div>
          </div>
          <div className="row my-5">
            <div className="col-12">
              <TreatingDoctorCards/>
            </div>
          </div>
          <div className="row m-3">
            <div className="col-12">
              <PatientReadOnlyTable/>
            </div>
          </div>
          <div className="row">
            <div className="col-10 m-5">
            <CasesCards/>
            </div>
          </div>
          <div className="row m-5">
            <div className="col-10">
              <ReportsCards/>
            </div>
          </div>
        </div>
         <div className="footer">
          <h4>Visit our website at www.health_dashboard.com</h4>
        </div>
    </div>
    
  )
}

export default ClinicianDashboard
