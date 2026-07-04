import React, { useEffect, useState } from "react";
import { Bubble } from "react-chartjs-2";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  LinearScale,
  PointElement,
} from "chart.js";

ChartJS.register(Title, Tooltip, Legend, LinearScale, PointElement);

const PatientsBubbleChart = () => {
  const [chartData, setChartData] = useState({ datasets: [] });

  useEffect(() => {
    const patients = JSON.parse(localStorage.getItem("patients")) || [];
    const appointments = JSON.parse(localStorage.getItem("newAppointments")) || [];

    // Count appointments per patient
    const appointmentCount = {};
    appointments.forEach((a) => {
      appointmentCount[a.patientName] = (appointmentCount[a.patientName] || 0) + 1;
    });

    // Preset vibrant colors
    const colors = [
      "#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0",
      "#9966FF", "#FF9F40", "#FF6B6B", "#6BCB77", "#FECB52"
    ];

    // Bubble data
    const dataPoints = patients.map((p, index) => ({
      x: p.age || 0,
      y: p.severity || 5,
      r: (appointmentCount[p.name] || 1) * 3,
      backgroundColor: colors[index % colors.length], // this works per bubble
      borderColor: "#333",
      borderWidth: 1,
    }));

    setChartData({
      datasets: [
        {
          label: "Patients Bubble Chart",
          data: dataPoints,
          backgroundColor: dataPoints.map(dp => dp.backgroundColor), // important!
          borderColor: dataPoints.map(dp => dp.borderColor),
          borderWidth: dataPoints.map(dp => dp.borderWidth),
        },
      ],
    });
  }, []);

  return (
    <div style={{ width: "500px" }}>
      <h4 className="text-center my-3">Patients vs Disease Severity</h4>
      <Bubble
        data={chartData}
        options={{
          responsive: true,
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: function (context) {
                  return `Age: ${context.raw.x}, Severity: ${context.raw.y}, Appointments: ${context.raw.r / 3}`;
                },
              },
            },
          },
          scales: {
            x: { title: { display: true, text: "Age" } },
            y: { title: { display: true, text: "Disease Severity" }, min: 0, max: 10 },
          },
        }}
      />
    </div>
  );
};

export default PatientsBubbleChart;
