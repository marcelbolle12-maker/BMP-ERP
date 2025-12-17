import { Table } from '../components/Table';

export function PayrollPage({ data }: { data: any[] }) {
  return (
    <div>
      <div className="topbar">
        <div>
          <div className="tag">Module M5</div>
          <h1 style={{ margin: '6px 0 0' }}>Payroll runs</h1>
          <div className="muted">Draft gross/net per employee (placeholder logic).</div>
        </div>
      </div>
      <Table
        columns={[
          { header: 'Period', accessor: (row) => `${new Date(row.startDate).toLocaleDateString()} → ${new Date(row.endDate).toLocaleDateString()}` },
          { header: 'Status', accessor: (row) => row.status },
          { header: 'Items', accessor: (row) => row.items?.length || 0 }
        ]}
        data={data}
        emptyMessage="Create payroll runs via API to see them here."
      />
    </div>
  );
}
