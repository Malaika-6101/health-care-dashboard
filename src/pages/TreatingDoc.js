import React from 'react'
import AdminSideNavbar from '../components/AdminSideNavbar'
import AccessLevelNavbar from '../components/AccessLevelNavbar'
import Cards from '../components/Cards'

const TreatingDoc = () => {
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
                <h3>Doctor Teating Patient</h3>
               <Cards/>
              </div>
            </div>
          </div>
      
    </div>
  )
}

export default TreatingDoc
