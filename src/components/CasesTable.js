// import Table from 'react-bootstrap/Table';
// import React, { useState, useEffect } from 'react';

// const CasesTable = () => {
//   const [cases, setCases] = useState([]);
//   const [patients, setPatients] = useState([]);
//   const [clinicians, setClinicians] = useState([]);

//   const [editingId, setEditingId] = useState(null);

//   const [patientName, setPatientName] = useState("");
//   const [diagnosis, setDiagnosis] = useState("");
//   const [status, setStatus] = useState("");
//   const [priority, setPriority] = useState("");
//   const [assignedTo, setAssignedTo] = useState("");

//   useEffect(() => {
//     const savedCases = JSON.parse(localStorage.getItem("cases")) || [];
//     setCases(savedCases);

//     const savedPatients = JSON.parse(localStorage.getItem("patients")) || [];
//     setPatients(savedPatients);

//     const savedClinicians = JSON.parse(localStorage.getItem("clinicians")) || [];
//     setClinicians(savedClinicians);
//   }, []);

//   const saveToLocalStorage = (data) => {
//     localStorage.setItem("cases", JSON.stringify(data));
//   };

//   const handleAdd = () => {
//     if (!patientName || !diagnosis || !status || !priority || !assignedTo) {
//       alert("Please fill all fields!");
//       return;
//     }

//     if (editingId) {
//       // Editing existing case
//       const updatedList = cases.map(c =>
//         c.id === editingId
//           ? { ...c, patientName, diagnosis, status, priority, assignedTo }
//           : c
//       );
//       setCases(updatedList);
//       saveToLocalStorage(updatedList);
//       setEditingId(null); // reset edit mode
//     } else {
//       // Adding new case
//       const newCase = {
//         id: Date.now(),
//         patientName,
//         diagnosis,
//         status,
//         priority,
//         assignedTo
//       };
//       const updatedList = [...cases, newCase];
//       setCases(updatedList);
//       saveToLocalStorage(updatedList);
//     }

//     // Reset fields
//     setPatientName("");
//     setDiagnosis("");
//     setStatus("");
//     setPriority("");
//     setAssignedTo("");
//   };

//   const handleEdit = (c) => {
//     setPatientName(c.patientName);
//     setDiagnosis(c.diagnosis);
//     setStatus(c.status);
//     setPriority(c.priority);
//     setAssignedTo(c.assignedTo);
//     setEditingId(c.id);
//   };

//   const handleDelete = (id) => {
//     const updatedList = cases.filter(c => c.id !== id);
//     setCases(updatedList);
//     saveToLocalStorage(updatedList);
//   };

//   return (
//     <div>
//       {/* Input Fields */}
//       <div className="fields">
//         <select value={patientName} onChange={(e) => setPatientName(e.target.value)}>
//           <option value="">Select Patient</option>
//           {patients.map((p) => (
//             <option key={p.id} value={p.name}>{p.name}</option>
//           ))}
//         </select>

//         <input
//           type="text"
//           placeholder="Diagnosis"
//           value={diagnosis}
//           onChange={(e) => setDiagnosis(e.target.value)}
//         />

//         <select value={status} onChange={(e) => setStatus(e.target.value)}>
//           <option value="">Select Status</option>
//           <option value="Open">Open</option>
//           <option value="In-Progress">In-Progress</option>
//           <option value="Closed">Closed</option>
//         </select>

//         <select value={priority} onChange={(e) => setPriority(e.target.value)}>
//           <option value="">Select Priority</option>
//           <option value="Low">Low</option>
//           <option value="Medium">Medium</option>
//           <option value="High">High</option>
//         </select>

//         <select value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)}>
//           <option value="">Assign To Clinician</option>
//           {clinicians.map((c) => (
//             <option key={c.id} value={c.name}>{c.name}</option>
//           ))}
//         </select>

//         <button className="add" onClick={handleAdd}>
//           {editingId ? "Update" : "Add"}
//         </button>
//       </div>

//       <h3 className="my-3">Cases List</h3>

//       <Table striped>
//         <thead>
//           <tr>
//             <th>#</th>
//             <th>Patient</th>
//             <th>Diagnosis</th>
//             <th>Status</th>
//             <th>Priority</th>
//             <th>Assigned To</th>
//             <th>Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {cases.length === 0 ? (
//             <tr>
//               <td colSpan="7" style={{ textAlign: "center" }}>No Cases Added</td>
//             </tr>
//           ) : (
//             cases.map((c, index) => (
//               <tr key={c.id}>
//                 <td>{index + 1}</td>
//                 <td>{c.patientName}</td>
//                 <td>{c.diagnosis}</td>
//                 <td>{c.status}</td>
//                 <td>{c.priority}</td>
//                 <td>{c.assignedTo}</td>
//                 <td>
//                   <button className="delete edit mx-2" onClick={() => handleEdit(c)}>
//                     {editingId === c.id ? "Editing..." : "Edit"}
//                   </button>
//                   <button className="delete" onClick={() => handleDelete(c.id)}>
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </Table>
//     </div>
//   );
// };

// export default CasesTable;























import Table from 'react-bootstrap/Table';
import React, { useState, useEffect } from 'react';

const CasesTable = () => {
  const [cases, setCases] = useState([]);
  const [patients, setPatients] = useState([]);
  const [clinicians, setClinicians] = useState([]);

  const [editingId, setEditingId] = useState(null);

  const [patientName, setPatientName] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [assignedTo, setAssignedTo] = useState("");

  const [searchQuery, setSearchQuery] = useState(""); // ⭐ Search state

  useEffect(() => {
    const savedCases = JSON.parse(localStorage.getItem("cases")) || [];
    setCases(savedCases);

    const savedPatients = JSON.parse(localStorage.getItem("patients")) || [];
    setPatients(savedPatients);

    const savedClinicians = JSON.parse(localStorage.getItem("clinicians")) || [];
    setClinicians(savedClinicians);
  }, []);

  const saveToLocalStorage = (data) => {
    localStorage.setItem("cases", JSON.stringify(data));
  };

  const handleAdd = () => {
    if (!patientName || !diagnosis || !status || !priority || !assignedTo) {
      alert("Please fill all fields!");
      return;
    }

    if (editingId) {
      const updatedList = cases.map(c =>
        c.id === editingId
          ? { ...c, patientName, diagnosis, status, priority, assignedTo }
          : c
      );
      setCases(updatedList);
      saveToLocalStorage(updatedList);
      setEditingId(null);
    } else {
      const newCase = {
        id: Date.now(),
        patientName,
        diagnosis,
        status,
        priority,
        assignedTo
      };
      const updatedList = [...cases, newCase];
      setCases(updatedList);
      saveToLocalStorage(updatedList);
    }

    setPatientName("");
    setDiagnosis("");
    setStatus("");
    setPriority("");
    setAssignedTo("");
  };

  const handleEdit = (c) => {
    setPatientName(c.patientName);
    setDiagnosis(c.diagnosis);
    setStatus(c.status);
    setPriority(c.priority);
    setAssignedTo(c.assignedTo);
    setEditingId(c.id);
  };

  const handleDelete = (id) => {
    const updatedList = cases.filter(c => c.id !== id);
    setCases(updatedList);
    saveToLocalStorage(updatedList);
  };

  // ⭐ Filter cases based on search query
  const filteredCases = cases.filter(c =>
    c.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.diagnosis.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.status.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.priority.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.assignedTo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      {/* ⭐ Search Bar */}
      <div className="mb-3">
        <input
          type="text"
          placeholder="Search by Patient, Diagnosis, Status, Priority, or Clinician"
          className="form-control"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Input Fields */}
      <div className="fields mb-3">
        <select value={patientName} onChange={(e) => setPatientName(e.target.value)}>
          <option value="">Select Patient</option>
          {patients.map((p) => (
            <option key={p.id} value={p.name}>{p.name}</option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Diagnosis"
          value={diagnosis}
          onChange={(e) => setDiagnosis(e.target.value)}
        />

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Select Status</option>
          <option value="Open">Open</option>
          <option value="In-Progress">In-Progress</option>
          <option value="Closed">Closed</option>
        </select>

        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="">Select Priority</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <select value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)}>
          <option value="">Assign To Clinician</option>
          {clinicians.map((c) => (
            <option key={c.id} value={c.name}>{c.name}</option>
          ))}
        </select>

        <button className="add" onClick={handleAdd}>
          {editingId ? "Update" : "Add"}
        </button>
      </div>

      <h3 className="my-3">Cases List</h3>

      <Table striped>
        <thead>
          <tr>
            <th>#</th>
            <th>Patient</th>
            <th>Diagnosis</th>
            <th>Status</th>
            <th>Priority</th>
            <th>Assigned To</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredCases.length === 0 ? (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>No Cases Found</td>
            </tr>
          ) : (
            filteredCases.map((c, index) => (
              <tr key={c.id}>
                <td>{index + 1}</td>
                <td>{c.patientName}</td>
                <td>{c.diagnosis}</td>
                <td>{c.status}</td>
                <td>{c.priority}</td>
                <td>{c.assignedTo}</td>
                <td>
                  <button className="delete edit mx-2" onClick={() => handleEdit(c)}>
                    {editingId === c.id ? "Editing..." : "Edit"}
                  </button>
                  <button className="delete" onClick={() => handleDelete(c.id)}>
                    Delete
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

export default CasesTable;

