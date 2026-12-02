// src/views/CvsAias.js
// Final CVS for the AIAS building — fully independent copy.
// Uses its own AIAS component copies; the dummy CVS (/cvs) is untouched.
import React, { useState } from "react";
import SeriesChartAias from "../components/SeriesChartAias";
import Geometry3DViewerAias from "../components/Geometry3DViewerAias";
import GeometryVtuAias from "../components/GeometryVtuAias";
import { useLocation } from "react-router-dom";
import { SlArrowRight } from "react-icons/sl";

export default function CvsAias() {
  const location = useLocation();
  const [viewerMode, setViewerMode] = useState("2d"); // "2d" or "3d"

  return (
    <div className="cvs-page">

      {/* Sleek Breadcrumb */}
      <div className="breadcrumb-container">
        <a href="/" className="crumb-link">Home</a>
        <SlArrowRight className="crumb-arrow" />
        <a href="/tools" className="crumb-link">Solutions Catalogue</a>
        <SlArrowRight className="crumb-arrow" />
        <span className="crumb-current">Vcomfort Sensor — AIAS (Final)</span>
      </div>

      {/* Header */}
      <header className="page-header">
        <h1 className="title">Vcomfort Sensor — AIAS (Final)</h1>
        <p className="subtitle">Final CVS deployment for the AIAS building (Aarhus)</p>
      </header>

      {/* Content Layout */}
      <div className="content-layout">

        {/* Chart 1 Container */}
        <section className="chart-card">
          <SeriesChartAias />
        </section>

        {/* Chart 2 Container — with toggle */}
        <section className="chart-card chart-card--viewer">

          {/* Toggle switch */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              gap: 8,
              padding: "8px 16px",
              borderBottom: "1px solid #e5e7eb",
            }}
          >
            <span
              style={{
                fontSize: 12,
                fontWeight: viewerMode === "2d" ? 700 : 400,
                color: viewerMode === "2d" ? "#1e293b" : "#94a3b8",
                cursor: "pointer",
              }}
              onClick={() => setViewerMode("2d")}
            >
              2D Contour
            </span>

            <div
              onClick={() => setViewerMode(viewerMode === "2d" ? "3d" : "2d")}
              style={{
                width: 44,
                height: 24,
                borderRadius: 12,
                background: viewerMode === "3d" ? "#3b82f6" : "#cbd5e1",
                position: "relative",
                cursor: "pointer",
                transition: "background 0.2s ease",
              }}
            >
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 9,
                  background: "#fff",
                  position: "absolute",
                  top: 3,
                  left: viewerMode === "3d" ? 23 : 3,
                  transition: "left 0.2s ease",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                }}
              />
            </div>

            <span
              style={{
                fontSize: 12,
                fontWeight: viewerMode === "3d" ? 700 : 400,
                color: viewerMode === "3d" ? "#1e293b" : "#94a3b8",
                cursor: "pointer",
              }}
              onClick={() => setViewerMode("3d")}
            >
              3D Volume
            </span>
          </div>

          {/* Viewer content */}
          {viewerMode === "2d" ? <Geometry3DViewerAias /> : <GeometryVtuAias />}

        </section>
      </div>
    </div>
  );
}