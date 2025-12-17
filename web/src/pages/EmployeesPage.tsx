import { Table } from '../components/Table';

type Props = {
  data: any[];
};

export function EmployeesPage({ data }: Props) {
  return (
    <div>
      <div className="topbar">
        <div>
          <div className="tag">Module M2</div>
          <h1 style={{ margin: '6px 0 0' }}>Employees</h1>
          <div className="muted">Master data with historical rates and insurance.</div>
        </div>
      </div>
      <Table
        columns={[
          { header: 'Name', accessor: (row) => `${row.firstName} ${row.lastName}` },
          { header: 'Email', accessor: (row) => row.email || '—' },
          { header: 'State tax', accessor: (row) => row.stateTaxClass || '—' },
          { header: 'Federal tax', accessor: (row) => row.federalTaxClass || '—' }
        ]}
        data={data}
        emptyMessage="Add an employee via API to see it here."
      />
    </div>
  );
}
