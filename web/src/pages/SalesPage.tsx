import { Table } from '../components/Table';

export function SalesPage({ data }: { data: any[] }) {
  return (
    <div>
      <div className="topbar">
        <div>
          <div className="tag">Module M8</div>
          <h1 style={{ margin: '6px 0 0' }}>Sales</h1>
          <div className="muted">Orders deduct inventory via FIFO.</div>
        </div>
      </div>
      <Table
        columns={[
          { header: 'Date', accessor: (row) => new Date(row.date).toLocaleDateString() },
          { header: 'Channel', accessor: (row) => row.channel || '—' },
          { header: 'Total', accessor: (row) => `$${Number(row.total || 0).toFixed(2)}` }
        ]}
        data={data}
        emptyMessage="Create sales via API to see them here."
      />
    </div>
  );
}
