import { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  onLogout: () => void;
  active: string;
  onNavigate: (id: string) => void;
};

// Navigation items representing the high-level ERP modules we surface in read-only mode.
const links = [
  { id: 'overview', label: 'Overview' },
  { id: 'employees', label: 'Employees' },
  { id: 'products', label: 'Products' },
  { id: 'inventory', label: 'Inventory' },
  { id: 'sales', label: 'Sales' },
  { id: 'payroll', label: 'Payroll' },
  { id: 'costs', label: 'Costs' }
];

export function Layout({ children, onLogout, active, onNavigate }: Props) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="pill">BMP</span>
          <div>
            <div>BMP ERP</div>
            <div className="muted" style={{ color: '#94a3b8', fontSize: 12 }}>
              Modern backoffice
            </div>
          </div>
        </div>
        <div className="nav-section">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => onNavigate(link.id)}
              className={`nav-item ${active === link.id ? 'active' : ''}`}
              style={{ background: 'none', border: 'none', textAlign: 'left' }}
            >
              {link.label}
            </button>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <button className="btn ghost" onClick={onLogout}>
          Logout
        </button>
      </aside>
      <main className="content">{children}</main>
    </div>
  );
}
