import { useState } from 'react';
import { spyReports, type Urgency, type ReportTerritory } from '../data/mock-data';
import { IgrCard, IgrCardContent, IgrChip, IgrExpansionPanel } from 'igniteui-react';
import styles from './spy-reports.module.css';

const URGENCIES: (Urgency | 'All')[] = ['All', 'Critical', 'High', 'Medium', 'Low'];
const TERRITORIES: (ReportTerritory | 'All')[] = [
  'All', 'The Shire', 'Gondor', 'Rohan', 'Rivendell', 'Lothlorien',
  'Erebor', 'Isengard', 'Mirkwood', 'Fangorn', 'Edoras',
];

const URGENCY_VARIANT: Record<Urgency, 'success' | 'warning' | 'danger' | 'info'> = {
  'Critical': 'danger',
  'High': 'warning',
  'Medium': 'info',
  'Low': 'success',
};

const ICONS = {
  spy: '\u{1F575}\uFE0F',
  ring: '\u{1F48D}',
  eye: '\u{1F441}\uFE0F',
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
  });
}

export default function SpyReports() {
  const [urgency, setUrgency] = useState<Urgency | 'All'>('All');
  const [territory, setTerritory] = useState<ReportTerritory | 'All'>('All');
  const [ringOnly, setRingOnly] = useState(false);

  const filtered = spyReports.filter(r => {
    if (urgency !== 'All' && r.urgency !== urgency) return false;
    if (territory !== 'All' && r.location !== territory) return false;
    if (ringOnly && !r.ringRelated) return false;
    return true;
  });

  const ringCount = spyReports.filter(r => r.ringRelated).length;
  const criticalCount = spyReports.filter(r => r.urgency === 'Critical').length;

  const sorted = [...filtered].sort((a, b) => {
    const urgencyOrder: Record<Urgency, number> = { Critical: 0, High: 1, Medium: 2, Low: 3 };
    if (urgencyOrder[a.urgency] !== urgencyOrder[b.urgency]) {
      return urgencyOrder[a.urgency] - urgencyOrder[b.urgency];
    }
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>{ICONS.spy} Spy Network Reports</h1>
        <p className={styles.subtitle}>
          Intelligence from all agents across Middle-earth - Ring-related items highlighted in gold
        </p>
      </div>

      <div className={styles.statsStrip}>
        <div className={styles.stat}>
          <span className={styles.statValue}>{spyReports.length}</span>
          <span className={styles.statLabel}>Total Reports</span>
        </div>
        <div className={`${styles.stat} ${criticalCount > 0 ? styles.statCritical : ''}`}>
          <span className={styles.statValue}>{criticalCount}</span>
          <span className={styles.statLabel}>Critical</span>
        </div>
        <div className={`${styles.stat} ${styles.statRing}`}>
          <span className={styles.statValue}>{ringCount}</span>
          <span className={styles.statLabel}>Ring-Related</span>
        </div>
      </div>

      <div className={styles.filters}>
        <div className={styles.filterRow}>
          <span className={styles.filterLabel}>Urgency:</span>
          <div className={styles.filterChips}>
            {URGENCIES.map(u => (
              <IgrChip
                key={u}
                selectable={true}
                selected={urgency === u}
                onClick={() => setUrgency(u)}
              >
                <span>{u}</span>
              </IgrChip>
            ))}
          </div>
        </div>
        <div className={styles.filterRow}>
          <span className={styles.filterLabel}>Territory:</span>
          <div className={styles.filterChips}>
            {TERRITORIES.map(t => (
              <IgrChip
                key={t}
                selectable={true}
                selected={territory === t}
                onClick={() => setTerritory(t as ReportTerritory | 'All')}
              >
                <span>{t}</span>
              </IgrChip>
            ))}
          </div>
        </div>
        <div className={styles.filterRow}>
          <IgrChip
            selectable={true}
            selected={ringOnly}
            onClick={() => setRingOnly(v => !v)}
          >
            <span>{ICONS.ring} Ring-related only</span>
          </IgrChip>
        </div>
      </div>

      <p className={styles.resultCount}>
        Showing <strong>{sorted.length}</strong> of {spyReports.length} reports
      </p>

      <div className={styles.reportsList}>
        {sorted.length === 0 ? (
          <div className={styles.empty}>No reports match the current filters.</div>
        ) : (
          sorted.map(report => (
            <IgrCard
              key={report.id}
              className={report.ringRelated ? styles.cardRing : report.urgency === 'Critical' ? styles.cardCritical : ''}
            >
              <IgrCardContent>
                <div className={styles.reportHeader}>
                  <div className={styles.reportMeta}>
                    <span className={styles.reportAgent}>{report.agent}</span>
                    <span className={styles.reportSep}>|</span>
                    <span className={styles.reportLocation}>{report.location}</span>
                    <span className={styles.reportSep}>|</span>
                    <span className={styles.reportDate}>{formatDate(report.date)}</span>
                  </div>
                  <div className={styles.reportBadges}>
                    <IgrChip variant={URGENCY_VARIANT[report.urgency]}>
                      <span>{report.urgency}</span>
                    </IgrChip>
                    {report.ringRelated && (
                      <IgrChip variant="warning">
                        <span>{ICONS.ring} RING</span>
                      </IgrChip>
                    )}
                  </div>
                </div>

                <p className={styles.reportSummary}>{report.summary}</p>

                {report.ringRelated && report.ringHighlights && (
                  <div className={styles.ringHighlights}>
                    <div className={styles.ringHighlightsTitle}>
                      <span className={styles.ringEye}>{ICONS.eye}</span>
                      One Ring Intelligence Highlights
                    </div>
                    <ul className={styles.highlightsList}>
                      {report.ringHighlights.map((h, i) => (
                        <li key={i} className={styles.highlightItem}>{h}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className={styles.detailsPanel}>
                  <IgrExpansionPanel>
                    <span slot="title" className={styles.panelTitle}>Full Report Details</span>
                    <div className={styles.detailsContent}>
                      <p className={styles.detailsText}>{report.details}</p>
                    </div>
                  </IgrExpansionPanel>
                </div>
              </IgrCardContent>
            </IgrCard>
          ))
        )}
      </div>
    </div>
  );
}
