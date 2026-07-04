// import React, { useState, useEffect } from "react";
// import Table from "react-bootstrap/Table";

// const NewAppointmentsTable = () => {
//   const [appointments, setAppointments] = useState([]);
//   const [patientName, setPatientName] = useState("");
//   const [doctorName, setDoctorName] = useState("");
//   const [date, setDate] = useState("");
//   const [time, setTime] = useState("");
//   const [reason, setReason] = useState("");

//   const [patientsList, setPatientsList] = useState([]);
//   const [doctorsList, setDoctorsList] = useState([]);

//   const [editingId, setEditingId] = useState(null); // ⭐ For editing

//   useEffect(() => {
//     const savedAppointments = JSON.parse(localStorage.getItem("newAppointments")) || [];
//     setAppointments(savedAppointments);

//     const savedPatients = JSON.parse(localStorage.getItem("patients")) || [];
//     setPatientsList(savedPatients);

//     const savedDoctors = JSON.parse(localStorage.getItem("clinicians")) || [];
//     setDoctorsList(savedDoctors);
//   }, []);

//   const saveToLS = (data) => {
//     localStorage.setItem("newAppointments", JSON.stringify(data));
//   };

//   const handleAdd = () => {
//     if (!patientName || !doctorName || !date || !time || !reason) {
//       alert("Please fill all fields!");
//       return;
//     }

//     if (editingId) {
//       // Editing existing appointment
//       const updatedList = appointments.map((a) =>
//         a.id === editingId ? { ...a, patientName, doctorName, date, time, reason } : a
//       );
//       setAppointments(updatedList);
//       saveToLS(updatedList);
//       setEditingId(null);
//     } else {
//       // Adding new appointment
//       const newAppointment = {
//         id: Date.now(),
//         patientName,
//         doctorName,
//         date,
//         time,
//         reason,
//         status: "Scheduled",
//       };
//       const updatedList = [...appointments, newAppointment];
//       setAppointments(updatedList);
//       saveToLS(updatedList);
//     }

//     // Reset fields
//     setPatientName("");
//     setDoctorName("");
//     setDate("");
//     setTime("");
//     setReason("");
//   };

//   const handleEdit = (a) => {
//     setPatientName(a.patientName);
//     setDoctorName(a.doctorName);
//     setDate(a.date);
//     setTime(a.time);
//     setReason(a.reason);
//     setEditingId(a.id);
//   };

//   const handleDelete = (id) => {
//     const updatedList = appointments.filter((a) => a.id !== id);
//     setAppointments(updatedList);
//     saveToLS(updatedList);
//   };

//   return (
//     <div>
//       <h3 className="my-3">New Appointments</h3>

//       <div className="fields">
//         <select value={patientName} onChange={(e) => setPatientName(e.target.value)}>
//           <option value="">Select Patient</option>
//           {patientsList.map((p) => (
//             <option key={p.id} value={p.name}>{p.name}</option>
//           ))}
//         </select>

//         <select value={doctorName} onChange={(e) => setDoctorName(e.target.value)}>
//           <option value="">Select Doctor</option>
//           {doctorsList.map((d) => (
//             <option key={d.id} value={d.name}>{d.name}</option>
//           ))}
//         </select>

//         <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
//         <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
//         <input type="text" placeholder="Reason" value={reason} onChange={(e) => setReason(e.target.value)} />

//         <button className="add" onClick={handleAdd}>
//           {editingId ? "Update" : "Add"}
//         </button>
//       </div>

//       <Table striped className="mt-3">
//         <thead>
//           <tr>
//             <th>#</th>
//             <th>Patient</th>
//             <th>Doctor</th>
//             <th>Date</th>
//             <th>Time</th>
//             <th>Reason</th>
//             <th>Status</th>
//             <th>Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {appointments.length === 0 ? (
//             <tr>
//               <td colSpan="8" style={{ textAlign: "center" }}>
//                 No Appointments Scheduled
//               </td>
//             </tr>
//           ) : (
//             appointments.map((a, index) => (
//               <tr key={a.id}>
//                 <td>{index + 1}</td>
//                 <td>{a.patientName}</td>
//                 <td>{a.doctorName}</td>
//                 <td>{a.date}</td>
//                 <td>{a.time}</td>
//                 <td>{a.reason}</td>
//                 <td>{a.status}</td>
//                 <td>
//                   <button className="delete edit mx-2" onClick={() => handleEdit(a)}>Edit</button>
//                   <button className="delete" onClick={() => handleDelete(a.id)}>Del</button>
//                 </td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </Table>
//     </div>
//   );
// };

// export default NewAppointmentsTable;





























import React, { useState, useEffect } from "react";
import Table from "react-bootstrap/Table";

const NewAppointmentsTable = () => {
  const [appointments, setAppointments] = useState([]);
  const [patientName, setPatientName] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");

  const [patientsList, setPatientsList] = useState([]);
  const [doctorsList, setDoctorsList] = useState([]);

  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState(""); // ⭐ search state

  useEffect(() => {
    const savedAppointments = JSON.parse(localStorage.getItem("newAppointments")) || [];
    setAppointments(savedAppointments);

    const savedPatients = JSON.parse(localStorage.getItem("patients")) || [];
    setPatientsList(savedPatients);

    const savedDoctors = JSON.parse(localStorage.getItem("clinicians")) || [];
    setDoctorsList(savedDoctors);
  }, []);

  const saveToLS = (data) => {
    localStorage.setItem("newAppointments", JSON.stringify(data));
  };

  const handleAdd = () => {
    if (!patientName || !doctorName || !date || !time || !reason) {
      alert("Please fill all fields!");
      return;
    }

    if (editingId) {
      const updatedList = appointments.map((a) =>
        a.id === editingId ? { ...a, patientName, doctorName, date, time, reason } : a
      );
      setAppointments(updatedList);
      saveToLS(updatedList);
      setEditingId(null);
    } else {
      const newAppointment = {
        id: Date.now(),
        patientName,
        doctorName,
        date,
        time,
        reason,
        status: "Scheduled",
      };
      const updatedList = [...appointments, newAppointment];
      setAppointments(updatedList);
      saveToLS(updatedList);
    }

    setPatientName("");
    setDoctorName("");
    setDate("");
    setTime("");
    setReason("");
  };

  const handleEdit = (a) => {
    setPatientName(a.patientName);
    setDoctorName(a.doctorName);
    setDate(a.date);
    setTime(a.time);
    setReason(a.reason);
    setEditingId(a.id);
  };

  const handleDelete = (id) => {
    const updatedList = appointments.filter((a) => a.id !== id);
    setAppointments(updatedList);
    saveToLS(updatedList);
  };

  // ⭐ Filter appointments based on search query
  const filteredAppointments = appointments.filter(
    (a) =>
      a.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.reason.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.date.includes(searchQuery) ||
      a.time.includes(searchQuery)
  );

  return (
    <div>
      <h3 className="my-3">New Appointments</h3>

      {/* ⭐ Search Bar */}
      <div className="mb-3">
        <input
          type="text"
          placeholder="Search by Patient, Doctor, Date, Time or Reason"
          className="form-control"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="fields">
        <select value={patientName} onChange={(e) => setPatientName(e.target.value)}>
          <option value="">Select Patient</option>
          {patientsList.map((p) => (
            <option key={p.id} value={p.name}>{p.name}</option>
          ))}
        </select>

        <select value={doctorName} onChange={(e) => setDoctorName(e.target.value)}>
          <option value="">Select Doctor</option>
          {doctorsList.map((d) => (
            <option key={d.id} value={d.name}>{d.name}</option>
          ))}
        </select>

        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
        <input type="text" placeholder="Reason" value={reason} onChange={(e) => setReason(e.target.value)} />

        <button className="add" onClick={handleAdd}>
          {editingId ? "Update" : "Add"}
        </button>
      </div>

      <Table striped className="mt-3">
        <thead>
          <tr>
            <th>#</th>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Date</th>
            <th>Time</th>
            <th>Reason</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredAppointments.length === 0 ? (
            <tr>
              <td colSpan="8" style={{ textAlign: "center" }}>
                No Appointments Found
              </td>
            </tr>
          ) : (
            filteredAppointments.map((a, index) => (
              <tr key={a.id}>
                <td>{index + 1}</td>
                <td>{a.patientName}</td>
                <td>{a.doctorName}</td>
                <td>{a.date}</td>
                <td>{a.time}</td>
                <td>{a.reason}</td>
                <td>{a.status}</td>
                <td>
                  <button className="delete edit mx-2" onClick={() => handleEdit(a)}>Edit</button>
                  <button className="delete" onClick={() => handleDelete(a.id)}>Del</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </div>
  );
};

export default NewAppointmentsTable;

