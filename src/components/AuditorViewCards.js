import React, { useEffect, useState } from "react";
import { FaStethoscope, FaUserAlt, FaRegCalendarPlus, FaFileMedical } from "react-icons/fa";

const AuditorViewCards = () => {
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

  const cardsData = [
    { icon: <FaUserAlt />, count: patients.length, label: "Total Patients", color: "#4caf50" },
    { icon: <FaStethoscope />, count: doctors.length, label: "Total Doctors", color: "#2196f3" },
    { icon: <FaRegCalendarPlus />, count: appointments.length, label: "Total Appointments", color: "#ff9800" },
    { icon: <FaFileMedical />, count: reports.length, label: "Total Reports", color: "#9c27b0" },
  ];

  const cardStyle = (color) => ({
    padding: "20px",
    borderRadius: "12px",
    boxShadow: `0 4px 10px ${color}33`, // subtle colored shadow
    textAlign: "center",
    minWidth: "180px",
    flex: "1 1 180px",
    backgroundColor: "#fff",
    fontFamily: "Arial, sans-serif",
    marginBottom: "15px",
    borderTop: `5px solid ${color}`,
    transition: "transform 0.15s",
  });

  const iconStyle = (color) => ({
    fontSize: "2rem",
    marginBottom: "10px",
    color: color,
  });

  const numberStyle = {
    fontSize: "2rem",
    fontWeight: "600",
    margin: "5px 0",
    color: "#222",
  };

  const labelStyle = {
    fontSize: "1rem",
    color: "#666",
    fontWeight: "500",
  };

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "2rem",
        maxWidth: "1200px",
        margin: "20px auto",
      }}
    >
      {cardsData.map((card, index) => (
        <div key={index} style={cardStyle(card.color)}>
          <div style={iconStyle(card.color)}>{card.icon}</div>
          <div style={numberStyle}>{card.count}</div>
          <div style={labelStyle}>{card.label}</div>
        </div>
      ))}
    </div>
  );
};

export default AuditorViewCards;
