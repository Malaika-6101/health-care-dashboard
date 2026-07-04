

// import React, { useEffect, useState } from "react";
import React, { useEffect, useState, useCallback } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const { user, isAuthenticated, isLoading } = useAuth0();
  const navigate = useNavigate();

  const [selectRole, setSelectRole] = useState("");
  const [clinicList, setClinicList] = useState([]);
  const [selectedClinic, setSelectedClinic] = useState("");
  const [showRoleSelection, setShowRoleSelection] = useState(false);

  // useEffect(() => {
  //   if (!isLoading && isAuthenticated && user) {
  //     // Load existing clinics from localStorage
  //     const storedClinics = JSON.parse(localStorage.getItem("clinics")) || [];
  //     setClinicList(storedClinics);

  //     // Check if user already has a role assigned in a clinic
  //     const savedClinicId = localStorage.getItem(`user_${user.email}_clinic`);
  //     const savedRole = savedClinicId ? localStorage.getItem(`role_${savedClinicId}`) : null;

  //     if (savedRole && savedClinicId) {
  //       setSelectedClinic(savedClinicId);
  //       setSelectRole(savedRole);
  //       redirectToDashboard(savedRole);
  //     } else {
  //       setShowRoleSelection(true);
  //     }
  //   }
  // }, [isLoading, isAuthenticated, user]);

  // const redirectToDashboard = (role) => {
  //   switch (role) {
  //     case "admin":
  //       navigate("/admin");
  //       break;
  //     case "manager":
  //       navigate("/manager");
  //       break;
  //     case "clinician":
  //       navigate("/clinician");
  //       break;
  //     default:
  //       navigate("/auditor");
  //   }
  // };



  const redirectToDashboard = useCallback((role) => {
  switch (role) {
    case "admin":
      navigate("/admin");
      break;
    case "manager":
      navigate("/manager");
      break;
    case "clinician":
      navigate("/clinician");
      break;
    default:
      navigate("/auditor");
  }
}, [navigate]);

useEffect(() => {
  if (!isLoading && isAuthenticated && user) {
    const storedClinics =
      JSON.parse(localStorage.getItem("clinics")) || [];
    setClinicList(storedClinics);

    const savedClinicId = localStorage.getItem(
      `user_${user.email}_clinic`
    );
    const savedRole = savedClinicId
      ? localStorage.getItem(`role_${savedClinicId}`)
      : null;

    if (savedRole && savedClinicId) {
      setSelectedClinic(savedClinicId);
      setSelectRole(savedRole);
      redirectToDashboard(savedRole);
    } else {
      setShowRoleSelection(true);
    }
  }
}, [isLoading, isAuthenticated, user, redirectToDashboard]);



  const generateUserId = (role, clinicId) => {
    const prefix = role.substring(0, 3).toLowerCase();
    return `${prefix}-${clinicId}-${Date.now()}`;
  };

  const handleRoleSubmit = () => {
    if (!selectRole || !selectedClinic) {
      alert("Please select both a role and a clinic");
      return;
    }

    // Fetch or initialize clinic data
    let clinicData = JSON.parse(localStorage.getItem(`clinic_${selectedClinic}`)) || {};

    // Check if admin/manager already exists in that clinic
    if (selectRole === "admin" && clinicData.adminId) {
      alert("Admin already exists for this clinic.");
      return;
    }
    if (selectRole === "manager" && clinicData.managerId) {
      alert("Manager already exists for this clinic.");
      return;
    }

    // Generate user ID
    const userId = generateUserId(selectRole, selectedClinic);

    // Assign role in clinic data
    if (selectRole === "admin") clinicData.adminId = userId;
    if (selectRole === "manager") clinicData.managerId = userId;
    if (selectRole === "clinician") clinicData.clinicianId = userId;
    if (selectRole === "auditor") clinicData.auditorId = userId;

    // Save updated clinic data
    localStorage.setItem(`clinic_${selectedClinic}`, JSON.stringify(clinicData));

    // Save user info
    localStorage.setItem(`role_${selectedClinic}`, selectRole);
    localStorage.setItem(`user_${user.email}_clinic`, selectedClinic);

    redirectToDashboard(selectRole);
  };

  const handleNewClinic = () => {
    const newClinicId = `clinic-${Date.now()}`;
    localStorage.setItem("clinics", JSON.stringify([...clinicList, newClinicId]));
    setClinicList([...clinicList, newClinicId]);
    setSelectedClinic(newClinicId);
  };

  if (showRoleSelection) {
    return (
      <div style={{ padding: 30 }}>
        <h2>Welcome {user?.email}</h2>

        <p>Select your role:</p>
        <select
          value={selectRole}
          onChange={(e) => setSelectRole(e.target.value)}
        >
          <option value="">-- Select Role --</option>
          <option value="admin">Admin</option>
          <option value="manager">Manager</option>
          <option value="clinician">Clinician</option>
          <option value="auditor">Auditor</option>
        </select>

        <p>Select your clinic:</p>
        <select
          value={selectedClinic}
          onChange={(e) => setSelectedClinic(e.target.value)}
        >
          <option value="">-- Select Clinic --</option>
          {clinicList.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <br />
        <button onClick={handleNewClinic}>Create New Clinic</button>

        <br /><br />
        <button onClick={handleRoleSubmit}>Continue</button>
      </div>
    );
  }

  return (
    <div>
      <h1>Checking your profile...</h1>
      <p>Please wait while we redirect you.</p>
    </div>
  );
};

export default Profile;


