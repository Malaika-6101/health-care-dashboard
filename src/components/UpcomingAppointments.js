// import { color } from "chart.js/helpers";
import React from "react";

const UpcomingAppointments = ({ appointments = [] }) => {
  // Ensure it's always an array
  const safeAppointments = Array.isArray(appointments) ? appointments : [];

  // Convert to single datetime for sorting
  const upcoming = safeAppointments
    .map(a => ({
      ...a,
      dateTime: new Date(`${a.date}T${a.time}`)
    }))
    .sort((a, b) => a.dateTime - b.dateTime)
    .slice(0, 5);

  return (
    <div style={{
       
        // backgroundColor:"green",
        display : "flex",
        alignItems : "center",
        justifyContent : "center",
        gap : "15px"
     }}>
        
      

      {upcoming.length === 0 ? (
        <p>No upcoming appointments</p>
      ) : (
        upcoming.map((appt, index) => (
          <div
            key={index}
            style={{
              background: "#9EC1E1",
              width : "230px",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "10px",
              boxShadow: "0px 2px 5px rgba(0,0,0,0.1)",
              marginTop:"20px"
            }}
          >
            <h4>{appt.patientName}</h4>
            <p><b>Doctor:</b> {appt.doctorName}</p>
            <p><b>Date:</b> {appt.date}</p>
            <p><b>Time:</b> {appt.time}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default UpcomingAppointments;
