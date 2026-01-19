'use client';

import { MedicineCard } from '@/components/medicines/medicine-card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { useMedicines } from '@/context/medicine-context';
import { Skeleton } from '@/components/ui/skeleton';

export default function InventoryPage() {
  const { medicines, isLoaded } = useMedicines();
  const userListings = medicines.filter(m => m.listedBy === 'User' && new Date(m.expiryDate) > new Date());

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Inventory</h1>
          <p className="text-muted-foreground">
            An overview of the medicines you have listed for donation.
          </p>
        </div>
        <Button asChild>
          <Link href="/medicines/list-new">
            <PlusCircle className="mr-2 h-4 w-4" />
            List a New Medicine
          </Link>
        </Button>
      </div>
      
      {!isLoaded ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-[400px] w-full" />)}
        </div>
      ) : userListings.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {userListings.map((medicine) => (
            <MedicineCard key={medicine.id} medicine={medicine} showActions={true} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 rounded-lg border border-dashed">
            <p className="text-muted-foreground">You have not listed any medicines yet.</p>
             <Button asChild className="mt-4">
              <Link href="/medicines/list-new">
                <PlusCircle className="mr-2 h-4 w-4" />
                List Your First Medicine
              </Link>
            </Button>
        </div>
      )}
    </div>
  );
}
