import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { CircleCheck, Clock, PackageOpen, Truck } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Dashboard | LifeCare Hub',
};

const stats = [
    { title: 'Active Listings', value: '12', icon: PackageOpen },
    { title: 'Pending Requests', value: '4', icon: Clock },
    { title: 'Completed Donations', value: '38', icon: CircleCheck },
    { title: 'On The Way', value: '2', icon: Truck },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome back, User!</h1>
        <p className="text-muted-foreground">
          Here's a quick overview of your LifeCare Hub activity.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                +2 from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
          <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
              <p className="text-muted-foreground">No recent activity to show.</p>
              {/* Future: Add a list/table of recent activities */}
          </CardContent>
      </Card>
    </div>
  );
}
