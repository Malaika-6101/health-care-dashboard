import React, { useEffect, useState } from "react";
import { FaUserAlt, FaProcedures } from "react-icons/fa";
import Pagination from "react-bootstrap/Pagination";

const CasesCards = ({ userRole }) => {
  const [cases, setCases] = useState([]);
  const [patients, setPatients] = useState([]);
  const [clinicians, setClinicians] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const casesPerPage = 5;

  useEffect(() => {
    setCases(JSON.parse(localStorage.getItem("cases")) || []);
    setPatients(JSON.parse(localStorage.getItem("patients")) || []);
    setClinicians(JSON.parse(localStorage.getItem("clinicians")) || []);
  }, []);

  const saveToLocalStorage = (data) => {
    localStorage.setItem("cases", JSON.stringify(data));
    setCases(data);
  };

  const handleUpdate = (id, field, value) => {
    const updated = cases.map((c) =>
      c.id === id ? { ...c, [field]: value } : c
    );
    saveToLocalStorage(updated);
  };

  const totalPages = Math.ceil(cases.length / casesPerPage);
  const indexOfLast = currentPage * casesPerPage;
  const indexOfFirst = indexOfLast - casesPerPage;
  const currentCases = cases.slice(indexOfFirst, indexOfLast);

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

  const cardStyle = {
    flex: "1 1 300px",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
    backgroundColor: "#fff",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    transition: "transform 0.2s, box-shadow 0.2s",
    cursor: "pointer",
  };

  return (
    <div>
      <h2 className="mb-4">Cases List</h2>
      {currentCases.length === 0 ? (
        <p>No cases available.</p>
      ) : (
        <>
          <div className="d-flex flex-wrap gap-3 justify-content-start">
            {currentCases.map((c, index) => (
              <div
                key={c.id}
                style={cardStyle}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.15)";
                }}
              >
                <h5>
                  <FaUserAlt className="me-2" />
                  Patient:
                  {userRole === "clinician" ? (
                    <select
                      value={c.patientName}
                      onChange={(e) =>
                        handleUpdate(c.id, "patientName", e.target.value)
                      }
                    >
                      {patients.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <span className="ms-2">{c.patientName}</span>
                  )}
                </h5>

                <p>
                  <FaProcedures className="me-2" />
                  Diagnosis:
                  {userRole === "clinician" ? (
                    <input
                      type="text"
                      value={c.diagnosis}
                      onChange={(e) =>
                        handleUpdate(c.id, "diagnosis", e.target.value)
                      }
                    />
                  ) : (
                    <span className="ms-2">{c.diagnosis}</span>
                  )}
                </p>

                <p>
                  Status: <span style={getStatusBadgeStyle(c.status)}>{c.status}</span>
                </p>

                <p>
                  Priority:
                  {userRole === "clinician" ? (
                    <select
                      value={c.priority}
                      onChange={(e) =>
                        handleUpdate(c.id, "priority", e.target.value)
                      }
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                  ) : (
                    <span className="ms-2">{c.priority}</span>
                  )}
                </p>

                <p>
                  Assigned To:
                  {userRole === "clinician" ? (
                    <select
                      value={c.assignedTo}
                      onChange={(e) =>
                        handleUpdate(c.id, "assignedTo", e.target.value)
                      }
                    >
                      {clinicians.map((cl) => (
                        <option key={cl.id} value={cl.name}>
                          {cl.name}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <span className="ms-2">{c.assignedTo}</span>
                  )}
                </p>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination className="mt-4">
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
        </>
      )}
    </div>
  );
};

export default CasesCards;
