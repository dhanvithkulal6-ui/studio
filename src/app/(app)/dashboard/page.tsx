'use client';

import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { CircleCheck, Clock, PackageOpen, Truck, Search, PlusCircle } from 'lucide-react';
import { MedicineCard } from '@/components/medicines/medicine-card';
import { useMedicines } from '@/context/medicine-context';
import { Skeleton } from '@/components/ui/skeleton';

const stats = [
    { title: 'Active Listings', value: '12', icon: PackageOpen },
    { title: 'Pending Requests', value: '4', icon: Clock },
    { title: 'Completed Donations', value: '38', icon: CircleCheck },
    { title: 'On The Way', value: '2', icon: Truck },
];

export default function DashboardPage() {
  const { medicines, isLoaded } = useMedicines();
  const availableMedicines = medicines.filter(m => m.verificationStatus === 'verified' && new Date(m.expiryDate) > new Date()).slice(0, 4);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome back, User!</h1>
        <p className="text-muted-foreground">
          Here's a quick overview of your LifeCare Hub activity.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Link href="/medicines" className="block">
          <Card className="hover:bg-card/90 hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-medium">Find Medicine</CardTitle>
              <Search className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Search for available medicines.
              </p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/medicines/list-new" className="block">
          <Card className="hover:bg-card/90 hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-medium">List a Medicine</CardTitle>
              <PlusCircle className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Donate your unused medicine.
              </p>
            </CardContent>
          </Card>
        </Link>
      </div>

      <div>
        <h2 className="text-2xl font-bold tracking-tight">Available Medicines</h2>
        <p className="text-muted-foreground">
          Recently listed medicines you can request.
        </p>
      </div>
      
      {!isLoaded ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-[400px] w-full" />)}
        </div>
      ) : availableMedicines.length > 0 ? (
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
    </div>
  );
}
