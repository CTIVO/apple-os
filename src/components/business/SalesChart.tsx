import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { SalesData } from '@/types/business';

interface SalesChartProps {
  data: SalesData[];
  type: 'bar' | 'line';
}

export function SalesChart({ data, type }: SalesChartProps) {
  const Chart = type === 'bar' ? BarChart : LineChart;
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sales Analytics</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <Chart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            {type === 'bar' ? (
              <>
                <Bar dataKey="sales" fill="hsl(var(--primary))" name="Sales" />
                <Bar dataKey="expenses" fill="hsl(var(--destructive))" name="Expenses" />
                <Bar dataKey="profit" fill="hsl(var(--success))" name="Profit" />
              </>
            ) : (
              <>
                <Line type="monotone" dataKey="sales" stroke="hsl(var(--primary))" name="Sales" strokeWidth={2} />
                <Line type="monotone" dataKey="expenses" stroke="hsl(var(--destructive))" name="Expenses" strokeWidth={2} />
                <Line type="monotone" dataKey="profit" stroke="hsl(var(--success))" name="Profit" strokeWidth={2} />
              </>
            )}
          </Chart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}