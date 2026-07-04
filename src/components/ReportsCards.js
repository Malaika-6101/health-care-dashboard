// import React, { useEffect, useState } from "react";
// import { FaUserAlt, FaStethoscope, FaFileMedical, FaCalendarAlt } from "react-icons/fa";
// import Pagination from "react-bootstrap/Pagination";

// const ReportsCards = () => {
//   const [reports, setReports] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const reportsPerPage = 5;

//   useEffect(() => {
//     const savedReports = JSON.parse(localStorage.getItem("reports")) || [];
//     setReports(savedReports);
//   }, []);

//   const totalPages = Math.ceil(reports.length / reportsPerPage);

//   const indexOfLastReport = currentPage * reportsPerPage;
//   const indexOfFirstReport = indexOfLastReport - reportsPerPage;
//   const currentReports = reports.slice(indexOfFirstReport, indexOfLastReport);

//   const getStatusBadgeStyle = (status) => {
//     switch (status) {
//       case "Draft":
//         return { backgroundColor: "#f0ad4e", color: "#fff", padding: "3px 8px", borderRadius: "6px" };
//       case "Final":
//         return { backgroundColor: "#5cb85c", color: "#fff", padding: "3px 8px", borderRadius: "6px" };
//       case "Reviewed":
//         return { backgroundColor: "#0275d8", color: "#fff", padding: "3px 8px", borderRadius: "6px" };
//       default:
//         return {};
//     }
//   };

//   const cardStyle = {
//     flex: "1 1 300px",
//     padding: "20px",
//     borderRadius: "12px",
//     boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//     backgroundColor: "#fff",
//     display: "flex",
//     flexDirection: "column",
//     gap: "8px",
//   };

//   return (
//     <div>
//       <h2 className="mb-4">Reports List</h2>
//       {currentReports.length === 0 ? (
//         <p>No reports available.</p>
//       ) : (
//         <>
//           <div className="d-flex flex-wrap gap-3 justify-content-start">
//             {currentReports.map((r, index) => (
//               <div key={r.id} style={cardStyle}>
//                 <h5>
//                   <FaFileMedical className="me-2" /> Report #{indexOfFirstReport + index + 1}
//                 </h5>
//                 <p>
//                   <FaUserAlt className="me-2" />
//                   <strong>Patient:</strong> {r.patientName}
//                 </p>
//                 <p>
//                   <FaStethoscope className="me-2" />
//                   <strong>Clinician:</strong> {r.clinicianName}
//                 </p>
//                 <p>
//                   <FaCalendarAlt className="me-2" />
//                   <strong>Date:</strong> {r.date}
//                 </p>
//                 <p>
//                   <strong>Findings:</strong> {r.findings}
//                 </p>
//                 <p>
//                   <strong>Status:</strong>{" "}
//                   <span style={getStatusBadgeStyle(r.status)}>{r.status}</span>
//                 </p>
//                 {r.notes && (
//                   <p>
//                     <strong>Notes:</strong> {r.notes}
//                   </p>
//                 )}
//               </div>
//             ))}
//           </div>

//           {/* Pagination */}
//           {totalPages > 1 && (
//             <Pagination className="mt-4">
//               <Pagination.Prev
//                 onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
//                 disabled={currentPage === 1}
//               />
//               {[...Array(totalPages)].map((_, i) => (
//                 <Pagination.Item
//                   key={i + 1}
//                   active={currentPage === i + 1}
//                   onClick={() => setCurrentPage(i + 1)}
//                 >
//                   {i + 1}
//                 </Pagination.Item>
//               ))}
//               <Pagination.Next
//                 onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
//                 disabled={currentPage === totalPages}
//               />
//             </Pagination>
//           )}
//         </>
//       )}
//     </div>
//   );
// };

// export default ReportsCards;
































import React, { useEffect, useState } from "react";
import { FaUserAlt, FaStethoscope, FaFileMedical, FaCalendarAlt, FaDownload } from "react-icons/fa";
import Pagination from "react-bootstrap/Pagination";

const ReportsCards = () => {
  const [reports, setReports] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const reportsPerPage = 5;

  useEffect(() => {
    const savedReports = JSON.parse(localStorage.getItem("reports")) || [];
    setReports(savedReports);
  }, []);

  const totalPages = Math.ceil(reports.length / reportsPerPage);
  const indexOfLastReport = currentPage * reportsPerPage;
  const indexOfFirstReport = indexOfLastReport - reportsPerPage;
  const currentReports = reports.slice(indexOfFirstReport, indexOfLastReport);

  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case "Draft":
        return { backgroundColor: "#f0ad4e", color: "#fff", padding: "3px 8px", borderRadius: "6px" };
      case "Final":
        return { backgroundColor: "#5cb85c", color: "#fff", padding: "3px 8px", borderRadius: "6px" };
      case "Reviewed":
        return { backgroundColor: "#0275d8", color: "#fff", padding: "3px 8px", borderRadius: "6px" };
      default:
        return {};
    }
  };

  const cardStyle = {
    flex: "1 1 300px",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    backgroundColor: "#fff",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  };

  // ⭐ Download all patients CSV
  const downloadAllPatientsCSV = () => {
    const patients = JSON.parse(localStorage.getItem("patients")) || [];
    if (patients.length === 0) return alert("No patients found to download.");

    const header = ["ID", "Name", "Age", "Gender", "Condition"];
    const rows = patients.map(p => [p.id, p.name, p.age, p.gender, p.disease]);
    const csvContent = [header, ...rows].map(e => e.join(",")).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "all_patients.csv";
    link.click();
  };

  // ⭐ Download single patient CSV
  const downloadSinglePatientCSV = (patient) => {
    const header = ["ID", "Name", "Age", "Gender", "Condition"];
    const row = [patient.id, patient.name, patient.age, patient.gender, patient.disease];
    const csvContent = [header.join(","), row.join(",")].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `patient_${patient.id}.csv`;
    link.click();
  };

  return (
    <div>
      <h2 className="mb-3">Reports List</h2>

      {/* ⭐ Download all patients CSV */}
      <button
        className="btn btn-primary mb-3"
        onClick={downloadAllPatientsCSV}
      >
        <FaDownload className="me-2" /> Download All Patients CSV
      </button>

      {currentReports.length === 0 ? (
        <p>No reports available.</p>
      ) : (
        <>
          <div className="d-flex flex-wrap gap-3 justify-content-start">
            {currentReports.map((r, index) => (
              <div key={r.id} style={cardStyle}>
                <h5>
                  <FaFileMedical className="me-2" /> Report #{indexOfFirstReport + index + 1}
                </h5>
                <p>
                  <FaUserAlt className="me-2" />
                  <strong>Patient:</strong> {r.patientName}{" "}
                  {/* ⭐ Individual download button */}
                  <button
                    className="btn btn-sm btn-outline-secondary ms-2"
                    onClick={() => downloadSinglePatientCSV({id: r.id, name: r.patientName, age: r.age, gender: r.gender, disease: r.findings})}
                  >
                    <FaDownload /> CSV
                  </button>
                </p>
                <p>
                  <FaStethoscope className="me-2" />
                  <strong>Clinician:</strong> {r.clinicianName}
                </p>
                <p>
                  <FaCalendarAlt className="me-2" />
                  <strong>Date:</strong> {r.date}
                </p>
                <p>
                  <strong>Findings:</strong> {r.findings}
                </p>
                <p>
                  <strong>Status:</strong>{" "}
                  <span style={getStatusBadgeStyle(r.status)}>{r.status}</span>
                </p>
                {r.notes && (
                  <p>
                    <strong>Notes:</strong> {r.notes}
                  </p>
                )}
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

export default ReportsCards;

