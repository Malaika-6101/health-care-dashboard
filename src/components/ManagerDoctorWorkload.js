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

const ManagerDoctorWorkload = () => {
  const [chartData, setChartData] = useState(null); // default null

  useEffect(() => {
    const doctors = JSON.parse(localStorage.getItem("clinicians")) || [];
    const appointments = JSON.parse(localStorage.getItem("newAppointments")) || [];

    if (!Array.isArray(doctors) || !Array.isArray(appointments)) return;

    const workload = {};
    appointments.forEach((a) => {
      if (!a?.doctorName) return;
      workload[a.doctorName] = (workload[a.doctorName] || 0) + 1;
    });

    const labels = doctors.map((d) => d.name || "Unknown");
    const counts = labels.map((name) => workload[name] || 0);

    const colors = labels.map(
      () => `hsl(${Math.random() * 360}, 70%, 55%)`
    );

    setChartData({
      labels,
      datasets: [
        {
          label: "Doctor Workload",
          data: counts,
          backgroundColor: colors,
          borderWidth: 1,
        },
      ],
    });
  }, []);

  if (!chartData) return <p>Loading chart...</p>; // prevents crash

  return (
    <div style={{ width: "500px", margin: "auto", padding: "20px" }}>
      <h4 className="text-center my-3">Doctors Workload</h4>

      <Bar
        data={chartData}
        options={{
          responsive: true,
          plugins: {
            legend: { display: false },
          },
          scales: {
            y: {
              beginAtZero: true,
              title: { display: true, text: "Appointments" },
            },
            x: {
              title: { display: true, text: "Doctors" },
            },
          },
        }}
      />
    </div>
  );
};

export default ManagerDoctorWorkload;
