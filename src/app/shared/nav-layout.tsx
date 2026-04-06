import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { IgrNavbar, IgrBadge } from 'igniteui-react';
import { criticalAlerts } from '../data/mock-data';
import styles from './nav-layout.module.css';

const navItems = [
  { path: '/', label: 'Command Center', icon: '\u2699\uFE0F' },
  { path: '/army', label: 'Army Reports', icon: '\u2694\uFE0F' },
  { path: '/org-chart', label: 'High Command', icon: '\u265C' },
  { path: '/food', label: 'Food Supply', icon: '\u{1F33E}' },
  { path: '/armory', label: 'Armory', icon: '\u2692\uFE0F' },
  { path: '/spy-reports', label: 'Spy Network', icon: '\u{1F575}\uFE0F' },
];

export default function NavLayout() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={styles.layout}>
      <aside className={`${styles.sidebar} ${collapsed ? styles.sidebarCollapsed : ''}`}>
        <div className={styles.brand}>
          <span className={styles.brandEye}>{'\u{1F441}\uFE0F'}</span>
          {!collapsed && (
            <div className={styles.brandText}>
              <span className={styles.brandTitle}>MORDOR</span>
              <span className={styles.brandSubtitle}>Management System</span>
            </div>
          )}
        </div>

        <nav className={styles.nav} aria-label="Main navigation">
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
              }
              title={collapsed ? item.label : undefined}
            >
              <span className={styles.navIcon} aria-hidden="true">{item.icon}</span>
              {!collapsed && <span className={styles.navLabel}>{item.label}</span>}
              {item.path === '/spy-reports' && criticalAlerts > 0 && (
                <IgrBadge variant="danger">
                  <span>{criticalAlerts}</span>
                </IgrBadge>
              )}
            </NavLink>
          ))}
        </nav>

        <button
          className={styles.collapseBtn}
          onClick={() => setCollapsed(c => !c)}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? '\u25B6' : '\u25C0'}
        </button>
      </aside>

      <div className={styles.mainArea}>
        <IgrNavbar className={styles.topbar}>
          <span slot="start" className={styles.topbarTitle}>
            The Eye of Sauron - Dark Command
          </span>
          <span slot="end" className={styles.topbarBadge}>
            <span className={styles.eyeGlow}>{'\u{1F441}\uFE0F'}</span> ALL-SEEING
          </span>
        </IgrNavbar>

        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
