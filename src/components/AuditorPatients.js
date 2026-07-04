import React, { useEffect, useState } from "react";
import { FaUserAlt, FaBirthdayCake, FaProcedures, FaVenusMars, FaSearch } from "react-icons/fa";
import Table from "react-bootstrap/Table";
import Pagination from "react-bootstrap/Pagination";

const AuditorPatientList = () => {
  const [patients, setPatients] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState(""); // ⭐ search state
  const patientsPerPage = 5;

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("patients")) || [];
    setPatients(saved);
  }, []);

  // ⭐ Filter patients based on search
  const filteredPatients = patients.filter((p) =>
    p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.disease?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.gender?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    String(p.age).includes(searchQuery)
  );

  // Pagination logic (after filtering)
  const totalPages = Math.ceil(filteredPatients.length / patientsPerPage);
  const indexOfLastPatient = currentPage * patientsPerPage;
  const indexOfFirstPatient = indexOfLastPatient - patientsPerPage;
  const currentPatients = filteredPatients.slice(indexOfFirstPatient, indexOfLastPatient);

  const getGenderStyle = (gender) => {
    switch (gender) {
      case "Male":
        return { color: "#1e90ff", fontWeight: "bold" };
      case "Female":
        return { color: "#ff69b4", fontWeight: "bold" };
      case "Other":
        return { color: "#9b59b6", fontWeight: "bold" };
      default:
        return {};
    }
  };

  return (
    <div>
      <h2 className="mb-4 text-center"> Patients List</h2>

      {/* ⭐ Search Bar */}
      <div className="mb-3" style={{ maxWidth: "100vw", margin: "0 auto" }}>
        <div style={{ position: "relative" }}>
          <FaSearch
            style={{ position: "absolute", top: "12px", left: "10px", color: "#999"  }}
          />
          <input
            type="text"
            className="form-control ps-5"
            placeholder="Search patients..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1); // reset page on search
            }}
          />
        </div>
      </div>

      <Table striped bordered hover responsive>
        <thead style={{ backgroundColor: "#007bff", color: "#fff", textAlign: "center" }}>
          <tr>
            <th>#</th>
            <th>
              <FaUserAlt className="me-1" /> Name
            </th>
            <th>
              <FaBirthdayCake className="me-1" /> Age
            </th>
            <th>
              <FaProcedures className="me-1" /> Condition
            </th>
            <th>
              <FaVenusMars className="me-1" /> Gender
            </th>
          </tr>
        </thead>

        <tbody>
          {currentPatients.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center", padding: "20px" }}>
                No patients found
              </td>
            </tr>
          ) : (
            currentPatients.map((p, index) => (
              <tr key={p.id} style={{ textAlign: "center" }}>
                <td>{indexOfFirstPatient + index + 1}</td>
                <td>{p.name}</td>
                <td>{p.age}</td>
                <td>{p.disease}</td>
                <td style={getGenderStyle(p.gender)}>{p.gender}</td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination className="mt-4 justify-content-center">
          <Pagination.Prev
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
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
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          />
        </Pagination>
      )}
    </div>
  );
};

export default AuditorPatientList;
