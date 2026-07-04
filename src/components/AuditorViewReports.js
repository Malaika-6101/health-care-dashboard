import React, { useEffect, useState } from "react";
import Table from "react-bootstrap/Table";

const AuditorViewReports = () => {
  const [reports, setReports] = useState([]);
  const [searchQuery, setSearchQuery] = useState(""); // ⭐ search

  useEffect(() => {
    const savedReports = JSON.parse(localStorage.getItem("reports")) || [];
    setReports(savedReports);
  }, []);

  // ⭐ Filter reports based on search
  const filteredReports = reports.filter((r) =>
    r.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.clinicianName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.findings.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const downloadSingleCSV = (report) => {
    const header = ["ID", "Patient Name", "Clinician Name", "Date", "Findings", "Status", "Notes"];
    const row = [report.id, report.patientName, report.clinicianName, report.date, report.findings, report.status, report.notes];
    const csvContent = header.join(",") + "\n" + row.join(",");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `report_${report.id}.csv`;
    link.click();
  };

  return (
    <div>
      <h2 className="mb-4 text-center"> Reports</h2>

    
      <div className="mb-3">
        <input
          type="text"
          placeholder="Search by Patient, Clinician, Findings, or Status"
          className="form-control"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <Table striped bordered hover responsive>
        <thead style={{ backgroundColor: "#007bff", color: "#fff", textAlign: "center" }}>
          <tr>
            <th>#</th>
            <th>Patient</th>
            <th>Clinician</th>
            <th>Date</th>
            <th>Findings</th>
            <th>Status</th>
            <th>Notes</th>
            <th>CSV</th>
          </tr>
        </thead>
        <tbody>
          {filteredReports.length === 0 ? (
            <tr>
              <td colSpan="8" style={{ textAlign: "center", padding: "20px" }}>
                No Reports Found
              </td>
            </tr>
          ) : (
            filteredReports.map((r, index) => (
              <tr key={r.id} style={{ textAlign: "center" }}>
                <td>{index + 1}</td>
                <td>{r.patientName}</td>
                <td>{r.clinicianName}</td>
                <td>{r.date}</td>
                <td>{r.findings}</td>
                <td>{r.status}</td>
                <td>{r.notes}</td>
                <td>
                  <button
                    style={{
                      backgroundColor: "#28a745",
                      color: "#fff",
                      border: "none",
                      borderRadius: "5px",
                      padding: "5px 10px",
                      cursor: "pointer",
                    }}
                    onClick={() => downloadSingleCSV(r)}
                  >
                    CSV
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </div>
  );
};

export default AuditorViewReports;
