import { StatCard } from '../components/StatCard';
import { Table } from '../components/Table';

type OverviewData = {
  employees: number;
  products: number;
  inventoryBatches: number;
  sales: number;
  payrollRuns: number;
  costs: number;
  latestSales: Array<{ date: string; total: number; channel?: string }>;
};

export function OverviewPage({ data }: { data: OverviewData }) {
  // Aggregated at render time; the API calls run once per login/hard refresh.
  return (
    <div>
      <div className="topbar">
        <div>
          <div className="tag">Live data from API</div>
          <h1 style={{ margin: '8px 0 0' }}>Operations overview</h1>
          <div className="muted">Quick glance across modules.</div>
        </div>
      </div>
      <div className="card-grid">
        <StatCard title="Employees" value={data.employees} hint="Master data" />
        <StatCard title="Products" value={data.products} hint="SKU catalog" />
        <StatCard title="Inventory batches" value={data.inventoryBatches} hint="FIFO ready" />
        <StatCard title="Sales orders" value={data.sales} hint="Deducts stock" />
        <StatCard title="Payroll runs" value={data.payrollRuns} hint="Draft calculations" />
        <StatCard title="Cost items" value={data.costs} hint="Booking" />
      </div>

      <div className="section">
        <h2>Recent sales</h2>
        <Table
          columns={[
            { header: 'Date', accessor: (row) => new Date(row.date).toLocaleDateString() },
            { header: 'Channel', accessor: (row) => row.channel || '—' },
            { header: 'Total', accessor: (row) => `$${row.total.toFixed(2)}` }
          ]}
          data={data.latestSales}
          emptyMessage="No sales yet"
        />
      </div>
    </div>
  );
}
