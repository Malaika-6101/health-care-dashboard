import React, { useEffect, useState } from "react";
import { FaStethoscope, FaUserAlt, FaRegCalendarPlus, FaFileMedical } from "react-icons/fa";

const CliniciansCards = () => {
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
    border: "2px solid #ffa500", // changed to orange
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)", // slightly stronger shadow
    textAlign: "center",
    width: "200px",
    backgroundColor: "#f9f9f9", // light background
    transition: "transform 0.2s",
  };

  const iconStyle = {
    fontSize: "1.8rem",
    marginTop: "10px",
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "6rem",
        marginBottom: "30px",
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      <div style={{ ...cardStyle, borderColor: "#ff6b6b" }} className="t-a">
        <h3>{patients.length}</h3>
        <p>Total Patients</p>
        <FaUserAlt style={{ ...iconStyle, color: "#ff6b6b" }} />
      </div>
      <div style={{ ...cardStyle, borderColor: "#4caf50" }} className="t-a">
        <h3>{doctors.length}</h3>
        <p>Total Doctors</p>
        <FaStethoscope style={{ ...iconStyle, color: "#4caf50" }} />
      </div>
      <div style={{ ...cardStyle, borderColor: "#2196f3" }} className="t-a">
        <h3>{appointments.length}</h3>
        <p>Total Appointments</p>
        <FaRegCalendarPlus style={{ ...iconStyle, color: "#2196f3" }} />
      </div>
      <div style={{ ...cardStyle, borderColor: "#9c27b0" }} className="t-a">
        <h3>{reports.length}</h3>
        <p>Total Reports</p>
        <FaFileMedical style={{ ...iconStyle, color: "#9c27b0" }} />
      </div>
    </div>
  );
};

export default CliniciansCards;
