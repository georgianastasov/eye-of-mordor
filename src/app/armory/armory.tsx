import { armoryLocations, type ArmoryType } from '../data/mock-data';
import {
  IgrCard, IgrCardHeader, IgrCardContent,
  IgrChip,
  IgrLinearProgress,
} from 'igniteui-react';
import { IgrGridLite, IgrGridLiteColumn } from 'igniteui-react/grid-lite';
import styles from './armory.module.css';

const TYPE_ICONS: Record<ArmoryType, string> = {
  'Forge': '\u{1F525}',
  'Workshop': '\u{1F527}',
  'Mine': '\u26CF\uFE0F',
  'Smelter': '\u2699\uFE0F',
  'Tannery': '\u{1F9F4}',
};

function getUtilClass(val: number) {
  if (val >= 85) return styles.utilHigh;
  if (val >= 60) return styles.utilMed;
  return styles.utilLow;
}

export default function Armory() {
  const totalMonthlyOutput = armoryLocations.reduce((s, a) => s + a.monthlyOutput, 0);
  const totalWorkers = armoryLocations.reduce((s, a) => s + a.workers, 0);
  const avgUtilization = Math.round(
    armoryLocations.reduce((s, a) => s + a.utilization, 0) / armoryLocations.length
  );

  const gridData = armoryLocations
    .slice()
    .sort((a, b) => b.monthlyOutput - a.monthlyOutput)
    .map(a => ({
      name: a.name,
      type: a.type,
      location: a.location,
      monthlyOutput: a.monthlyOutput,
      workers: a.workers,
      utilization: a.utilization,
      products: a.productTypes.join(', '),
    }));

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>{'\u2692\uFE0F'} Armory & Smithing Production</h1>
        <p className={styles.subtitle}>
          Weapon and armor production by location - utilization, output, and product types
        </p>
      </div>

      <div className={styles.kpiRow}>
        <div className={styles.kpiCard}>
          <span className={styles.kpiValue}>{totalMonthlyOutput.toLocaleString()}</span>
          <span className={styles.kpiLabel}>Total Monthly Units</span>
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiValue}>{totalWorkers.toLocaleString()}</span>
          <span className={styles.kpiLabel}>Workers at Forges</span>
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiValue}>{avgUtilization}%</span>
          <span className={styles.kpiLabel}>Avg. Utilization</span>
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiValue}>{armoryLocations.length}</span>
          <span className={styles.kpiLabel}>Production Sites</span>
        </div>
      </div>

      <div className={styles.grid}>
        {armoryLocations.map(armory => (
          <IgrCard key={armory.id}>
            <IgrCardHeader>
              <h3 slot="title">{TYPE_ICONS[armory.type]} {armory.name}</h3>
              <h5 slot="subtitle">{armory.location}</h5>
            </IgrCardHeader>
            <IgrCardContent>
              <div className={styles.chipRow}>
                <IgrChip>
                  <span>{armory.type}</span>
                </IgrChip>
              </div>

              <div className={styles.statsRow}>
                <div className={styles.statBox}>
                  <span className={styles.statValue}>{armory.monthlyOutput.toLocaleString()}</span>
                  <span className={styles.statLabel}>Monthly Output</span>
                </div>
                <div className={styles.statBox}>
                  <span className={styles.statValue}>{armory.workers.toLocaleString()}</span>
                  <span className={styles.statLabel}>Workers</span>
                </div>
              </div>

              <div className={styles.productsRow}>
                {armory.productTypes.map(pt => (
                  <IgrChip key={pt}>
                    <span>{pt}</span>
                  </IgrChip>
                ))}
              </div>

              <div className={styles.barRow}>
                <div className={styles.barLabel}>
                  <span>Utilization</span>
                  <span className={getUtilClass(armory.utilization)}>{armory.utilization}%</span>
                </div>
                <IgrLinearProgress value={armory.utilization} max={100} />
              </div>
            </IgrCardContent>
          </IgrCard>
        ))}
      </div>

      <div className={styles.gridSection}>
        <h2 className={styles.sectionTitle}>Production Summary</h2>
        <div className={styles.gridLiteContainer}>
          <IgrGridLite data={gridData} className={styles.mordorGrid}>
            <IgrGridLiteColumn field="name" header="Location" width="180px" sortable={true} />
            <IgrGridLiteColumn field="type" header="Type" width="110px" />
            <IgrGridLiteColumn field="location" header="Territory" width="160px" />
            <IgrGridLiteColumn field="monthlyOutput" header="Monthly Output" width="140px" sortable={true} />
            <IgrGridLiteColumn field="workers" header="Workers" width="100px" sortable={true} />
            <IgrGridLiteColumn field="utilization" header="Util %" width="90px" sortable={true} />
            <IgrGridLiteColumn field="products" header="Products" />
          </IgrGridLite>
        </div>
      </div>
    </div>
  );
}
