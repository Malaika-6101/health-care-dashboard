import { useAuth0 } from "@auth0/auth0-react";

const Logout = () => {
  const { logout } = useAuth0();

  return (
    <button className="log-out" onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}>
      
       LogOut
    </button>
  );
};

export default Logout;
