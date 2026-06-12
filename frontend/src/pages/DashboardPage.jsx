import { AlertTriangle, CalendarClock, CircleDollarSign, ClipboardList, Clock, TrendingUp } from "lucide-react";

import { ProgressBar } from "../components/ProgressBar.jsx";
import { StatusBadge } from "../components/StatusBadge.jsx";
import { useAppData } from "../context/AppContext.jsx";

const metricIcons = [ClipboardList, CalendarClock, TrendingUp, CircleDollarSign];

function formatDaysLeft(days) {
  if (days < 0) {
    return `Overdue ${Math.abs(days)}d`;
  }
  if (days === 0) {
    return "Due today";
  }
  return `${days}d left`;
}

export function DashboardPage() {
  const { dashboard } = useAppData();

  if (!dashboard) return null;

  const hasProcurementAlerts = dashboard.overdue_procurements.length > 0 || dashboard.upcoming_procurements.length > 0;

  return (
    <div className="page-stack">
      <section className="metric-grid">
        {dashboard.metrics.map((metric, index) => {
          const Icon = metricIcons[index] ?? TrendingUp;
          return (
            <article className="metric-card" key={metric.label}>
              <Icon size={20} />
              <span>{metric.label}</span>
              <strong>{metric.value}</strong>
              <small>{metric.trend}</small>
            </article>
          );
        })}
      </section>

      {hasProcurementAlerts && (
        <section className="procurement-alerts">
          {dashboard.overdue_procurements.length > 0 && (
            <div className="panel alert-panel risk-panel">
              <div className="section-heading">
                <h2 className="alert-heading">
                  <AlertTriangle size={18} />
                  Overdue Procurement (Risk)
                </h2>
                <span className="alert-count">{dashboard.overdue_procurements.length} items</span>
              </div>
              <div className="procurement-alert-list">
                {dashboard.overdue_procurements.map((item) => (
                  <article key={item.id} className="procurement-alert-row risk">
                    <div className="alert-main">
                      <strong>{item.material}</strong>
                      <p>{item.project_name} · {item.supplier}</p>
                    </div>
                    <div className="alert-meta">
                      <StatusBadge value={item.status} />
                      <span className="days-badge overdue">{formatDaysLeft(item.days_left)}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {dashboard.upcoming_procurements.length > 0 && (
            <div className="panel alert-panel warning-panel">
              <div className="section-heading">
                <h2 className="alert-heading">
                  <Clock size={18} />
                  Upcoming Delivery (Reminder)
                </h2>
                <span className="alert-count">{dashboard.upcoming_procurements.length} items</span>
              </div>
              <div className="procurement-alert-list">
                {dashboard.upcoming_procurements.map((item) => (
                  <article key={item.id} className="procurement-alert-row warning">
                    <div className="alert-main">
                      <strong>{item.material}</strong>
                      <p>{item.project_name} · {item.supplier}</p>
                    </div>
                    <div className="alert-meta">
                      <StatusBadge value={item.status} />
                      <span className="days-badge upcoming">{formatDaysLeft(item.days_left)}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      <section className="dashboard-grid">
        <div className="panel">
          <div className="section-heading">
            <h2>Construction Updates</h2>
            <span>Budget CNY {dashboard.procurement_budget.toLocaleString()}</span>
          </div>
          <div className="update-list">
            {dashboard.recent_updates.map((item) => (
              <article key={item.project_name} className="update-row">
                <div>
                  <strong>{item.project_name}</strong>
                  <p>{item.latest_update}</p>
                </div>
                <StatusBadge value={item.phase} />
                <ProgressBar value={item.progress} />
              </article>
            ))}
          </div>
        </div>
        <div className="panel">
          <div className="section-heading">
            <h2>Phase Load</h2>
            <span>{new Date(dashboard.generated_at).toLocaleString()}</span>
          </div>
          <div className="phase-list">
            {dashboard.phase_distribution.map((item) => (
              <div key={item.phase} className="phase-row">
                <span>{item.phase}</span>
                <strong>{item.count}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
