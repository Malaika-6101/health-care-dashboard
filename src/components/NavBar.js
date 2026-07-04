import React from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Login from '../pages/Login';
// import Logout from '../pages/Logout';

const NavBar = () => {
  return (
    <div>
      <Navbar className="bg-body-tertiary upper-nav">
      <Container>
        <Navbar.Brand ><img src= './images/health-dashboard-removebg-preview.png' className='img-fluid w-50' alt="" /></Navbar.Brand>
        <Navbar.Toggle />
        {/* <h2 >Create Your Own Clinic</h2> */}
        <Navbar.Collapse className="justify-content-end">
           <h2 className='m-5' >Create Your Own Clinic</h2>
          <Navbar.Text>
         <Login/>
         {/* <Logout/> */}
          </Navbar.Text>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </div>
  )
}

export default NavBar
