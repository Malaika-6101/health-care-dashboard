



import './App.css';
import { Routes, Route } from "react-router-dom";
import HomePage from './pages/HomePage';
import Profile from './pages/Profile';

import AdminDashboard from './pages/AdminDashboard';
import ManagerDashboard from "./pages/ManagerDashboard";
import ClinicianDashboard from "./pages/ClinicianDashboard";
import AuditorDashboard from "./pages/AuditorDashboard";
import PRoutes  from './protected-routes/PRoutes'



import Patients from './pages/Patients';
import Clinicians from './pages/Clinicians';
import Cases from './pages/Cases';
import Reports from './pages/Reports';

import NewAppointments from './pages/NewAppointments';
import TreatingDoc from './pages/TreatingDoc';


function App() {
  return (
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path="/profile" element={<Profile />} />

      {/* Dashboards */}
      <Route path='/admin' element={<PRoutes allowedRoles={["admin"]}><AdminDashboard /></PRoutes>} />
      <Route path="/manager" element={<PRoutes allowedRoles={["admin", "manager"]}><ManagerDashboard /></PRoutes>} />
      <Route path='/clinician' element={<PRoutes allowedRoles={["admin", "manager", "clinician"]}><ClinicianDashboard /></PRoutes>} />
      <Route path='/auditor' element={<PRoutes allowedRoles={["admin", "manager", "clinician", "auditor"]}><AuditorDashboard /></PRoutes>} />

      {/* Old pages */}
      <Route path="/patients" element={<PRoutes allowedRoles={["admin", "manager", "clinician"]}><Patients /></PRoutes>} />
      <Route path="/clinicians" element={<PRoutes allowedRoles={["admin", "manager"]}><Clinicians /></PRoutes>} />
      <Route path="/cases" element={<PRoutes allowedRoles={["admin", "manager", "clinician"]}><Cases /></PRoutes>} />
      <Route path="/reports" element={<PRoutes allowedRoles={["admin", "auditor"]}><Reports /></PRoutes>} />
      <Route
  path="/new-appointments"
  element={<PRoutes allowedRoles={["admin"]}><NewAppointments /></PRoutes>}
/>

<Route
  path="/treating-doc"
  element={<PRoutes allowedRoles={["admin"]}><TreatingDoc /></PRoutes>}
/>

    </Routes>
  );
}

export default App;





















