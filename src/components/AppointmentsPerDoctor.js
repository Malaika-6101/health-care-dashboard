import React, { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const AppointmentsPerDoctor = () => {
  const [chartData, setChartData] = useState({
    labels: [],
    datasets: [
      {
        label: "Appointments Count",
        data: [],
      },
    ],
  });

  useEffect(() => {
    const appointments =
      JSON.parse(localStorage.getItem("newAppointments")) || [];

    const countMap = {};

    appointments.forEach((a) => {
      if (!a?.doctorName) return;
      countMap[a.doctorName] = (countMap[a.doctorName] || 0) + 1;
    });

    const doctors = Object.keys(countMap);
    const counts = Object.values(countMap);

    // fallback to avoid crashes
    const safeLabels = doctors.length > 0 ? doctors : ["No Data"];
    const safeCounts = counts.length > 0 ? counts : [0];

    setChartData({
      labels: safeLabels,
      datasets: [
        {
          label: "Appointments Count",
          data: safeCounts,
          backgroundColor: "#67adb6ff",
          borderWidth: 1,
        },
      ],
    });
  }, []);

  return (
    <div style={{ width: "500px", margin: "auto" }}>
      <h4 className="text-center my-3">Appointments per Doctor</h4>
      <Bar data={chartData} />
    </div>
  );
};

export default AppointmentsPerDoctor;
