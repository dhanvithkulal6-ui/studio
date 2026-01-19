'use client';

import { VerificationCard } from "@/components/medicines/verification-card";
import { PharmacyCard } from "@/components/pharmacies/pharmacy-card";
import { useMedicines } from "@/context/medicine-context";
import { mockPharmacies } from "@/lib/data";
import { Skeleton } from '@/components/ui/skeleton';

export default function VerificationPage() {
    const { medicines, isLoaded } = useMedicines();
    const pendingVerification = medicines.filter(m => m.verificationStatus === 'pending');
    const pharmacies = mockPharmacies;

    return (
        <div className="flex flex-col gap-12">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Pharmacist Verification</h1>
                <p className="text-muted-foreground">
                    Review and verify the following medicine listings.
                </p>
            </div>
            {!isLoaded ? (
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-[450px] w-full" />)}
                </div>
            ) : pendingVerification.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {pendingVerification.map(medicine => (
                        <VerificationCard key={medicine.id} medicine={medicine} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 rounded-lg border border-dashed">
                    <p className="text-muted-foreground">No medicines are currently pending verification.</p>
                </div>
            )}
            
            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-4">Verified Pharmacies & NGOs</h2>
              <p className="text-muted-foreground mb-6">
                A network of trusted partners helping us verify and distribute medicines.
              </p>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {pharmacies.map(pharmacy => (
                  <PharmacyCard key={pharmacy.id} pharmacy={pharmacy} />
                ))}
              </div>
            </div>
        </div>
    );
}
