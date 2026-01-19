import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { CircleCheck, Clock, PackageOpen, Truck } from 'lucide-react';
import type { Metadata } from 'next';
import { mockMedicineListings, mockMedicineOrders } from '@/lib/data';
import { MedicineCard } from '@/components/medicines/medicine-card';
import { Button } from '@/components/ui/button';
import { format, parseISO } from 'date-fns';
import Link from 'next/link';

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
  const ordersOnTheWay = mockMedicineOrders.filter(order => order.status === 'Out for Delivery');
  const availableMedicines = mockMedicineListings.filter(m => m.verificationStatus === 'verified').slice(0, 4);
  const myListings = mockMedicineListings.slice(0, 4);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome back, User!</h1>
        <p className="text-muted-foreground">
          Here's a quick overview of your LifeCare Hub activity.
        </p>
      </div>

      <div>
        <h2 className="text-2xl font-bold tracking-tight">Available Medicines</h2>
        <p className="text-muted-foreground">
          Recently listed medicines you can request.
        </p>
      </div>
      
      {availableMedicines.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {availableMedicines.map((medicine) => (
            <MedicineCard key={medicine.id} medicine={medicine} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
            <p className="text-muted-foreground">No medicines available for request right now.</p>
        </div>
      )}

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
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>My Listings</CardTitle>
            <CardDescription>A summary of medicines you've listed.</CardDescription>
          </div>
          <Button asChild variant="outline">
            <Link href="/inventory">View All</Link>
          </Button>
        </CardHeader>
        <CardContent>
          {myListings.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {myListings.map((medicine) => (
                <MedicineCard key={medicine.id} medicine={medicine} />
              ))}
            </div>
          ) : (
             <div className="text-center py-10">
                <p className="text-muted-foreground">You have not listed any medicines yet.</p>
             </div>
          )}
        </CardContent>
      </Card>

      <Card>
          <CardHeader>
              <CardTitle>Track Your Delivery</CardTitle>
              <CardDescription>Medicines that are on their way to you.</CardDescription>
          </CardHeader>
          <CardContent>
              {ordersOnTheWay.length > 0 ? (
                  <div className="space-y-4">
                      {ordersOnTheWay.map(order => (
                          <div key={order.id} className="flex items-center justify-between p-4 rounded-lg border">
                              <div>
                                  <p className="font-medium">{order.medicineName}</p>
                                  <p className="text-sm text-muted-foreground">Ordered on {format(parseISO(order.orderDate), 'MMMM d, yyyy')}</p>
                              </div>
                              <Button variant="outline" size="sm">
                                  <Truck className="mr-2 h-4 w-4" />
                                  Track Delivery
                              </Button>
                          </div>
                      ))}
                  </div>
              ) : (
                <p className="text-muted-foreground">You have no medicines on the way.</p>
              )}
          </CardContent>
      </Card>
    </div>
  );
}
