// import React, { useEffect, useState } from "react";
// import Table from "react-bootstrap/Table";
// import { FaUserAlt, FaBirthdayCake, FaProcedures, FaVenusMars } from "react-icons/fa";

// const PatientReadOnlyTable = () => {
//   const [patients, setPatients] = useState([]);

//   useEffect(() => {
//     const saved = JSON.parse(localStorage.getItem("patients")) || [];
//     setPatients(saved);
//   }, []);

//   const tableHeaderStyle = {
//     backgroundColor: "#007bff",
//     color: "#fff",
//     textAlign: "center",
//   };

//   const tableRowStyle = {
//     textAlign: "center",
//   };

//   const cardStyle = {
//     padding: "15px",
//     borderRadius: "12px",
//     boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//     backgroundColor: "#f9f9f9",
//     marginBottom: "20px",
//   };

//   return (
//     <div>
//       <h2 className="mb-4">Patients List</h2>
//       <div style={cardStyle}>
//         <Table striped bordered hover responsive>
//           <thead style={tableHeaderStyle}>
//             <tr>
//               <th>#</th>
//               <th>
//                 <FaUserAlt className="me-1" />
//                 Name
//               </th>
//               <th>
//                 <FaBirthdayCake className="me-1" />
//                 Age
//               </th>
//               <th>
//                 <FaProcedures className="me-1" />
//                 Disease
//               </th>
//               <th>
//                 <FaVenusMars className="me-1" />
//                 Gender
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             {patients.length === 0 ? (
//               <tr>
//                 <td colSpan="5" style={{ textAlign: "center", padding: "20px" }}>
//                   No Patients Available
//                 </td>
//               </tr>
//             ) : (
//               patients.map((p, index) => (
//                 <tr key={p.id} style={tableRowStyle}>
//                   <td>{index + 1}</td>
//                   <td>{p.name}</td>
//                   <td>{p.age}</td>
//                   <td>{p.disease}</td>
//                   <td>{p.gender}</td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </Table>
//       </div>
//     </div>
//   );
// };

// export default PatientReadOnlyTable;




















import React, { useEffect, useState } from "react";
import { FaUserAlt, FaBirthdayCake, FaProcedures, FaVenusMars } from "react-icons/fa";
import Pagination from "react-bootstrap/Pagination";

const PatientCards = () => {
  const [patients, setPatients] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const patientsPerPage = 4;

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("patients")) || [];
    setPatients(saved);
  }, []);

  const totalPages = Math.ceil(patients.length / patientsPerPage);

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

  // Pagination logic
  const indexOfLastPatient = currentPage * patientsPerPage;
  const indexOfFirstPatient = indexOfLastPatient - patientsPerPage;
  const currentPatients = patients.slice(indexOfFirstPatient, indexOfLastPatient);

  return (
    <div>
      <h2 className="mb-4">Patients List</h2>

      {currentPatients.length === 0 ? (
        <p>No patients available.</p>
      ) : (
        <div className="d-flex flex-wrap gap-3 justify-content-start">
          {currentPatients.map((p, index) => (
            <div
              key={p.id}
              style={{
                // flex: "1 1 250px",
                width :"17rem",
                padding: "15px",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                backgroundColor: "#f9f9f9",

              }}
            >
              <h5>
                <FaUserAlt className="me-2" />
                {p.name}
              </h5>
              <p>
                <FaBirthdayCake className="me-2" />
                Age: {p.age}
              </p>
              <p>
                <FaProcedures className="me-2" />
                Disease: {p.disease}
              </p>
              <p style={getGenderStyle(p.gender)}>
                <FaVenusMars className="me-2" />
                Gender: {p.gender}
              </p>
            </div>
          ))}
        </div>
      )}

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
    </div>
  );
};

export default PatientCards;

