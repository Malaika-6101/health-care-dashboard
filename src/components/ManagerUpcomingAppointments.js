import React from "react";


const ManagerUpcomingAppointments = () => {
  const appointments = JSON.parse(localStorage.getItem("newAppointments")) || [];

  return (
    <div className="timeline-container">
      

      {appointments.length === 0 ? (
        <p className="empty">No upcoming appointments.</p>
      ) : (
        appointments
          .slice(0, 5) // show only 5
          .map((a) => (
            <div className="timeline-item" key={a.id}>
              <div className="timeline-dot"></div>

              <div className="timeline-card">
                <h4>{a.patientName}</h4>
                <p><strong>Date:</strong> {a.date}</p>
                <p><strong>Time:</strong> {a.time}</p>
                <p><strong>Doctor:</strong> {a.doctorName}</p>
              </div>
            </div>
          ))
      )}
    </div>
  );
};

export default ManagerUpcomingAppointments;
