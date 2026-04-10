"use client";

import { Activity } from "lucide-react";

export default function SupervisorPage() {
  return (
    <>
      <div>
        <h1 style={{ fontSize: "22px", fontWeight: 800, letterSpacing: "-0.5px" }}>
          Panel Supervisor
        </h1>
        <p className="text-muted text-sm" style={{ marginTop: "4px" }}>
          Monitoreo en tiempo real del equipo de campo
        </p>
      </div>

      <div className="empty-state">
        <Activity size={52} style={{ opacity: 0.2 }} />
        <div className="empty-title">Secciones en camino</div>
        <div className="empty-desc">
          Las secciones del panel supervisor están siendo configuradas.
        </div>
      </div>
    </>
  );
}
