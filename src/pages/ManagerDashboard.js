
import AccessLevelNavbar from '../components/AccessLevelNavbar'
import AdminSideNavbar from '../components/AdminSideNavbar'
// import ManagerWidgets from '../components/ManagerWidgets'
import ManagerDoctorWorkload from '../components/ManagerDoctorWorkload'
import CasesLoader from '../components/CasesLoader'
import ManagerUpcomingAppointments from '../components/ManagerUpcomingAppointments'
import AuditorViewCards from '../components/AuditorViewCards'


const ManagerDashboard = () => {
  return (
    <div>
      <div className="header">
        <div className="dash-img">
          <img src= './images/health-dashboard-removebg-preview.png' className='img-fluid w-100' alt="" />
          </div>
        
         <h1 className='fst-italic fw-bold head-text'>Manager Dashboard</h1>
       
      </div>
     
        <AccessLevelNavbar/>
        <div className="container-fluid">
          <div className="row my-4">
            <div className="col-3">
              <AdminSideNavbar/>
            </div>
            
              <div className="col-9">
                <div className="row">
                  <div className="col-12">
                     <AuditorViewCards/>
                  </div>
                  <div className="row">
                    <div className="col-6">
                      <ManagerDoctorWorkload/>
                    </div>

                    <div className="col-6">
                      <CasesLoader/>
                    </div>
                    <div className="col-6">
                     
                    </div>
                  </div>

                </div>
               
              </div>
            
          

           
            
          </div>
          <div className="row">
            <div className="col-12 my-4">
              <h1 className='text-center'>
                Upcoming Appointments
              </h1>
            </div>
          </div>
          <div className="row my-5">
            <div className="col-12 ">
              <ManagerUpcomingAppointments/>
            </div>
          </div>
        </div>
         <div className="footer">
          <h4>Visit our website at www.health_dashboard.com</h4>
        </div>
      
    </div>
  )
}

export default ManagerDashboard
