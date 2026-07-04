import React, { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const DoctorsWorkload = () => {
  const [chartData, setChartData] = useState({ datasets: [] });

  useEffect(() => {
    const appointments = JSON.parse(localStorage.getItem("newAppointments")) || [];

    // Count appointments per doctor
    const countMap = {};
    appointments.forEach((a) => {
      if (!countMap[a.doctorName]) countMap[a.doctorName] = 0;
      countMap[a.doctorName]++;
    });

    const doctors = Object.keys(countMap);
    const counts = Object.values(countMap);

    // Generate random colors for each doctor
    const colors = doctors.map(
      () => `hsl(${Math.floor(Math.random() * 360)}, 70%, 60%)`
    );

    setChartData({
      labels: doctors,
      datasets: [
        {
          label: "Appointments",
          data: counts,
          backgroundColor: colors,
        },
      ],
    });
  }, []);

  return (
    <div style={{ width: "600px", padding: "20px" }}>
      <h4 className="text-center my-3">Doctors' Workload</h4>
      <Bar
        data={chartData}
        options={{
          indexAxis: "y", // horizontal bars
          responsive: true,
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: function (context) {
                  return `${context.label}: ${context.raw} appointments`;
                },
              },
            },
          },
          scales: {
            x: { title: { display: true, text: "Number of Appointments" } },
            y: { title: { display: true, text: "Doctors" } },
          },
        }}
      />
    </div>
  );
};

export default DoctorsWorkload;
