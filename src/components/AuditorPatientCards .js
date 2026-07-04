import React, { useEffect, useState } from 'react';
import Table from 'react-bootstrap/Table';
import Pagination from 'react-bootstrap/Pagination';
import { FaSearch } from "react-icons/fa";

const AuditorPatientList = () => {
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState(""); // ⭐ search state
  const rowsPerPage = 4;

  useEffect(() => {
    setPatients(JSON.parse(localStorage.getItem("patients")) || []);
    setAppointments(JSON.parse(localStorage.getItem("newAppointments")) || []);
  }, []);

  const getDoctorForPatient = (patientName) => {
    if (!patientName || appointments.length === 0) return "No doctor assigned";

    const patientAppointments = appointments.filter(
      app =>
        app.patientName?.trim().toLowerCase() ===
        patientName?.trim().toLowerCase()
    );

    if (patientAppointments.length === 0) return "No doctor assigned";

    const uniqueDoctors = [
      ...new Set(patientAppointments.map(app => app.doctorName).filter(Boolean))
    ];
    return uniqueDoctors.join(", ");
  };

  const getNextAppointment = (patientName) => {
    const patientApps = appointments.filter(app => app.patientName === patientName);
    if (patientApps.length === 0) return "No appointment scheduled";
    const latest = patientApps[patientApps.length - 1];
    return `${latest.date} at ${latest.time}`;
  };

  // ⭐ Filter patients
  const filteredPatients = patients.filter((p) =>
    p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.disease?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.gender?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    getDoctorForPatient(p.name)
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  // Pagination after filtering
  const totalPages = Math.ceil(filteredPatients.length / rowsPerPage);
  const indexOfLast = currentPage * rowsPerPage;
  const indexOfFirst = indexOfLast - rowsPerPage;
  const currentPatients = filteredPatients.slice(indexOfFirst, indexOfLast);

  return (
    <div>
      <h3 className="my-3 text-center">Upcoming Appointments</h3>

      {/* ⭐ Search Bar */}
      <div className="mb-3" style={{ maxWidth: "100vw", margin: "0 auto" }}>
        <div style={{ position: "relative" }}>
          <FaSearch
            style={{ position: "absolute", top: "12px", left: "10px", color: "#999" }}
          />
          <input
            type="text"
            className="form-control ps-5"
            placeholder="Search patients, doctors, condition..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1); // reset page on search
            }}
          />
        </div>
      </div>

      <Table striped bordered hover responsive>
        <thead style={{ backgroundColor: "#f5f5f5" }}>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Condition</th>
            <th>Treating Doctor</th>
            <th>Next Appointment</th>
          </tr>
        </thead>
        <tbody>
          {currentPatients.length === 0 ? (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>
                No patients found.
              </td>
            </tr>
          ) : (
            currentPatients.map((p, index) => (
              <tr key={p.id}>
                <td>{indexOfFirst + index + 1}</td>
                <td>{p.name}</td>
                <td>{p.age}</td>
                <td>{p.gender}</td>
                <td>{p.disease}</td>
                <td>{getDoctorForPatient(p.name)}</td>
                <td>{getNextAppointment(p.name)}</td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination className="mt-3 justify-content-center">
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

export default AuditorPatientList;
