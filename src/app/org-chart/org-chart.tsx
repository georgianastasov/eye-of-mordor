import { orgChart, type OrgNode } from '../data/mock-data';
import { IgrTree, IgrTreeItem } from 'igniteui-react';
import styles from './org-chart.module.css';

interface OrgVisualNodeProps {
  node: OrgNode;
  isRoot?: boolean;
}

function OrgVisualNode({ node, isRoot = false }: OrgVisualNodeProps) {
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className={styles.nodeWrapper}>
      <div className={`${styles.nodeCard} ${isRoot ? styles.nodeCardRoot : ''}`}>
        {isRoot && <span className={styles.rootEye}>{'\u{1F441}\uFE0F'}</span>}
        <div className={styles.nodeName}>{node.name}</div>
        <div className={styles.nodeTitle}>{node.title}</div>
        {node.territory && (
          <div className={styles.nodeTerritory}>{node.territory}</div>
        )}
      </div>

      {hasChildren && (
        <>
          <div className={styles.downLine} />
          <div className={styles.childrenRow}>
            {node.children!.map((child, index) => (
              <div
                key={child.id}
                className={`${styles.childCol}
                  ${index === 0 ? styles.firstChild : ''}
                  ${index === node.children!.length - 1 ? styles.lastChild : ''}
                  ${node.children!.length === 1 ? styles.onlyChild : ''}`}
              >
                <div className={styles.upLine} />
                <OrgVisualNode node={child} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function buildTreeItems(node: OrgNode): React.ReactNode {
  return (
    <IgrTreeItem
      key={node.id}
      expanded={true}
      label={`${node.name} - ${node.title}${node.territory ? ` (${node.territory})` : ''}`}
    >
      {node.children?.map(child => buildTreeItems(child))}
    </IgrTreeItem>
  );
}

export default function OrgChart() {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>{'\u265C'} High Command Org Chart</h1>
        <p className={styles.subtitle}>
          Chain of command - from the Dark Lord down to field captains
        </p>
      </div>

      <div className={styles.vizSection}>
        <h2 className={styles.sectionTitle}>Visual Hierarchy</h2>
        <div className={styles.chartScroll}>
          <div className={styles.chartContainer}>
            <OrgVisualNode node={orgChart} isRoot />
          </div>
        </div>
      </div>

      <div className={styles.treeSection}>
        <h2 className={styles.sectionTitle}>Command Tree</h2>
        <div className={styles.treeWrapper}>
          <IgrTree>
            {buildTreeItems(orgChart)}
          </IgrTree>
        </div>
      </div>
    </div>
  );
}
