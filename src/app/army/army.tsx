import { useState } from 'react';
import { battalions, type Territory, type BattalionStatus, type Race } from '../data/mock-data';
import {
  IgrCard, IgrCardHeader, IgrCardContent,
  IgrChip,
  IgrLinearProgress,
} from 'igniteui-react';
import styles from './army.module.css';

const TERRITORIES: (Territory | 'All')[] = ['All', 'Mordor', 'Isengard', 'Harad', 'Rhun', 'Dol Guldur', 'Minas Morgul', 'Gundabad'];
const STATUSES: (BattalionStatus | 'All')[] = ['All', 'Combat-Ready', 'Patrolling', 'Reserve', 'Recovering', 'Besieging'];

const RACE_COLORS: Record<Race, string> = {
  'Orc': '#6b2a1d',
  'Uruk-hai': '#485233',
  'Mountain Troll': '#4c4a45',
  'Nazgul': '#4f3948',
  'Man of the East': '#7c5b2c',
  'Man of the South': '#8a4326',
  'Warg Rider': '#5e6031',
  'Cave Troll': '#3d5048',
};

const STATUS_VARIANT: Record<BattalionStatus, 'success' | 'warning' | 'danger' | 'info' | 'primary'> = {
  'Combat-Ready': 'success',
  'Patrolling': 'info',
  'Reserve': 'primary',
  'Recovering': 'warning',
  'Besieging': 'danger',
};

function getMoraleClass(val: number, s: Record<string, string>) {
  if (val >= 80) return s.good;
  if (val >= 60) return s.medium;
  return s.low;
}

export default function Army() {
  const [territory, setTerritory] = useState<Territory | 'All'>('All');
  const [status, setStatus] = useState<BattalionStatus | 'All'>('All');

  const filtered = battalions.filter(b => {
    if (territory !== 'All' && b.territory !== territory) return false;
    if (status !== 'All' && b.status !== status) return false;
    return true;
  });

  const totalStrength = filtered.reduce((s, b) => s + b.strength, 0);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>{'\u2694\uFE0F'} Army Reports</h1>
        <p className={styles.subtitle}>
          Battalion strength, morale, health and race composition by general
        </p>
      </div>

      <div className={styles.filters}>
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Territory</label>
          <div className={styles.filterChips}>
            {TERRITORIES.map(t => (
              <IgrChip
                key={t}
                selectable={true}
                selected={territory === t}
                onClick={() => setTerritory(t)}
              >
                <span>{t}</span>
              </IgrChip>
            ))}
          </div>
        </div>
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Status</label>
          <div className={styles.filterChips}>
            {STATUSES.map(s => (
              <IgrChip
                key={s}
                selectable={true}
                selected={status === s}
                onClick={() => setStatus(s)}
              >
                <span>{s}</span>
              </IgrChip>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.summaryBar}>
        <span className={styles.summaryItem}>
          <strong>{filtered.length}</strong> battalions
        </span>
        <span className={styles.summaryDivider}>|</span>
        <span className={styles.summaryItem}>
          <strong>{totalStrength.toLocaleString()}</strong> total soldiers
        </span>
        <span className={styles.summaryDivider}>|</span>
        <span className={styles.summaryItem}>
          <strong>{filtered.filter(b => b.status === 'Combat-Ready').length}</strong> combat-ready
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className={styles.empty}>No battalions match the current filters.</div>
      ) : (
        <div className={styles.grid}>
          {filtered.map(battalion => (
            <IgrCard key={battalion.id}>
              <IgrCardHeader>
                <h3 slot="title">{battalion.name}</h3>
                <h5 slot="subtitle">{battalion.territory} | Cmd: {battalion.general}</h5>
              </IgrCardHeader>
              <IgrCardContent>
                <div className={styles.chipRow}>
                  <IgrChip variant={STATUS_VARIANT[battalion.status]}>
                    <span>{battalion.status}</span>
                  </IgrChip>
                  <IgrChip
                    style={{ '--ig-chip-filled-resting-background': RACE_COLORS[battalion.primaryRace] } as React.CSSProperties}
                  >
                    <span>{battalion.primaryRace}</span>
                  </IgrChip>
                </div>

                <div className={styles.strengthRow}>
                  <span className={styles.strengthValue}>{battalion.strength.toLocaleString()}</span>
                  <span className={styles.strengthLabel}>soldiers</span>
                </div>

                <div className={styles.barRow}>
                  <div className={styles.barLabel}>
                    <span>Morale</span>
                    <span className={getMoraleClass(battalion.morale, styles)}>{battalion.morale}%</span>
                  </div>
                  <IgrLinearProgress value={battalion.morale} max={100} />
                </div>

                <div className={styles.barRow}>
                  <div className={styles.barLabel}>
                    <span>Health</span>
                    <span className={getMoraleClass(battalion.health, styles)}>{battalion.health}%</span>
                  </div>
                  <IgrLinearProgress value={battalion.health} max={100} />
                </div>
              </IgrCardContent>
            </IgrCard>
          ))}
        </div>
      )}
    </div>
  );
}
