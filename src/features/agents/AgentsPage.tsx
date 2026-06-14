import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DataTable, type Column } from '@/shared/DataTable';
import { useGetAgentsQuery } from '@/features/api/dashboardApi';
import { formatTHB } from '@/lib/utils';
import type { Agent } from '@/types';

const columns: Column<Agent>[] = [
  { key: 'code', header: 'Code', cell: (a) => <span className="font-mono text-xs">{a.code}</span>, sortValue: (a) => a.code },
  { key: 'name', header: 'Name', cell: (a) => <span className="font-medium">{a.name}</span>, sortValue: (a) => a.name },
  { key: 'region', header: 'Region', cell: (a) => a.region, sortValue: (a) => a.region },
  {
    key: 'status',
    header: 'Status',
    cell: (a) => <Badge variant={a.status === 'Active' ? 'success' : 'secondary'}>{a.status}</Badge>,
    sortValue: (a) => a.status,
  },
  { key: 'policiesSold', header: 'Policies', cell: (a) => a.policiesSold, sortValue: (a) => a.policiesSold, className: 'text-right' },
  {
    key: 'premiumYtd',
    header: 'Premium YTD',
    cell: (a) => formatTHB(a.premiumYtd),
    sortValue: (a) => a.premiumYtd,
    className: 'text-right',
  },
];

export function AgentsPage() {
  const { data = [], isLoading, isError } = useGetAgentsQuery();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Agents</h1>
        <p className="text-sm text-muted-foreground">Sort, filter and page through the agent directory.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-foreground">Directory</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading && <p className="text-muted-foreground">Loading agents…</p>}
          {isError && <p className="text-destructive">Failed to load agents.</p>}
          {!isLoading && !isError && (
            <DataTable
              data={data}
              columns={columns}
              getRowKey={(a) => a.id}
              searchText={(a) => `${a.code} ${a.name} ${a.region}`}
              searchPlaceholder="Search by name, code or region…"
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
