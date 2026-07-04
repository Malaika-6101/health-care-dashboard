

import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const AdminSideNavbar = () => {
  const location = useLocation()

  return (
    <div className="sidebar">
      <ul className="sidebar-menu">

        {/* Dashboard (role-based, this is OK) */}
        <li className={
          ["/admin", "/manager", "/clinician", "/auditor"].includes(location.pathname)
            ? "active"
            : ""
        }>
          <Link to={location.pathname}></Link>
        </li>

        {/* GLOBAL ROUTES (DO NOT PREFIX ROLE) */}
        <li className={location.pathname === "/patients" ? "active" : ""}>
          <Link to="/patients">Patients</Link>
        </li>

        <li className={location.pathname === "/clinicians" ? "active" : ""}>
          <Link to="/clinicians">Clinicians</Link>
        </li>

        <li className={location.pathname === "/reports" ? "active" : ""}>
          <Link to="/reports">Reports</Link>
        </li>

        <li className={location.pathname === "/cases" ? "active" : ""}>
          <Link to="/cases">Cases</Link>
        </li>

        <li className={location.pathname === "/new-appointments" ? "active" : ""}>
          <Link to="/new-appointments">New Appointments</Link>
        </li>

        <li className={location.pathname === "/treating-doc" ? "active" : ""}>
          <Link to="/treating-doc">Treating Doctor</Link>
        </li>

      </ul>
    </div>
  )
}

export default AdminSideNavbar
