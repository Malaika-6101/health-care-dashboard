import React from "react";

const Widgets = () => {
  const patients = JSON.parse(localStorage.getItem("patients")) || [];
  const doctors = JSON.parse(localStorage.getItem("clinicians")) || [];
  const appointments = JSON.parse(localStorage.getItem("newAppointments")) || [];

  const upcoming = appointments
    .filter(a => new Date(a.date + " " + a.time) >= new Date())
    .sort((a, b) => new Date(a.date + " " + a.time) - new Date(b.date + " " + b.time))
    .slice(0, 5);

  const cardStyle = {
    padding: "20px",
   
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
    width: "265px",
    
  };

  return (
    <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
      
      <div style={cardStyle} className="t-p">
        <h3>{patients.length}</h3>
        <p>Total Patients</p>
      </div>

      <div style={cardStyle} className="t-d">
        <h3>{doctors.length}</h3>
        <p>Total Doctors</p>
      </div>

      <div style={cardStyle} className="t-a">
        <h3>{appointments.length}</h3>
        <p>Total Appointments</p>
      </div>

      <div style={cardStyle} className="u-a">
        <h3>{upcoming.length}</h3>
        <p>Upcoming Appointments</p>
      </div>

    </div>
  );
};

export default Widgets;
