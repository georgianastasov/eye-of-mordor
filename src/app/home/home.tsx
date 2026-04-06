import {
  battalions,
  spyReports,
  foodSuppliers,
  totalForces,
  territoriesControlled,
  criticalAlerts,
  ringSightings,
  avgFoodAvailability,
  totalFoodProduction,
} from '../data/mock-data';
import { IgrCard, IgrCardContent, IgrChip, IgrLinearProgress } from 'igniteui-react';
import styles from './home.module.css';

const URGENCY_VARIANT: Record<string, 'success' | 'warning' | 'danger' | 'info'> = {
  Critical: 'danger',
  High: 'warning',
  Medium: 'info',
  Low: 'success',
};

const ICONS = {
  eye: '\u{1F441}\uFE0F',
  warning: '\u26A0\uFE0F',
  ring: '\u{1F48D}',
  sword: '\u2694\uFE0F',
  food: '\u{1F33E}',
  quick: '\u25B6',
  org: '\u265C',
  spy: '\u{1F575}\uFE0F',
  armory: '\u2692\uFE0F',
};

export default function Home() {
  const criticalReports = spyReports.filter(r => r.urgency === 'Critical');
  const ringReports = spyReports.filter(r => r.ringRelated);
  const readyBattalions = battalions.filter(b => b.status === 'Combat-Ready');
  const avgMorale = Math.round(battalions.reduce((s, b) => s + b.morale, 0) / battalions.length);
  const offlineSuppliers = foodSuppliers.filter(f => f.status === 'Offline' || f.status === 'Critical').length;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerEye}>{ICONS.eye}</div>
        <div>
          <h1 className={styles.headerTitle}>Command Center</h1>
          <p className={styles.headerSubtitle}>
            Barad-dur Consolidated Intelligence Dashboard - Eyes of the Dark Lord
          </p>
        </div>
      </div>

      <div className={styles.kpiRow}>
        <div className={styles.kpiCard}>
          <span className={styles.kpiValue}>{totalForces.toLocaleString()}</span>
          <span className={styles.kpiLabel}>Total Forces</span>
          <span className={styles.kpiSub}>{readyBattalions.length} battalions combat-ready</span>
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiValue}>{territoriesControlled}</span>
          <span className={styles.kpiLabel}>Territories Controlled</span>
          <span className={styles.kpiSub}>{battalions.length} active battalions</span>
        </div>
        <div className={`${styles.kpiCard} ${criticalAlerts > 0 ? styles.kpiCardAlert : ''}`}>
          <span className={`${styles.kpiValue} ${styles.kpiValueAlert}`}>{criticalAlerts}</span>
          <span className={styles.kpiLabel}>Critical Alerts</span>
          <span className={styles.kpiSub}>Immediate action required</span>
        </div>
        <div className={`${styles.kpiCard} ${styles.kpiCardRing}`}>
          <span className={`${styles.kpiValue} ${styles.kpiValueRing}`}>{ringSightings}</span>
          <span className={styles.kpiLabel}>Ring Sightings</span>
          <span className={styles.kpiSub}>THE ONE RING - tracked</span>
        </div>
      </div>

      <div className={styles.columns}>
        <div className={styles.col}>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              <span className={styles.sectionIcon}>{ICONS.warning}</span>
              Critical Intelligence Alerts
            </h2>
            {criticalReports.length === 0 ? (
              <p className={styles.empty}>No critical alerts at this time.</p>
            ) : (
              criticalReports.map(report => (
                <IgrCard
                  key={report.id}
                  className={report.ringRelated ? styles.alertCardRing : styles.alertCardCritical}
                >
                  <IgrCardContent>
                    <div className={styles.alertHeader}>
                      <span className={styles.alertAgent}>{report.agent}</span>
                      <span className={styles.alertLocation}>{report.location}</span>
                      <IgrChip variant={URGENCY_VARIANT[report.urgency]}>
                        <span>{report.urgency}</span>
                      </IgrChip>
                      {report.ringRelated && (
                        <IgrChip variant="warning">
                          <span>{ICONS.ring} RING</span>
                        </IgrChip>
                      )}
                    </div>
                    <p className={styles.alertSummary}>{report.summary}</p>
                    {report.ringHighlights && (
                      <ul className={styles.ringHighlights}>
                        {report.ringHighlights.slice(0, 2).map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    )}
                  </IgrCardContent>
                </IgrCard>
              ))
            )}
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              <span className={styles.sectionIcon}>{ICONS.eye}</span>
              One Ring Status
            </h2>
            <IgrCard className={styles.ringStatusCard}>
              <IgrCardContent>
                <div className={styles.ringStatusHeader}>
                  <span className={styles.ringGlyph}>{ICONS.ring}</span>
                  <div>
                    <p className={styles.ringStatusLine}>
                      Ring-bearer: <strong>Frodo Baggins</strong>
                    </p>
                    <p className={styles.ringStatusLine}>
                      Last confirmed location: <strong>Rivendell</strong>
                    </p>
                    <p className={styles.ringStatusLine}>
                      Fellowship formed: <strong>9 members heading south</strong>
                    </p>
                    <p className={styles.ringStatusLine}>
                      Threat level: <span className={styles.ringThreat}>EXTREME</span>
                    </p>
                  </div>
                </div>
                <p className={styles.ringNote}>
                  {ringReports.length} ring-related reports received. Nazgul pursuit ongoing.
                </p>
              </IgrCardContent>
            </IgrCard>
          </section>
        </div>

        <div className={styles.col}>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              <span className={styles.sectionIcon}>{ICONS.sword}</span>
              Army Readiness Overview
            </h2>
            <div className={styles.statRow}>
              {[
                { label: 'Combat-Ready', value: readyBattalions.length },
                { label: 'Patrolling', value: battalions.filter(b => b.status === 'Patrolling').length },
                { label: 'Recovering', value: battalions.filter(b => b.status === 'Recovering').length },
                { label: 'Reserve', value: battalions.filter(b => b.status === 'Reserve').length },
              ].map(s => (
                <div key={s.label} className={styles.statItem}>
                  <span className={styles.statValue}>{s.value}</span>
                  <span className={styles.statLabel}>{s.label}</span>
                </div>
              ))}
            </div>
            <div className={styles.progressRow}>
              <label className={styles.progressLabel}>
                <span>Avg. Morale</span>
                <span>{avgMorale}%</span>
              </label>
              <IgrLinearProgress value={avgMorale} max={100} />
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              <span className={styles.sectionIcon}>{ICONS.food}</span>
              Food Supply Status
            </h2>
            <div className={styles.statRow}>
              {[
                { label: 'Operational', value: foodSuppliers.filter(f => f.status === 'Operational').length },
                { label: 'Low Stock', value: foodSuppliers.filter(f => f.status === 'Low Stock').length },
                { label: 'Critical/Offline', value: offlineSuppliers, alert: offlineSuppliers > 0 },
                { label: 'Monthly Tons', value: totalFoodProduction.toLocaleString() },
              ].map(s => (
                <div key={s.label} className={`${styles.statItem} ${'alert' in s && s.alert ? styles.statItemAlert : ''}`}>
                  <span className={styles.statValue}>{s.value}</span>
                  <span className={styles.statLabel}>{s.label}</span>
                </div>
              ))}
            </div>
            <div className={styles.progressRow}>
              <label className={styles.progressLabel}>
                <span>Avg. Availability</span>
                <span>{avgFoodAvailability}%</span>
              </label>
              <IgrLinearProgress value={avgFoodAvailability} max={100} />
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              <span className={styles.sectionIcon}>{ICONS.quick}</span>
              Quick Access
            </h2>
            <div className={styles.quickLinks}>
              {[
                { href: '/army', icon: ICONS.sword, label: 'Army Reports' },
                { href: '/org-chart', icon: ICONS.org, label: 'High Command' },
                { href: '/food', icon: ICONS.food, label: 'Food Supply' },
                { href: '/armory', icon: ICONS.armory, label: 'Armory' },
                { href: '/spy-reports', icon: ICONS.spy, label: 'Spy Network' },
              ].map(l => (
                <a key={l.href} href={l.href} className={styles.quickLink}>
                  <span className={styles.quickLinkIcon}>{l.icon}</span>
                  <span>{l.label}</span>
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
