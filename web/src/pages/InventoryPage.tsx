import { Table } from '../components/Table';

export function InventoryPage({ data }: { data: any[] }) {
  return (
    <div>
      <div className="topbar">
        <div>
          <div className="tag">Module M7</div>
          <h1 style={{ margin: '6px 0 0' }}>Inventory (FIFO)</h1>
          <div className="muted">Purchase batches and remaining quantities.</div>
        </div>
      </div>
      <Table
        columns={[
          { header: 'Product', accessor: (row) => row.product?.name || '—' },
          { header: 'Received', accessor: (row) => new Date(row.receivedDate).toLocaleDateString() },
          { header: 'Quantity', accessor: (row) => row.quantity },
          { header: 'Remaining', accessor: (row) => row.remainingQuantity },
          { header: 'Cost/Unit', accessor: (row) => `$${Number(row.costPerUnit || 0).toFixed(2)}` }
        ]}
        data={data}
        emptyMessage="Create inventory batches to track stock."
      />
    </div>
  );
}
