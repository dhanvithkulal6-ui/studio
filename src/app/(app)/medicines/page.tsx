'use client';

import * as React from 'react';
import { Input } from '@/components/ui/input';
import { MedicineCard } from '@/components/medicines/medicine-card';
import { mockMedicineListings } from '@/lib/data';
import type { MedicineListing } from '@/lib/definitions';
import { Search } from 'lucide-react';

export default function MedicinesPage() {
  const [searchQuery, setSearchQuery] = React.useState('');
  
  const filteredMedicines = mockMedicineListings.filter(medicine =>
    medicine.name.toLowerCase().includes(searchQuery.toLowerCase()) && new Date(medicine.expiryDate) > new Date()
  );

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Find a Medicine</h1>
        <p className="text-muted-foreground">
          Search for available medicines donated by our community.
        </p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search for medicines..."
          className="w-full pl-10"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {filteredMedicines.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredMedicines.map((medicine) => (
            <MedicineCard key={medicine.id} medicine={medicine} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
            <p className="text-muted-foreground">No medicines found for your search.</p>
        </div>
      )}
    </div>
  );
}
