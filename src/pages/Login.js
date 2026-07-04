import { useAuth0 } from "@auth0/auth0-react";
// import React, { useState} from 'react'


const Login = () => {
  const { user, loginWithRedirect } = useAuth0();

  console.log("user is", user);
  


  return (
    <div>
      <button className="log-in" onClick={() => loginWithRedirect({
            appState: { returnTo: "/profile" }, // redirect after login
          }
          )}>
        Login 
      </button>

      {/* <p>{user.name}</p>
      <p>{user.nickname}</p> */}
      
    </div>
  );
};

export default Login;
