import React, { useEffect, useState } from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const DiseaseChart = () => {
  const [chartData, setChartData] = useState(null); // Start as null

  useEffect(() => {
    const patients = JSON.parse(localStorage.getItem("patients")) || [];

    if (patients.length === 0) return; // No patients, don't build chart

    // Count diseases
    const diseaseCount = {};
    patients.forEach((p) => {
      const disease = p.disease || "Unknown";
      diseaseCount[disease] = (diseaseCount[disease] || 0) + 1;
    });

    const labels = Object.keys(diseaseCount);
    const data = Object.values(diseaseCount);

    const total = data.reduce((sum, val) => sum + val, 0);
    const percentages = data.map((val) => ((val / total) * 100).toFixed(1));

    setChartData({
      labels: labels.map((label, i) => `${label} (${percentages[i]}%)`),
      datasets: [
        {
          label: "Disease Distribution",
          data,
          backgroundColor: [
            "#FF6384",
            "#36A2EB",
            "#FFCE56",
            "#4BC0C0",
            "#9966FF",
            "#FF9F40",
          ],
          borderColor: "#fff",
          borderWidth: 1,
        },
      ],
    });
  }, []);

  // Render only when chartData exists
  if (!chartData) return <p>No patient data available to show chart.</p>;

  return (
    <div style={{ maxWidth: "500px", margin: "0 auto", height :"350px" }}>
      <h3 style={{ textAlign: "center" }}>Disease Distribution</h3>
      <Doughnut data={chartData} />
    </div>
  );
};

export default DiseaseChart;
