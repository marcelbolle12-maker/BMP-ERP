import { useEffect, useMemo, useState } from 'react';
import { api } from './api';
import { Layout } from './components/Layout';
import { LoginPage } from './pages/LoginPage';
import { OverviewPage } from './pages/OverviewPage';
import { EmployeesPage } from './pages/EmployeesPage';
import { ProductsPage } from './pages/ProductsPage';
import { InventoryPage } from './pages/InventoryPage';
import { SalesPage } from './pages/SalesPage';
import { PayrollPage } from './pages/PayrollPage';
import { CostsPage } from './pages/CostsPage';

type EntityState = {
  employees: any[];
  products: any[];
  inventory: any[];
  sales: any[];
  payroll: any[];
  costs: any[];
};

export default function App() {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);
  const [active, setActive] = useState('overview');
  const [error, setError] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<EntityState>({
    employees: [],
    products: [],
    inventory: [],
    sales: [],
    payroll: [],
    costs: []
  });

  // Fetches all list endpoints we render in the UI (read-only dashboards).
  const fetchAll = async (jwt: string) => {
    setLoading(true);
    try {
      const [employees, products, inventory, sales, payroll, costs] = await Promise.all([
        api.listEmployees(jwt),
        api.listProducts(jwt),
        api.listInventory(jwt),
        api.listSales(jwt),
        api.listPayrollRuns(jwt),
        api.listCosts(jwt)
      ]);
      setData({ employees, products, inventory, sales, payroll, costs });
    } finally {
      setLoading(false);
    }
  };

  // Handles login, stores token/user, then hydrates all datasets.
  const handleLogin = async (email: string, password: string) => {
    try {
      setError(undefined);
      const res = await api.login(email, password);
      setToken(res.token);
      setUser(res.user);
      await fetchAll(res.token);
    } catch (err: any) {
      setError(err.message || 'Login failed');
    }
  };

  // Clear local auth state; the backend session is stateless (JWT).
  const logout = () => {
    setToken(null);
    setUser(null);
    setActive('overview');
  };

  useEffect(() => {
    if (token) {
      fetchAll(token);
    }
  }, [token]);

  const overviewData = useMemo(
    () => ({
      employees: data.employees.length,
      products: data.products.length,
      inventoryBatches: data.inventory.length,
      sales: data.sales.length,
      payrollRuns: data.payroll.length,
      costs: data.costs.length,
      latestSales: data.sales.slice(0, 5)
    }),
    [data]
  );

  if (!token) {
    return <LoginPage onLogin={handleLogin} error={error} />;
  }

  return (
    <Layout onLogout={logout} active={active} onNavigate={setActive}>
      {loading ? <div className="muted">Loading data...</div> : null}
      {active === 'overview' && <OverviewPage data={overviewData} />}
      {active === 'employees' && <EmployeesPage data={data.employees} />}
      {active === 'products' && <ProductsPage data={data.products} />}
      {active === 'inventory' && <InventoryPage data={data.inventory} />}
      {active === 'sales' && <SalesPage data={data.sales} />}
      {active === 'payroll' && <PayrollPage data={data.payroll} />}
      {active === 'costs' && <CostsPage data={data.costs} />}
      <div className="muted" style={{ marginTop: 16, fontSize: 12 }}>
        Signed in as {user?.email || 'user'} | Modules: {(user?.modules || []).join(', ')}
      </div>
    </Layout>
  );
}
