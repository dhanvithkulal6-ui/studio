import { VerificationCard } from "@/components/medicines/verification-card";
import { mockMedicineListings } from "@/lib/data";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Pharmacist Verification | LifeCare Hub',
};

export default function VerificationPage() {
    const pendingVerification = mockMedicineListings.filter(m => m.verificationStatus === 'pending');

    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Pharmacist Verification</h1>
                <p className="text-muted-foreground">
                    Review and verify the following medicine listings.
                </p>
            </div>
            {pendingVerification.length > 0 ? (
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
        </div>
    );
}
