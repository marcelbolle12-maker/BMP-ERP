import { Table } from '../components/Table';

export function CostsPage({ data }: { data: any[] }) {
  return (
    <div>
      <div className="topbar">
        <div>
          <div className="tag">Module M9</div>
          <h1 style={{ margin: '6px 0 0' }}>Costs</h1>
          <div className="muted">Cost booking entries with categories.</div>
        </div>
      </div>
      <Table
        columns={[
          { header: 'Date', accessor: (row) => new Date(row.date).toLocaleDateString() },
          { header: 'Description', accessor: (row) => row.description },
          { header: 'Amount', accessor: (row) => `$${Number(row.amount || 0).toFixed(2)}` },
          { header: 'Category', accessor: (row) => row.category?.name || '—' }
        ]}
        data={data}
        emptyMessage="Add cost items via API to track them."
      />
    </div>
  );
}
