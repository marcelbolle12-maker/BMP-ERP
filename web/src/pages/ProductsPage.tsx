import { Table } from '../components/Table';

export function ProductsPage({ data }: { data: any[] }) {
  return (
    <div>
      <div className="topbar">
        <div>
          <div className="tag">Module M6</div>
          <h1 style={{ margin: '6px 0 0' }}>Products</h1>
          <div className="muted">SKU, pricing, and metadata.</div>
        </div>
      </div>
      <Table
        columns={[
          { header: 'Name', accessor: (row) => row.name },
          { header: 'SKU', accessor: (row) => row.sku },
          { header: 'Price', accessor: (row) => `$${Number(row.price || 0).toFixed(2)}` }
        ]}
        data={data}
        emptyMessage="Create products via API to populate this list."
      />
    </div>
  );
}
