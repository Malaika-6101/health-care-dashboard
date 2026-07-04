// import Table from 'react-bootstrap/Table';
// import React, { useState, useEffect } from 'react';
// import { useAuth } from '../AllContexes/AuthContext';

// const CliniciansTable = () => {
//   const [editingId, setEditingId] = useState(null);
//   const { user } = useAuth(); // get current user role

//   const [clinicians, setClinicians] = useState([]);
//   const [name, setName] = useState("");
//   const [age, setAge] = useState("");
//   const [specialization, setSpecialization] = useState("");
//   const [experienceYears, setExperienceYears] = useState("");
//   const [gender, setGender] = useState("");

//   useEffect(() => {
//     const saved = JSON.parse(localStorage.getItem("clinicians")) || [];
//     setClinicians(saved);
//   }, []);

//   const saveToLocalStorage = (data) => {
//     localStorage.setItem("clinicians", JSON.stringify(data));
//   };

//   const handleAdd = () => {
//     if (!name || !age || !specialization || !experienceYears || !gender) {
//       alert("Please fill all fields!");
//       return;
//     }

//     if (editingId) {
//       // Editing an existing clinician
//       const updatedList = clinicians.map(c =>
//         c.id === editingId ? { ...c, name, age, specialization, experienceYears, gender } : c
//       );
//       setClinicians(updatedList);
//       saveToLocalStorage(updatedList);
//       setEditingId(null); // reset edit mode
//     } else {
//       // Adding new clinician
//       const newClinician = {
//         id: Date.now(),
//         name,
//         age,
//         specialization,
//         experienceYears,
//         gender
//       };
//       const updatedList = [...clinicians, newClinician];
//       setClinicians(updatedList);
//       saveToLocalStorage(updatedList);
//     }

//     // Reset form
//     setName("");
//     setAge("");
//     setSpecialization("");
//     setExperienceYears("");
//     setGender("");
//   };

//   const handleEdit = (c) => {
//     setName(c.name);
//     setAge(c.age);
//     setSpecialization(c.specialization);
//     setExperienceYears(c.experienceYears);
//     setGender(c.gender);
//     setEditingId(c.id); // set the id we are editing
//   };

//   const handleDelete = (id) => {
//     const updatedList = clinicians.filter((c) => c.id !== id);
//     setClinicians(updatedList);
//     saveToLocalStorage(updatedList);
//   };

//   return (
//     <div>
//       {/* Input Fields */}
//       {user.role === "admin" || user.role === "manager" ? (
//         <div className="fields">
//           <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
//           <input type="text" placeholder="Age" value={age} onChange={e => setAge(e.target.value)} />
//           <input type="text" placeholder="Specialization" value={specialization} onChange={e => setSpecialization(e.target.value)} />
//           <input type="number" placeholder="Experience Years" value={experienceYears} onChange={e => setExperienceYears(e.target.value)} />
//           <select value={gender} onChange={e => setGender(e.target.value)}>
//             <option value="">Select Gender</option>
//             <option value="Male">Male</option>
//             <option value="Female">Female</option>
//             <option value="Other">Other</option>
//           </select>
//           <button className="add" onClick={handleAdd}>{editingId ? "Update" : "Add"}</button>
//         </div>
//       ) : (
//         <p style={{ color: "gray" }}>You cannot add clinicians (insufficient access)</p>
//       )}

//       <h3 className='my-3'>List of Clinicians</h3>

//       {/* Table */}
//       <Table striped>
//         <thead>
//           <tr>
//             <th>#</th>
//             <th>Name</th>
//             <th>Age</th>
//             <th>Specialization</th>
//             <th>Experience Years</th>
//             <th>Gender</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {clinicians.length === 0 ? (
//             <tr>
//               <td colSpan="7" style={{ textAlign: "center" }}>No Clinicians Added</td>
//             </tr>
//           ) : (
//             clinicians.map((c, index) => (
//               <tr key={c.id}>
//                 <td>{index + 1}</td>
//                 <td>{c.name}</td>
//                 <td>{c.age}</td>
//                 <td>{c.specialization}</td>
//                 <td>{c.experienceYears}</td>
//                 <td>{c.gender}</td>
//                 <td>
//                   {(user.role === "admin" || user.role === "manager") ? (
//                     <>
//                       <button className='delete edit mx-2 fst-italic' onClick={() => handleEdit(c)}>
//                         {editingId === c.id ? "Editing..." : "Edit"}
//                       </button>
//                       <button className='delete fst-italic' onClick={() => handleDelete(c.id)}>
//                         Delete
//                       </button>
//                     </>
//                   ) : (
//                     <span style={{ color: "gray" }}>No Access</span>
//                   )}
//                 </td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </Table>
//     </div>
//   );
// };

// export default CliniciansTable;



























import Table from 'react-bootstrap/Table';
import React, { useState, useEffect } from 'react';
import { useAuth } from '../AllContexes/AuthContext';

const CliniciansTable = () => {
  const [editingId, setEditingId] = useState(null);
  const { user } = useAuth();

  const [clinicians, setClinicians] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [experienceYears, setExperienceYears] = useState("");
  const [gender, setGender] = useState("");

  const [searchQuery, setSearchQuery] = useState(""); // ⭐ Search state

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("clinicians")) || [];
    setClinicians(saved);
  }, []);

  const saveToLocalStorage = (data) => {
    localStorage.setItem("clinicians", JSON.stringify(data));
  };

  const handleAdd = () => {
    if (!name || !age || !specialization || !experienceYears || !gender) {
      alert("Please fill all fields!");
      return;
    }

    if (editingId) {
      const updatedList = clinicians.map(c =>
        c.id === editingId ? { ...c, name, age, specialization, experienceYears, gender } : c
      );
      setClinicians(updatedList);
      saveToLocalStorage(updatedList);
      setEditingId(null);
    } else {
      const newClinician = {
        id: Date.now(),
        name,
        age,
        specialization,
        experienceYears,
        gender
      };
      const updatedList = [...clinicians, newClinician];
      setClinicians(updatedList);
      saveToLocalStorage(updatedList);
    }

    setName("");
    setAge("");
    setSpecialization("");
    setExperienceYears("");
    setGender("");
  };

  const handleEdit = (c) => {
    setName(c.name);
    setAge(c.age);
    setSpecialization(c.specialization);
    setExperienceYears(c.experienceYears);
    setGender(c.gender);
    setEditingId(c.id);
  };

  const handleDelete = (id) => {
    const updatedList = clinicians.filter((c) => c.id !== id);
    setClinicians(updatedList);
    saveToLocalStorage(updatedList);
  };

  // ⭐ Filter clinicians by search query
  const filteredClinicians = clinicians.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.gender.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      {/* ⭐ Search Bar */}
      <div className="mb-3">
        <input
          type="text"
          placeholder="Search by Name, Specialization, or Gender"
          className="form-control"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Input Fields */}
      {user.role === "admin" || user.role === "manager" ? (
        <div className="fields mb-3">
          <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
          <input type="text" placeholder="Age" value={age} onChange={e => setAge(e.target.value)} />
          <input type="text" placeholder="Specialization" value={specialization} onChange={e => setSpecialization(e.target.value)} />
          <input type="number" placeholder="Experience Years" value={experienceYears} onChange={e => setExperienceYears(e.target.value)} />
          <select value={gender} onChange={e => setGender(e.target.value)}>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          <button className="add" onClick={handleAdd}>{editingId ? "Update" : "Add"}</button>
        </div>
      ) : (
        <p style={{ color: "gray" }}>You cannot add clinicians (insufficient access)</p>
      )}

      <h3 className='my-3'>List of Clinicians</h3>

      <Table striped>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Age</th>
            <th>Specialization</th>
            <th>Experience Years</th>
            <th>Gender</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredClinicians.length === 0 ? (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>No Clinicians Found</td>
            </tr>
          ) : (
            filteredClinicians.map((c, index) => (
              <tr key={c.id}>
                <td>{index + 1}</td>
                <td>{c.name}</td>
                <td>{c.age}</td>
                <td>{c.specialization}</td>
                <td>{c.experienceYears}</td>
                <td>{c.gender}</td>
                <td>
                  {(user.role === "admin" || user.role === "manager") ? (
                    <>
                      <button className='delete edit mx-2 fst-italic' onClick={() => handleEdit(c)}>
                        {editingId === c.id ? "Editing..." : "Edit"}
                      </button>
                      <button className='delete fst-italic' onClick={() => handleDelete(c.id)}>
                        Delete
                      </button>
                    </>
                  ) : (
                    <span style={{ color: "gray" }}>No Access</span>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </div>
  );
};

export default CliniciansTable;

