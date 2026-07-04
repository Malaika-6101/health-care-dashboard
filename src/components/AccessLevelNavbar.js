// import Container from 'react-bootstrap/Container';
// import Nav from 'react-bootstrap/Nav';
// import Navbar from 'react-bootstrap/Navbar';
// import {Link} from 'react-router-dom'


// const AccessLevelNavbar = () => {

//   let role = localStorage.getItem("role")
//   let dashboards = []
//   if (role === "admin") {
//     dashboards.push(
//       { name: "Admin", path: "/admin" },
//       { name: "Manager", path: "/manager" },
//       { name: "Clinician", path: "/clinician" },
//       { name: "Auditor", path: "/auditor" }
//     );
//   } else if (role === "manager") {
//     dashboards.push(
//       { name: "Manager", path: "/manager" },
//       { name: "Clinician", path: "/clinician" },
//       { name: "Auditor", path: "/auditor" }
//     );
//   } else if (role === "clinician") {
//     dashboards.push(
//       { name: "Clinician", path: "/clinician" },
//       { name: "Auditor", path: "/auditor" }
//     );
//   } else if (role === "auditor") {
//     dashboards.push({ name: "Auditor", path: "/auditor" });
//   }


//   return (
//     <div>
//        <Navbar bg="primary" data-bs-theme="dark">
//         <Container>
//         <Navbar.Brand >Health Dashboard</Navbar.Brand>

//           <Nav className="me-auto">
           
//            { dashboards.map((dash)=>(
//              <Nav.Link key={dash.path} as={Link} to={dash.path}>
//               {dash.name}
//             </Nav.Link>
//            )
//           )}
//           </Nav>
//         </Container>
//       </Navbar>
//     </div>
//   )
// }

// export default AccessLevelNavbar































import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import Logout from '../pages/Logout';

const AccessLevelNavbar = () => {
  const { user } = useAuth0();
  if (!user) return null;

  // Get clinicId & role for this user
  const clinicId = localStorage.getItem(`user_${user.email}_clinic`);
  const role = localStorage.getItem(`role_${clinicId}`);

  let dashboards = [];
  if (role === "admin") {
    dashboards.push(
      { name: "Admin", path: "/admin" },
      { name: "Manager", path: "/manager" },
      { name: "Clinician", path: "/clinician" },
      { name: "Auditor", path: "/auditor" }
    );
  } else if (role === "manager") {
    dashboards.push(
      { name: "Manager", path: "/manager" },
      { name: "Clinician", path: "/clinician" },
      { name: "Auditor", path: "/auditor" }
    );
  } else if (role === "clinician") {
    dashboards.push(
      { name: "Clinician", path: "/clinician" },
      { name: "Auditor", path: "/auditor" }
    );
  } else if (role === "auditor") {
    dashboards.push({ name: "Auditor", path: "/auditor" });
  }

  return (
    <Navbar className='access-level' data-bs-theme="dark">
      <Container>
        <Navbar.Brand as={Link} to="/">Health Dashboard</Navbar.Brand>
        <Nav className="me-auto">
          {dashboards.map(dash => (
            <Nav.Link className='levels' key={dash.path} as={Link} to={dash.path}>
              {dash.name}
            </Nav.Link>
          ))}
        </Nav>
      </Container>
      <  Logout  />
    </Navbar>
  );
};

export default AccessLevelNavbar;

