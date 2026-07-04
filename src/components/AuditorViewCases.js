import React, { useEffect, useState } from "react";
import { FaUserAlt, FaProcedures, FaSearch } from "react-icons/fa";
import Table from "react-bootstrap/Table";
import Pagination from "react-bootstrap/Pagination";

const AuditorViewCases = () => {
  const [cases, setCases] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState(""); // ⭐ search state
  const casesPerPage = 5;

  useEffect(() => {
    setCases(JSON.parse(localStorage.getItem("cases")) || []);
  }, []);

  // ⭐ Filter cases based on search
  const filteredCases = cases.filter((c) =>
    c.patientName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.diagnosis?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.status?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.priority?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.assignedTo?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Pagination logic (after filtering)
  const totalPages = Math.ceil(filteredCases.length / casesPerPage);
  const indexOfLast = currentPage * casesPerPage;
  const indexOfFirst = indexOfLast - casesPerPage;
  const currentCases = filteredCases.slice(indexOfFirst, indexOfLast);

  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case "Open":
        return { backgroundColor: "#5bc0de", color: "#fff", padding: "4px 10px", borderRadius: "8px" };
      case "In-Progress":
        return { backgroundColor: "#f0ad4e", color: "#fff", padding: "4px 10px", borderRadius: "8px" };
      case "Closed":
        return { backgroundColor: "#5cb85c", color: "#fff", padding: "4px 10px", borderRadius: "8px" };
      default:
        return {};
    }
  };

  return (
    <div>
      <h2 className="mb-4 text-center"> Cases List</h2>

      {/* ⭐ Search Bar */}
      <div className="mb-3" style={{ maxWidth: "100vw", margin: "0 auto" }}>
        <div style={{ position: "relative" }}>
          <FaSearch style={{ position: "absolute", top: "12px", left: "10px", color: "#999" }} />
          <input
            type="text"
            className="form-control ps-5"
            placeholder="Search cases..."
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
              <FaUserAlt className="me-1" /> Patient
            </th>
            <th>
              <FaProcedures className="me-1" /> Diagnosis
            </th>
            <th>Status</th>
            <th>Priority</th>
            <th>Assigned To</th>
          </tr>
        </thead>

        <tbody>
          {currentCases.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ textAlign: "center", padding: "20px" }}>
                No cases found
              </td>
            </tr>
          ) : (
            currentCases.map((c, index) => (
              <tr key={c.id} style={{ textAlign: "center" }}>
                <td>{indexOfFirst + index + 1}</td>
                <td>{c.patientName}</td>
                <td>{c.diagnosis}</td>
                <td>
                  <span style={getStatusBadgeStyle(c.status)}>{c.status}</span>
                </td>
                <td>{c.priority}</td>
                <td>{c.assignedTo}</td>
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

export default AuditorViewCases;
