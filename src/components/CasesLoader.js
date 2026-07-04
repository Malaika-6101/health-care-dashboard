import React, { useEffect, useState } from "react";

const CasesLoader = () => {
  const [count, setCount] = useState(0);

  // Read total cases from localStorage
  const totalCases = (JSON.parse(localStorage.getItem("cases")) || []).length;

  useEffect(() => {
    let start = 0;
    const end = totalCases;

    if (start === end) return;

    const duration = 1500; 
    const increment = end / (duration / 30);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(timer);
      }
      setCount(Math.floor(start));
    }, 30);

    return () => clearInterval(timer);
  }, [totalCases]);

  return (
    <div
      style={{
        width: "220px",
        padding: "20px",
        borderRadius: "15px",
        background: "#f1f3f5",
        textAlign: "center",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        marginLeft: "80px",
        marginTop: "80px",
      }}
    >
      <div
        style={{
          fontSize: "50px",
          fontWeight: "bold",
          color: "#ff6b6b",
        }}
      >
        {count}
      </div>

      <p style={{ fontSize: "18px", marginTop: "5px" }}>Total Cases</p>

      {/* Dotted Loader */}
      <div className="dot-loader">
        <span></span>
        <span></span>
        <span></span>
      </div>

      <style>{`
        .dot-loader {
          display: flex;
          justify-content: center;
          margin-top: 12px;
        }

        .dot-loader span {
          width: 10px;
          height: 10px;
          margin: 0 4px;
          background: #ff6b6b;
          border-radius: 50%;
          display: inline-block;
          animation: bounce 0.6s infinite alternate;
        }

        .dot-loader span:nth-child(2) {
          animation-delay: 0.2s;
        }

        .dot-loader span:nth-child(3) {
          animation-delay: 0.4s;
        }

        @keyframes bounce {
          0% { 
            transform: translateY(0);
            opacity: 0.5;
          }
          100% { 
            transform: translateY(-8px);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default CasesLoader;
