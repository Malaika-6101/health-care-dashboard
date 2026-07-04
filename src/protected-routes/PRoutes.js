// // import React from 'react'
// // import {Navigate,} from 'react-router-dom'
// // import {useAuth0} from '@auth0/auth0-react'

// // const PRoutes = ({ children, allowedRoles }) => {

// //   let { isAuthenticated, isLoading} = useAuth0()
// //   let role = localStorage.getItem("role")


// //    if (isLoading) return <div>Loading...</div>;

// //    if (!isAuthenticated) 
// //     return <Navigate to="/" />;


// //    if (allowedRoles && !allowedRoles.includes(role)) {
// //     return <Navigate to="/" />;
// //   }

// //   return (
// //    children
// //   )
// // }

// // export default PRoutes
























// import React from "react";
// import { Navigate } from "react-router-dom";
// import { useAuth0 } from "@auth0/auth0-react";

// const PRoutes = ({ children, allowedRoles }) => {
//   const { isAuthenticated, isLoading } = useAuth0();
//   const role = localStorage.getItem("role");

//   if (isLoading) return <div>Loading...</div>;

//   if (!isAuthenticated) {
//     return <Navigate to="/" />;
//   }

//   // If this route requires role but user has not selected role yet
//   if (allowedRoles && !role) {
//     return <Navigate to="/profile" />;
//   }

//   // If role exists but is not allowed
//   if (allowedRoles && !allowedRoles.includes(role)) {
//     return <Navigate to="/" />;
//   }

//   return children;
// };

// export default PRoutes;



























import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";

const PRoutes = ({ children, allowedRoles }) => {
  const { isAuthenticated, isLoading, user } = useAuth0();

  if (isLoading) return <div>Loading...</div>;

  if (!isAuthenticated) return <Navigate to="/" />;

  if (!user) return <Navigate to="/profile" />;

  // Get the clinicId associated with this user
  const clinicId = localStorage.getItem(`user_${user.email}_clinic`);
  if (!clinicId) return <Navigate to="/profile" />;

  // Get the role of this user for the clinic
  const role = localStorage.getItem(`role_${clinicId}`);
  if (!role) return <Navigate to="/profile" />;

  // Check if role is allowed for this route
  if (allowedRoles && !allowedRoles.includes(role)) return <Navigate to="/" />;

  return children;
};

export default PRoutes;

