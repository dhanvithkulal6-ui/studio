import { NewMedicineForm } from "@/components/medicines/new-medicine-form";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'List a New Medicine | LifeCare Hub',
};

export default function ListNewMedicinePage() {
    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">List a New Medicine</h1>
                <p className="text-muted-foreground mt-1">
                    Fill out the form below to donate your unused medicine. Please ensure all details are accurate.
                </p>
            </div>
            <NewMedicineForm />
        </div>
    );
}
