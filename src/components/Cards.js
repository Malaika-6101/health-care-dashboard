import React, { useEffect, useState } from 'react';
import Card from 'react-bootstrap/Card';

const Cards = () => {
  const [patients, setPatients] = useState([]);
  // const [reports, setReports] = useState([]);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const storedPatients = JSON.parse(localStorage.getItem("patients")) || [];
    setPatients(storedPatients);

    // const storedReports = JSON.parse(localStorage.getItem("reports")) || [];
    // setReports(storedReports);

    const storedApps = JSON.parse(localStorage.getItem("newAppointments")) || [];
    setAppointments(storedApps);
  }, []);

 

// Function to get all assigned doctors for a patient
const getDoctorForPatient = (patientName) => {
  if (!patientName || appointments.length === 0) return "No doctor assigned";

  // Filter appointments for this patient
  const patientAppointments = appointments.filter(
    app => app.patientName?.trim().toLowerCase() === patientName?.trim().toLowerCase()
  );

  if (patientAppointments.length === 0) return "No doctor assigned";

  // Extract unique doctors
  const uniqueDoctors = [...new Set(patientAppointments.map(app => app.doctorName).filter(Boolean))];

  return uniqueDoctors.join(", ");
};




  // ⭐ Get next appointment date/time
  const getNextAppointment = (patientName) => {
    const patientApps = appointments.filter(app => app.patientName === patientName);

    if (patientApps.length === 0) return "No appointment scheduled";

    // latest / most recent appointment
    const latest = patientApps[patientApps.length - 1];

    return `${latest.date} at ${latest.time}`;
  };

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
      {patients.length === 0 && <p>No patients found.</p>}

      {patients.map((p) => (
        <Card 
          key={p.id}
          className="main-card"
          style={{
            width: "24rem",
            borderRadius: 12,
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
          }}
        >
          <Card.Body>
              <Card.Title style={{ fontSize: 22, fontWeight: "bold", color: "#2a4d69" }}>
                {p.name?.toUpperCase()}
               </Card.Title>


            <Card.Text style={{ lineHeight: "1.6" }}>
              <strong>Age:</strong> {p.age} <br />
              <strong>Gender:</strong> {p.gender} <br />
              <strong>Condition:</strong> {p.disease} <br />

              {/* ⭐ Doctor extracted from reports */}
              <strong>Treating Doctor:</strong> {getDoctorForPatient(p.name)} <br />

              {/* ⭐ Appointment extracted from newAppointments */}
              <strong>Next Appointment:</strong> {getNextAppointment(p.name)} <br />
            </Card.Text>
          </Card.Body>
        </Card>
      ))}
    </div>
  );
};

export default Cards;
