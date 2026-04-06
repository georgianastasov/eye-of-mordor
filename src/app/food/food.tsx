import { foodSuppliers, totalFoodProduction, avgFoodAvailability, type FoodSupplierStatus } from '../data/mock-data';
import {
  IgrCard, IgrCardHeader, IgrCardContent,
  IgrChip,
  IgrLinearProgress,
} from 'igniteui-react';
import { IgrGridLite, IgrGridLiteColumn } from 'igniteui-react/grid-lite';
import styles from './food.module.css';

const STATUS_VARIANT: Record<FoodSupplierStatus, 'success' | 'warning' | 'danger' | 'info'> = {
  'Operational': 'success',
  'Low Stock': 'warning',
  'Critical': 'danger',
  'Offline': 'info',
};

const TYPE_ICONS: Record<string, string> = {
  'Farmlands': '\u{1F33E}',
  'Hunting Grounds': '\u{1F3F9}',
  'Fungal Caverns': '\u{1F344}',
  'Trade Route': '\u{1F6E4}\uFE0F',
  'Sea Harvest': '\u{1F41F}',
  'Livestock': '\u{1F404}',
};

const gridData = foodSuppliers.map(f => ({
  name: f.name,
  location: f.location,
  type: f.type,
  status: f.status,
  availability: f.availability,
  monthlyProduction: f.monthlyProduction,
  workers: f.workers,
}));

export default function Food() {
  const operationalCount = foodSuppliers.filter(f => f.status === 'Operational').length;
  const criticalCount = foodSuppliers.filter(f => f.status === 'Critical' || f.status === 'Offline').length;
  const totalWorkers = foodSuppliers.reduce((s, f) => s + f.workers, 0);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>{'\u{1F33E}'} Food Supply Management</h1>
        <p className={styles.subtitle}>
          Supplier availability, monthly production, and worker deployment across all territories
        </p>
      </div>

      <div className={styles.kpiRow}>
        {[
          { value: totalFoodProduction.toLocaleString(), label: 'Monthly Tons Produced' },
          { value: `${avgFoodAvailability}%`, label: 'Average Availability' },
          { value: operationalCount, label: 'Operational Suppliers' },
          { value: criticalCount, label: 'Critical / Offline', alert: criticalCount > 0 },
          { value: totalWorkers.toLocaleString(), label: 'Workers Deployed' },
        ].map(k => (
          <div key={k.label} className={`${styles.kpiCard} ${'alert' in k && k.alert ? styles.kpiCardAlert : ''}`}>
            <span className={`${styles.kpiValue} ${'alert' in k && k.alert ? styles.kpiValueAlert : ''}`}>{k.value}</span>
            <span className={styles.kpiLabel}>{k.label}</span>
          </div>
        ))}
      </div>

      <div className={styles.grid}>
        {foodSuppliers.map(supplier => (
          <IgrCard key={supplier.id}
            className={supplier.status === 'Critical' || supplier.status === 'Offline' ? styles.cardAlert : ''}>
            <IgrCardHeader>
              <h3 slot="title">
                {TYPE_ICONS[supplier.type] || '\u25CF'} {supplier.name}
              </h3>
              <h5 slot="subtitle">{supplier.location}</h5>
            </IgrCardHeader>
            <IgrCardContent>
              <div className={styles.chipRow}>
                <IgrChip variant={STATUS_VARIANT[supplier.status]}>
                  <span>{supplier.status}</span>
                </IgrChip>
                <IgrChip>
                  <span>{supplier.type}</span>
                </IgrChip>
              </div>

              <div className={styles.statsRow}>
                <div className={styles.statBox}>
                  <span className={styles.statValue}>
                    {supplier.monthlyProduction > 0 ? `${supplier.monthlyProduction.toLocaleString()} t` : '-'}
                  </span>
                  <span className={styles.statLabel}>Monthly Production</span>
                </div>
                <div className={styles.statBox}>
                  <span className={styles.statValue}>
                    {supplier.workers > 0 ? supplier.workers.toLocaleString() : '-'}
                  </span>
                  <span className={styles.statLabel}>Workers</span>
                </div>
              </div>

              <div className={styles.barRow}>
                <div className={styles.barLabel}>
                  <span>Availability</span>
                  <span>{supplier.availability}%</span>
                </div>
                <IgrLinearProgress value={supplier.availability} max={100} />
              </div>
            </IgrCardContent>
          </IgrCard>
        ))}
      </div>

      <div className={styles.gridLiteSection}>
        <h2 className={styles.sectionTitle}>Full Supplier Overview</h2>
        <div className={styles.gridLiteContainer}>
          <IgrGridLite data={gridData} className={styles.mordorGrid}>
            <IgrGridLiteColumn field="name" header="Supplier" sortable={true} />
            <IgrGridLiteColumn field="location" header="Location" />
            <IgrGridLiteColumn field="type" header="Type" sortable={true} />
            <IgrGridLiteColumn field="status" header="Status" sortable={true} />
            <IgrGridLiteColumn field="availability" header="Availability %" sortable={true} />
            <IgrGridLiteColumn field="monthlyProduction" header="Monthly Prod. (t)" sortable={true} />
            <IgrGridLiteColumn field="workers" header="Workers" sortable={true} />
          </IgrGridLite>
        </div>
      </div>
    </div>
  );
}
