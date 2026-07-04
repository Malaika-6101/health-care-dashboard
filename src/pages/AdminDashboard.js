

import AccessLevelNavbar from '../components/AccessLevelNavbar'
import AdminSideNavbar from '../components/AdminSideNavbar'
import DiseaseChart from '../components/DiseaseChart'
import AppointmentsPerDoctor from '../components/AppointmentsPerDoctor'
import UpcomingAppointments from '../components/UpcomingAppointments'
import Widgets from '../components/Widgets'
import PatientsBubbleChart from '../components/PatientsBubbleChart'
import DoctorsWorkload from '../components/DoctorsWorkload'

const AdminDashboard = () => {
  const appointments =
    JSON.parse(localStorage.getItem("newAppointments")) || [];
  return (
    <div style={
      {
        overflowX : "hidden"
      }
    }>
       <div className="header">
             <div className="dash-img">
               <img src= './images/health-dashboard-removebg-preview.png' className='img-fluid w-100' alt="" />
               </div>
             
              <h1 className='fst-italic fw-bold head-text'>Admin Dashboard</h1>
         
           </div>
           <AccessLevelNavbar/>
        
          <div className="container-fluid my-4 ">
            <div className="row">

              <div className="col-3">
                <AdminSideNavbar/>
              </div>
              <div className='col-9 ml-3 '>
                <div className='row'>
                  <div className='col'>
                    <Widgets/>
                  </div>
                  <div className='row'>
                    <div className="col-5">
                      <DiseaseChart/>
                    </div>
                    <div className='col-5'>
                      <AppointmentsPerDoctor/>
                    </div>
                    
                  </div>
                  
                </div>

              </div>
            
            </div>
            <div className="row">
             <div className="row my-5">
              <div className="col-12 text-center my-3">
                
             <h2>Upcoming Appointments</h2>
       
              </div>
              <div className="row">
 <div className="col " style={{display : "flex", alignItems: "center", justifyContent : "space-evenly"
              }} >
                 <UpcomingAppointments appointments={appointments} />
              </div>
              </div>
             
             </div>
             <div className="row " style={{display: "flex", alignItems : "center", justifyContent : "space-evenly"}}>
  <div className="col-5">
              <PatientsBubbleChart/>
             </div>
             <div className="col-5 ">
              <DoctorsWorkload/>
             </div>
             </div>
            
            </div>
          </div>
           <div className="footer">
          <h4>Visit our website at www.health_dashboard.com</h4>
        </div>

    </div>
  )
}

export default AdminDashboard
