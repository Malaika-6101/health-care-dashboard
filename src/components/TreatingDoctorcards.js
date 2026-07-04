import React, { useEffect, useState } from 'react';
import Card from 'react-bootstrap/Card';
import Pagination from 'react-bootstrap/Pagination';

const TreatingDoctorCards = () => {
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const cardsPerPage = 4; // ✅ Show 4 cards per page

  useEffect(() => {
    setPatients(JSON.parse(localStorage.getItem("patients")) || []);
    setAppointments(JSON.parse(localStorage.getItem("newAppointments")) || []);
  }, []);

  const getDoctorForPatient = (patientName) => {
    if (!patientName || appointments.length === 0) return "No doctor assigned";

    const patientAppointments = appointments.filter(
      app => app.patientName?.trim().toLowerCase() === patientName?.trim().toLowerCase()
    );

    if (patientAppointments.length === 0) return "No doctor assigned";

    const uniqueDoctors = [...new Set(patientAppointments.map(app => app.doctorName).filter(Boolean))];

    return uniqueDoctors.join(", ");
  };

  const getNextAppointment = (patientName) => {
    const patientApps = appointments.filter(app => app.patientName === patientName);
    if (patientApps.length === 0) return "No appointment scheduled";
    const latest = patientApps[patientApps.length - 1];
    return `${latest.date} at ${latest.time}`;
  };

  // Pagination logic
  const totalPages = Math.ceil(patients.length / cardsPerPage);
  const indexOfLast = currentPage * cardsPerPage;
  const indexOfFirst = indexOfLast - cardsPerPage;
  const currentPatients = patients.slice(indexOfFirst, indexOfLast);

  const cardStyle = {
    width: "18rem",
    borderRadius: "12px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
    backgroundColor: "#f0f4f8",
    transition: "transform 0.2s, box-shadow 0.2s",
    cursor: "pointer",
  };

  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" }}>
        {currentPatients.length === 0 && <p>No patients found.</p>}

        {currentPatients.map((p) => (
          <Card
            key={p.id}
            style={cardStyle}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.1)";
            }}
          >
            <Card.Body>
              <Card.Title style={{ fontSize: "20px", fontWeight: "600", color: "#1e3a5f" }}>
                {p.name?.toUpperCase()}
              </Card.Title>
              <Card.Text style={{ lineHeight: "1.5", fontSize: "14px" }}>
                <strong>Age:</strong> {p.age} <br />
                <strong>Gender:</strong> {p.gender} <br />
                <strong>Condition:</strong> {p.disease} <br />
                <strong>Treating Doctor:</strong> {getDoctorForPatient(p.name)} <br />
                <strong>Next Appointment:</strong> {getNextAppointment(p.name)} <br />
              </Card.Text>
            </Card.Body>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination className="mt-4 justify-content-center">
          <Pagination.Prev
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          />
          {[...Array(totalPages)].map((_, i) => (
            <Pagination.Item
              key={i + 1}
              active={currentPage === i + 1}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </Pagination.Item>
          ))}
          <Pagination.Next
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          />
        </Pagination>
      )}
    </div>
  );
};

export default TreatingDoctorCards;
