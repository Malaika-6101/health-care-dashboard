// import Table from 'react-bootstrap/Table';
// import React, { useState, useEffect } from 'react';

// const PatientTable = () => {
//   const [patients, setPatients] = useState([]);
//   const [name, setName] = useState("");
//   const [age, setAge] = useState("");
//   const [disease, setDisease] = useState("");
//   const [gender, setGender] = useState("");

//   const [editingId, setEditingId] = useState(null); // ⭐ For editing

//   useEffect(() => {
//     const saved = JSON.parse(localStorage.getItem("patients")) || [];
//     setPatients(saved);
//   }, []);

//   const saveToLocalStorage = (data) => {
//     localStorage.setItem("patients", JSON.stringify(data));
//   };

//   const handleAdd = () => {
//     if (!name || !age || !disease || !gender) {
//       alert("Please fill all fields!");
//       return;
//     }

//     if (editingId) {
//       // Editing existing patient
//       const updatedList = patients.map(p =>
//         p.id === editingId ? { ...p, name, age, disease, gender } : p
//       );
//       setPatients(updatedList);
//       saveToLocalStorage(updatedList);
//       setEditingId(null); // reset edit mode
//     } else {
//       // Adding new patient
//       const newPatient = {
//         id: Date.now(),
//         name,
//         age,
//         disease,
//         gender
//       };
//       const updatedList = [...patients, newPatient];
//       setPatients(updatedList);
//       saveToLocalStorage(updatedList);
//     }

//     // Reset form
//     setName("");
//     setAge("");
//     setDisease("");
//     setGender("");
//   };

//   const handleEdit = (p) => {
//     setName(p.name);
//     setAge(p.age);
//     setDisease(p.disease);
//     setGender(p.gender);
//     setEditingId(p.id); // set which patient is being edited
//   };

//   const handleDelete = (id) => {
//     const updatedList = patients.filter((p) => p.id !== id);
//     setPatients(updatedList);
//     saveToLocalStorage(updatedList);
//   };

//   return (
//     <div>
//       <div className="fields">
//         <input
//           type="text"
//           placeholder="Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//         />
//         <input
//           type="text"
//           placeholder="Age"
//           value={age}
//           onChange={(e) => setAge(e.target.value)}
//         />
//         <input
//           type="text"
//           placeholder="Disease"
//           value={disease}
//           onChange={(e) => setDisease(e.target.value)}
//         />
//         <select
//           value={gender}
//           onChange={(e) => setGender(e.target.value)}
//         >
//           <option value="">Select Gender</option>
//           <option value="Male">Male</option>
//           <option value="Female">Female</option>
//           <option value="Other">Other</option>
//         </select>

//         <button className='add' onClick={handleAdd}>
//           {editingId ? "Update" : "Add"}
//         </button>
//       </div>

//       <h3 className='my-3'>List Of Patients</h3>

//       <Table striped>
//         <thead>
//           <tr>
//             <th>#</th>
//             <th>Name</th>
//             <th>Age</th>
//             <th>Disease</th>
//             <th>Gender</th>
//             <th>Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {patients.length === 0 ? (
//             <tr>
//               <td colSpan="6" style={{ textAlign: "center" }}>No Patients Added</td>
//             </tr>
//           ) : (
//             patients.map((p, index) => (
//               <tr key={p.id}>
//                 <td>{index + 1}</td>
//                 <td>{p.name}</td>
//                 <td>{p.age}</td>
//                 <td>{p.disease}</td>
//                 <td>{p.gender}</td>
//                 <td>
//                   <button
//                     className='delete edit mx-2'
//                     onClick={() => handleEdit(p)}
//                   >
//                     Edit
//                   </button>
//                   <button
//                     className='delete'
//                     onClick={() => handleDelete(p.id)}
//                   >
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

// export default PatientTable;












import Table from 'react-bootstrap/Table';
import React, { useState, useEffect } from 'react';

const PatientTable = () => {
  const [patients, setPatients] = useState([]);
  const [searchQuery, setSearchQuery] = useState(""); // ⭐ Search state
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [disease, setDisease] = useState("");
  const [gender, setGender] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("patients")) || [];
    setPatients(saved);
  }, []);

  const saveToLocalStorage = (data) => {
    localStorage.setItem("patients", JSON.stringify(data));
  };

  const handleAdd = () => {
    if (!name || !age || !disease || !gender) {
      alert("Please fill all fields!");
      return;
    }

    if (editingId) {
      const updatedList = patients.map(p =>
        p.id === editingId ? { ...p, name, age, disease, gender } : p
      );
      setPatients(updatedList);
      saveToLocalStorage(updatedList);
      setEditingId(null);
    } else {
      const newPatient = {
        id: Date.now(),
        name,
        age,
        disease,
        gender
      };
      const updatedList = [...patients, newPatient];
      setPatients(updatedList);
      saveToLocalStorage(updatedList);
    }

    setName("");
    setAge("");
    setDisease("");
    setGender("");
  };

  const handleEdit = (p) => {
    setName(p.name);
    setAge(p.age);
    setDisease(p.disease);
    setGender(p.gender);
    setEditingId(p.id);
  };

  const handleDelete = (id) => {
    const updatedList = patients.filter((p) => p.id !== id);
    setPatients(updatedList);
    saveToLocalStorage(updatedList);
  };

  // ⭐ Filter patients based on search query
  const filteredPatients = patients.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.disease.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.gender.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      {/* ⭐ Search Bar */}
      <div className="mb-3">
        <input
          type="text"
          placeholder="Search by Name, Disease or Gender"
          className="form-control"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="fields mb-3">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <input
          type="text"
          placeholder="Disease"
          value={disease}
          onChange={(e) => setDisease(e.target.value)}
        />
        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <button className='add' onClick={handleAdd}>
          {editingId ? "Update" : "Add"}
        </button>
      </div>

      <h3 className='my-3'>List Of Patients</h3>

      <Table striped>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Age</th>
            <th>Disease</th>
            <th>Gender</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredPatients.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>No Patients Found</td>
            </tr>
          ) : (
            filteredPatients.map((p, index) => (
              <tr key={p.id}>
                <td>{index + 1}</td>
                <td>{p.name}</td>
                <td>{p.age}</td>
                <td>{p.disease}</td>
                <td>{p.gender}</td>
                <td>
                  <button
                    className='delete edit mx-2'
                    onClick={() => handleEdit(p)}
                  >
                    Edit
                  </button>
                  <button
                    className='delete'
                    onClick={() => handleDelete(p.id)}
                  >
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

export default PatientTable;

