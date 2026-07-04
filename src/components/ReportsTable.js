// import Table from 'react-bootstrap/Table';
// import React, { useState, useEffect } from 'react';

// const ReportsTable = () => {
//   const [patients, setPatients] = useState([]);
//   const [clinicians, setClinicians] = useState([]);
//   const [reports, setReports] = useState([]);

//   const [patientName, setPatientName] = useState("");
//   const [clinicianName, setClinicianName] = useState("");
//   const [findings, setFindings] = useState("");
//   const [status, setStatus] = useState("");
//   const [notes, setNotes] = useState("");

//   const [editingId, setEditingId] = useState(null); // ⭐ Track editing report

//   useEffect(() => {
//     const savedReports = JSON.parse(localStorage.getItem("reports")) || [];
//     setReports(savedReports);

//     const savedPatients = JSON.parse(localStorage.getItem("patients")) || [];
//     setPatients(savedPatients);

//     const savedClinicians = JSON.parse(localStorage.getItem("clinicians")) || [];
//     setClinicians(savedClinicians);
//   }, []);

//   const saveToLocalStorage = (data) => {
//     localStorage.setItem("reports", JSON.stringify(data));
//   };

//   const handleAddOrUpdate = () => {
//     if (!patientName || !clinicianName || !findings || !status) {
//       alert("Please fill all required fields!");
//       return;
//     }

//     if (editingId) {
//       // ⭐ Update existing report
//       const updatedList = reports.map((r) =>
//         r.id === editingId
//           ? { ...r, patientName, clinicianName, findings, status, notes }
//           : r
//       );
//       setReports(updatedList);
//       saveToLocalStorage(updatedList);
//       setEditingId(null);
//     } else {
//       // ⭐ Add new report
//       const newReport = {
//         id: Date.now(),
//         patientName,
//         clinicianName,
//         findings,
//         status,
//         notes,
//         date: new Date().toLocaleDateString(),
//       };
//       const updatedList = [...reports, newReport];
//       setReports(updatedList);
//       saveToLocalStorage(updatedList);
//     }

//     setPatientName("");
//     setClinicianName("");
//     setFindings("");
//     setStatus("");
//     setNotes("");
//   };

//   const handleEdit = (report) => {
//     setEditingId(report.id);
//     setPatientName(report.patientName);
//     setClinicianName(report.clinicianName);
//     setFindings(report.findings);
//     setStatus(report.status);
//     setNotes(report.notes);
//   };

//   const handleDelete = (id) => {
//     const updatedList = reports.filter((r) => r.id !== id);
//     setReports(updatedList);
//     saveToLocalStorage(updatedList);
//   };

//   const downloadSingleCSV = (report) => {
//     const header = ["ID", "Patient Name", "Clinician Name", "Date", "Findings", "Status", "Notes"];
//     const row = [report.id, report.patientName, report.clinicianName, report.date, report.findings, report.status, report.notes];
//     const csvContent = header.join(",") + "\n" + row.join(",");
//     const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
//     const url = URL.createObjectURL(blob);
//     const link = document.createElement("a");
//     link.href = url;
//     link.download = `report_${report.id}.csv`;
//     link.click();
//   };

//   return (
//     <div>
//       <div className="fields">
//         <select value={patientName} onChange={(e) => setPatientName(e.target.value)}>
//           <option value="">Select Patient</option>
//           {patients.map((p) => <option key={p.id} value={p.name}>{p.name}</option>)}
//         </select>

//         <select value={clinicianName} onChange={(e) => setClinicianName(e.target.value)}>
//           <option value="">Select Clinician</option>
//           {clinicians.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
//         </select>

//         <input type="text" placeholder="Findings / Diagnosis" value={findings} onChange={(e) => setFindings(e.target.value)} />
//         <select value={status} onChange={(e) => setStatus(e.target.value)}>
//           <option value="">Select Status</option>
//           <option value="Draft">Draft</option>
//           <option value="Final">Final</option>
//           <option value="Reviewed">Reviewed</option>
//         </select>
//         <input type="text" placeholder="Notes (optional)" value={notes} onChange={(e) => setNotes(e.target.value)} />

//         <button className="add" onClick={handleAddOrUpdate}>
//           {editingId ? "Update" : "Add"}
//         </button>
//       </div>

//       <h3 className="my-3">Reports List</h3>
//       <Table striped>
//         <thead>
//           <tr>
//             <th>#</th>
//             <th>Patient</th>
//             <th>Clinician</th>
//             <th>Date</th>
//             <th>Findings</th>
//             <th>Status</th>
//             <th>Notes</th>
//             <th>CSV</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {reports.length === 0 ? (
//             <tr>
//               <td colSpan="9" style={{ textAlign: "center" }}>No Reports Added</td>
//             </tr>
//           ) : (
//             reports.map((r, index) => (
//               <tr key={r.id}>
//                 <td>{index + 1}</td>
//                 <td>{r.patientName}</td>
//                 <td>{r.clinicianName}</td>
//                 <td>{r.date}</td>
//                 <td>{r.findings}</td>
//                 <td>{r.status}</td>
//                 <td>{r.notes}</td>

//                 <td>
//                   <button className="csv-btn fst-italic" onClick={() => downloadSingleCSV(r)}>CSV</button>
//                 </td>

//                 <td>
//                   <button className="delete-rep edit fst-italic" onClick={() => handleEdit(r)}>Edit</button>
//                   <button className="delete-rep fst-italic" onClick={() => handleDelete(r.id)}>Delete</button>
//                 </td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </Table>
//     </div>
//   );
// };

// export default ReportsTable;






















import Table from 'react-bootstrap/Table';
import React, { useState, useEffect } from 'react';

const ReportsTable = () => {
  const [patients, setPatients] = useState([]);
  const [clinicians, setClinicians] = useState([]);
  const [reports, setReports] = useState([]);

  const [patientName, setPatientName] = useState("");
  const [clinicianName, setClinicianName] = useState("");
  const [findings, setFindings] = useState("");
  const [status, setStatus] = useState("");
  const [notes, setNotes] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [searchQuery, setSearchQuery] = useState(""); // ⭐ search state

  useEffect(() => {
    const savedReports = JSON.parse(localStorage.getItem("reports")) || [];
    setReports(savedReports);

    const savedPatients = JSON.parse(localStorage.getItem("patients")) || [];
    setPatients(savedPatients);

    const savedClinicians = JSON.parse(localStorage.getItem("clinicians")) || [];
    setClinicians(savedClinicians);
  }, []);

  const saveToLocalStorage = (data) => {
    localStorage.setItem("reports", JSON.stringify(data));
  };

  const handleAddOrUpdate = () => {
    if (!patientName || !clinicianName || !findings || !status) {
      alert("Please fill all required fields!");
      return;
    }

    if (editingId) {
      const updatedList = reports.map((r) =>
        r.id === editingId ? { ...r, patientName, clinicianName, findings, status, notes } : r
      );
      setReports(updatedList);
      saveToLocalStorage(updatedList);
      setEditingId(null);
    } else {
      const newReport = {
        id: Date.now(),
        patientName,
        clinicianName,
        findings,
        status,
        notes,
        date: new Date().toLocaleDateString(),
      };
      const updatedList = [...reports, newReport];
      setReports(updatedList);
      saveToLocalStorage(updatedList);
    }

    setPatientName("");
    setClinicianName("");
    setFindings("");
    setStatus("");
    setNotes("");
  };

  const handleEdit = (report) => {
    setEditingId(report.id);
    setPatientName(report.patientName);
    setClinicianName(report.clinicianName);
    setFindings(report.findings);
    setStatus(report.status);
    setNotes(report.notes);
  };

  const handleDelete = (id) => {
    const updatedList = reports.filter((r) => r.id !== id);
    setReports(updatedList);
    saveToLocalStorage(updatedList);
  };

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

  // ⭐ Filter reports by search query
  const filteredReports = reports.filter(r =>
    r.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.clinicianName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.findings.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      {/* ⭐ Search Bar */}
      <div className="mb-3">
        <input
          type="text"
          placeholder="Search by Patient, Clinician, Findings, or Status"
          className="form-control"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="fields">
        <select value={patientName} onChange={(e) => setPatientName(e.target.value)}>
          <option value="">Select Patient</option>
          {patients.map((p) => <option key={p.id} value={p.name}>{p.name}</option>)}
        </select>

        <select value={clinicianName} onChange={(e) => setClinicianName(e.target.value)}>
          <option value="">Select Clinician</option>
          {clinicians.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
        </select>

        <input type="text" placeholder="Findings / Diagnosis" value={findings} onChange={(e) => setFindings(e.target.value)} />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Select Status</option>
          <option value="Draft">Draft</option>
          <option value="Final">Final</option>
          <option value="Reviewed">Reviewed</option>
        </select>
        <input type="text" placeholder="Notes (optional)" value={notes} onChange={(e) => setNotes(e.target.value)} />

        <button className="add" onClick={handleAddOrUpdate}>
          {editingId ? "Update" : "Add"}
        </button>
      </div>

      <h3 className="my-3">Reports List</h3>
      <Table striped>
        <thead>
          <tr>
            <th>#</th>
            <th>Patient</th>
            <th>Clinician</th>
            <th>Date</th>
            <th>Findings</th>
            <th>Status</th>
            <th>Notes</th>
            <th>CSV</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredReports.length === 0 ? (
            <tr>
              <td colSpan="9" style={{ textAlign: "center" }}>No Reports Found</td>
            </tr>
          ) : (
            filteredReports.map((r, index) => (
              <tr key={r.id}>
                <td>{index + 1}</td>
                <td>{r.patientName}</td>
                <td>{r.clinicianName}</td>
                <td>{r.date}</td>
                <td>{r.findings}</td>
                <td>{r.status}</td>
                <td>{r.notes}</td>
                <td>
                  <button className="csv-btn fst-italic" onClick={() => downloadSingleCSV(r)}>CSV</button>
                </td>
                <td>
                  <button className="delete-rep edit fst-italic" onClick={() => handleEdit(r)}>Edit</button>
                  <button className="delete-rep fst-italic" onClick={() => handleDelete(r.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </div>
  );
};

export default ReportsTable;

