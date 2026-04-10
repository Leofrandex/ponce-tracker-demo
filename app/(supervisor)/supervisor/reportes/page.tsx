"use client";

import { useState } from "react";
import {
  CheckCircle2,
  AlertTriangle,
  MinusCircle,
  Camera,
  MapPin,
  Clock,
  User,
  ChevronRight,
  FileText,
} from "lucide-react";
import { mockReports, type SupervisorReport } from "@/app/lib/mock-data";

type DateFilter = "all" | "today" | "week";

const STATUS_CONFIG: Record<
  SupervisorReport["status"],
  { label: string; Icon: React.ElementType; badgeClass: string; iconBg: string; iconColor: string }
> = {
  completed: { label: "Completado", Icon: CheckCircle2,  badgeClass: "badge badge-success", iconBg: "var(--success-bg)", iconColor: "var(--success)" },
  anomaly:   { label: "Anomalía",   Icon: AlertTriangle, badgeClass: "badge badge-danger",  iconBg: "var(--danger-bg)",  iconColor: "var(--danger)"  },
  skipped:   { label: "Omitido",    Icon: MinusCircle,   badgeClass: "badge badge-warning", iconBg: "var(--warning-bg)", iconColor: "var(--warning)" },
};

const DATE_FILTERS: { key: DateFilter; label: string }[] = [
  { key: "all",   label: "Todos"       },
  { key: "today", label: "Hoy"         },
  { key: "week",  label: "Esta semana" },
];

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("es-VE", { hour: "2-digit", minute: "2-digit" });
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  if (d.toDateString() === now.toDateString()) return "Hoy";
  if (d.toDateString() === new Date(now.getTime() - 86400000).toDateString()) return "Ayer";
  return d.toLocaleDateString("es-VE", { day: "numeric", month: "short" });
}

function isToday(iso: string): boolean {
  return new Date(iso).toDateString() === new Date().toDateString();
}

function isThisWeek(iso: string): boolean {
  return Date.now() - new Date(iso).getTime() <= 7 * 24 * 60 * 60 * 1000;
}

function groupByDate(reports: SupervisorReport[]): [string, SupervisorReport[]][] {
  const groups: Record<string, SupervisorReport[]> = {};
  for (const r of reports) {
    const key = formatDate(r.check_in_time);
    if (!groups[key]) groups[key] = [];
    groups[key].push(r);
  }
  return Object.entries(groups);
}

export default function ReportesPage() {
  const [dateFilter, setDateFilter] = useState<DateFilter>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = mockReports.filter((r) => {
    if (dateFilter === "today") return isToday(r.check_in_time);
    if (dateFilter === "week")  return isThisWeek(r.check_in_time);
    return true;
  });

  const grouped = groupByDate(filtered);

  const totalCompleted = filtered.filter((r) => r.status === "completed").length;
  const totalAnomalies = filtered.filter((r) => r.status === "anomaly").length;
  const totalSkipped   = filtered.filter((r) => r.status === "skipped").length;

  return (
    <>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: "22px", fontWeight: 800, letterSpacing: "-0.5px" }}>
          Reportes
        </h1>
        <p className="text-muted text-sm" style={{ marginTop: "4px" }}>
          Visitas registradas — Farmatodo
        </p>
      </div>

      {/* Stats */}
      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-value" style={{ color: "var(--success)" }}>{totalCompleted}</div>
          <div className="stat-label">Completadas</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: "var(--danger)" }}>{totalAnomalies}</div>
          <div className="stat-label">Anomalías</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: "var(--warning)" }}>{totalSkipped}</div>
          <div className="stat-label">Omitidas</div>
        </div>
      </div>

      {/* Date filter chips */}
      <div style={{ display: "flex", gap: "8px" }}>
        {DATE_FILTERS.map(({ key, label }) => (
          <button
            key={key}
            className={`filter-chip ${dateFilter === key ? "active" : ""}`}
            onClick={() => setDateFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Report groups */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <FileText size={44} style={{ opacity: 0.2 }} />
          <div className="empty-title">Sin reportes</div>
          <div className="empty-desc">No hay visitas registradas en este período.</div>
        </div>
      ) : (
        grouped.map(([dateLabel, reports]) => (
          <div key={dateLabel}>
            <div className="section-title" style={{ marginBottom: "8px" }}>
              {dateLabel}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {reports.map((report) => {
                const cfg        = STATUS_CONFIG[report.status];
                const StatusIcon = cfg.Icon;
                const isExpanded = expandedId === report.visit_id;

                return (
                  <div
                    key={report.visit_id}
                    className="card"
                    style={{
                      padding: "16px",
                      cursor: "pointer",
                      borderColor: report.status === "anomaly" ? "var(--danger-bg)" : "var(--border)",
                    }}
                    onClick={() => setExpandedId(isExpanded ? null : report.visit_id)}
                  >
                    {/* Row 1: store + status badge */}
                    <div style={{ display: "flex", alignItems: "flex-start", gap: "10px", marginBottom: "8px" }}>
                      <div
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: "var(--radius-sm)",
                          background: cfg.iconBg,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <StatusIcon size={16} color={cfg.iconColor} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div
                          style={{
                            fontSize: "14px",
                            fontWeight: 700,
                            color: "var(--text-primary)",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {report.store_name}
                        </div>
                        <div
                          style={{
                            fontSize: "11px",
                            color: "var(--text-muted)",
                            marginTop: "2px",
                            display: "flex",
                            alignItems: "center",
                            gap: "3px",
                          }}
                        >
                          <MapPin size={10} />
                          {report.store_address}
                        </div>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px" }}>
                        <span className={cfg.badgeClass}>{cfg.label}</span>
                        <ChevronRight
                          size={14}
                          color="var(--text-muted)"
                          style={{
                            transform: isExpanded ? "rotate(90deg)" : "rotate(0deg)",
                            transition: "transform 150ms ease",
                          }}
                        />
                      </div>
                    </div>

                    {/* Row 2: meta chips */}
                    <div
                      style={{
                        display: "flex",
                        gap: "10px",
                        fontSize: "11px",
                        color: "var(--text-muted)",
                        flexWrap: "wrap",
                      }}
                    >
                      <span style={{ display: "flex", alignItems: "center", gap: "3px" }}>
                        <User size={11} />
                        {report.merchandiser_name}
                      </span>
                      <span style={{ display: "flex", alignItems: "center", gap: "3px" }}>
                        <Clock size={11} />
                        {formatTime(report.check_in_time)}
                        {report.duration_minutes > 0 && ` · ${report.duration_minutes}min`}
                      </span>
                      <span style={{ display: "flex", alignItems: "center", gap: "3px" }}>
                        <Camera size={11} />
                        {report.photos_count} fotos
                      </span>
                      <span
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "3px",
                          color: report.location_verified ? "var(--success)" : "var(--warning)",
                        }}
                      >
                        <MapPin size={11} />
                        {report.location_verified ? "Verificado" : "Sin verificar"}
                      </span>
                    </div>

                    {/* Expanded: observations + task count */}
                    {isExpanded && (
                      <div
                        style={{ marginTop: "14px", paddingTop: "14px", borderTop: "1px solid var(--border)" }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {report.observations && (
                          <div style={{ marginBottom: "12px" }}>
                            <div className="section-title" style={{ marginBottom: "6px" }}>
                              Observaciones
                            </div>
                            <p style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                              {report.observations}
                            </p>
                          </div>
                        )}

                        {report.tasks_count > 0 && (
                          <div className="sync-banner" style={{ background: "var(--danger-bg)", color: "var(--danger)", borderColor: "var(--danger-bg)" }}>
                            <AlertTriangle size={13} />
                            {report.tasks_count}{" "}
                            {report.tasks_count === 1 ? "tarea generada" : "tareas generadas"}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))
      )}
    </>
  );
}
