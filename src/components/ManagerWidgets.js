import React, { useEffect, useState } from "react";
import { FaStethoscope } from "react-icons/fa";
import { FaUserAlt } from "react-icons/fa";
import { FaRegCalendarPlus } from "react-icons/fa";
import { FaFileMedical } from "react-icons/fa";

const ManagerWidgets = () => {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [reports, setReports] = useState([]);

  useEffect(() => {
    setPatients(JSON.parse(localStorage.getItem("patients")) || []);
    setDoctors(JSON.parse(localStorage.getItem("clinicians")) || []);
    setAppointments(JSON.parse(localStorage.getItem("newAppointments")) || []);
    setReports(JSON.parse(localStorage.getItem("reports")) || []);
  }, []);

  const cardStyle = {
    padding: "20px",
    border : "2px solid #5cb9e5ff",
   
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
    width: "200px",
  };

  return (
    <div style={{ display: "flex", gap: "20px", marginBottom: "30px", flexWrap: "wrap" }}>
      <div style={cardStyle}  className="t-a"  >
        <h3>{patients.length} </h3>
        <p>Total Patients</p>
        <FaUserAlt  className="fs-4 text-danger" /> 
       
      </div>
      <div style={cardStyle} className="t-a" >
        <h3>{doctors.length}</h3>
        <p>Total Doctors</p>
         <FaStethoscope className="fs-4 text-success" />
      </div>
      <div style={cardStyle}  className="t-a" >
        <h3>{appointments.length}</h3>
        <p>Total Appointments</p>
        <FaRegCalendarPlus  className="fs-4 text-primary"/>
      </div>
      <div style={cardStyle}  className="t-a"  >
        <h3>{reports.length}</h3>
        <p>Total Reports</p>
        <FaFileMedical  className="fs-4 text-secondary" />
      </div>
    </div>
  );
};
 
export default ManagerWidgets;
