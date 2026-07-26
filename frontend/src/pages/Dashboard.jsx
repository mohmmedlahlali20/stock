// src/pages/Dashboard.jsx
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDashboardStats } from '../store/dashboardSlice';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { stats, isLoading, error } = useSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(fetchDashboardStats());
  }, [dispatch]);

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center text-muted-foreground tracking-widest uppercase font-bold">
        Fetching Telemetry...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-destructive font-bold uppercase tracking-wide">
        System Error: {error}
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-10">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-foreground uppercase">Overview</h2>
        <p className="text-sm text-muted-foreground">Current system metrics and inventory footprint.</p>
      </div>

      {stats && (
        <>
          {/* KPI Cards Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="bg-card border-border flex flex-col justify-between">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-bold tracking-widest uppercase text-muted-foreground">
                  Total Products
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-black text-foreground">{stats.totalProducts}</div>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border flex flex-col justify-between">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-bold tracking-widest uppercase text-muted-foreground">
                  Categories
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-black text-foreground">{stats.totalCategories}</div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border flex flex-col justify-between">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-bold tracking-widest uppercase text-muted-foreground">
                  Stock Value
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-black text-foreground truncate">
                  ${stats.totalStockValue?.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-destructive/50 flex flex-col justify-between">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-bold tracking-widest uppercase text-destructive">
                  Critical Stock
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-black text-destructive">{stats.lowStockCount}</div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity Table Card */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-sm font-bold tracking-widest uppercase text-foreground">
                Recent Activity Log
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="text-muted-foreground uppercase text-xs tracking-wider">Product</TableHead>
                    <TableHead className="text-muted-foreground uppercase text-xs tracking-wider">Type</TableHead>
                    <TableHead className="text-muted-foreground uppercase text-xs tracking-wider">Qty</TableHead>
                    <TableHead className="text-muted-foreground uppercase text-xs tracking-wider text-right">Timestamp</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {stats.recentTransactions?.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
                        No recent operations recorded.
                      </TableCell>
                    </TableRow>
                  ) : (
                    stats.recentTransactions?.map((tx) => (
                      <TableRow key={tx._id} className="border-border border-b hover:bg-secondary/50 transition-colors">
                        <TableCell className="font-medium text-foreground">
                          {tx.product?.name || 'UNKNOWN'}
                        </TableCell>
                        <TableCell>
                          <span className={`px-2 py-1 text-[10px] font-black uppercase tracking-widest rounded-sm ${
                            tx.type === 'IN' 
                              ? 'bg-foreground text-background' 
                              : 'bg-secondary text-secondary-foreground border border-border'
                          }`}>
                            {tx.type}
                          </span>
                        </TableCell>
                        <TableCell className="font-mono text-muted-foreground">{tx.quantity}</TableCell>
                        <TableCell className="text-right text-muted-foreground text-sm font-mono">
                          {new Date(tx.createdAt).toLocaleString()}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
};

export default Dashboard;