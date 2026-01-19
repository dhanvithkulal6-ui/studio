'use client';

import * as React from 'react';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { MedicineListing } from '@/lib/definitions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { verifyMedicineAction } from '@/lib/actions';
import { Loader2, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import type { PharmacistAidedVerificationOutput } from '@/ai/flows/pharmacist-aided-verification';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '../ui/badge';
import { format, parseISO } from 'date-fns';
import { useMedicines } from '@/context/medicine-context';

const fileToDataUri = (file: File) => new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
});

export function VerificationCard({ medicine }: { medicine: MedicineListing }) {
    const [isVerifying, setIsVerifying] = React.useState(false);
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [verificationResult, setVerificationResult] = React.useState<PharmacistAidedVerificationOutput | null>(null);
    const [error, setError] = React.useState<string | null>(null);
    const [status, setStatus] = React.useState<'pending' | 'approved' | 'rejected'>('pending');

    const { toast } = useToast();
    const { updateMedicineStatus } = useMedicines();

    const handleVerify = async () => {
        setIsVerifying(true);
        setError(null);
        setVerificationResult(null);

        try {
            // In a real app, you'd get the image file from a URL or an upload.
            // Here, we simulate fetching the blob and creating a File object.
            const response = await fetch(medicine.imageUrl);
            const blob = await response.blob();
            const file = new File([blob], `${medicine.id}.jpg`, { type: 'image/jpeg' });
            
            const dataUri = await fileToDataUri(file);

            const formData = new FormData();
            formData.append('medicinePhotoDataUri', dataUri);
            const priceString = medicine.price && medicine.price > 0 ? `₹${medicine.price.toFixed(2)}` : 'Free';
            const details = `Name: ${medicine.name}, Batch: ${medicine.batchNumber}, Expires: ${format(parseISO(medicine.expiryDate), 'MM/dd/yyyy')}, Packaging: ${medicine.packagingStatus}, Price: ${priceString}`;
            formData.append('medicineDetails', details);

            const result = await verifyMedicineAction(formData);

            if (result.success && result.data) {
                setVerificationResult(result.data);
            } else {
                setError(result.error || "An unknown error occurred during verification.");
            }
        } catch (e) {
            setError(e instanceof Error ? e.message : "Failed to prepare data for verification.");
        } finally {
            setIsVerifying(false);
        }
    };

    const handleDecision = (decision: 'approved' | 'rejected') => {
        setIsSubmitting(true);
        setTimeout(() => {
            updateMedicineStatus(medicine.id, decision === 'approved' ? 'verified' : 'rejected');
            setStatus(decision);
            toast({
                title: `Listing ${decision}`,
                description: `The medicine "${medicine.name}" has been ${decision}.`
            });
            setIsSubmitting(false);
        }, 1000);
    }
    
    if (status !== 'pending') {
        return (
            <Card className="flex items-center justify-center p-8 bg-muted/50">
                <div className="text-center space-y-2">
                    {status === 'approved' ? <CheckCircle className="mx-auto h-12 w-12 text-green-500" /> : <XCircle className="mx-auto h-12 w-12 text-destructive" />}
                    <p className="font-medium">Listing has been {status}.</p>
                    <p className="text-sm text-muted-foreground">{medicine.name}</p>
                </div>
            </Card>
        );
    }

    return (
        <Card className="flex flex-col">
            <CardHeader>
                <div className="relative h-48 w-full">
                    <Image
                        src={medicine.imageUrl}
                        alt={`Image of ${medicine.name}`}
                        fill
                        className="object-cover rounded-lg"
                        data-ai-hint={medicine.imageHint}
                    />
                </div>
                <CardTitle className="pt-4">{medicine.name}</CardTitle>
                <CardDescription>Listed by {medicine.listedBy}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
                <div className="text-sm space-y-1">
                    <p><strong>Batch:</strong> {medicine.batchNumber}</p>
                    <p><strong>Expires:</strong> {format(parseISO(medicine.expiryDate), 'MMMM yyyy')}</p>
                    <p><strong>Packaging:</strong> {medicine.packagingStatus}</p>
                    <p><strong>Listed Price:</strong> {medicine.price && medicine.price > 0 ? `₹${medicine.price.toFixed(2)}` : 'Free'}</p>
                </div>
                
                {error && (
                    <Alert variant="destructive">
                        <AlertTriangle className="h-4 w-4" />
                        <AlertTitle>Verification Failed</AlertTitle>
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}
                
                {verificationResult && (
                    <Alert variant={verificationResult.suitabilityForDonation ? "default" : "destructive"}>
                        <AlertTitle className="flex items-center gap-2">
                            {verificationResult.suitabilityForDonation ? <CheckCircle className="text-green-500" /> : <XCircle className="text-destructive"/> }
                            AI Suggestion: {verificationResult.suitabilityForDonation ? 'Approve' : 'Reject'}
                        </AlertTitle>
                        <AlertDescription>{verificationResult.verificationResult}</AlertDescription>
                    </Alert>
                )}

            </CardContent>
            <CardFooter className="flex flex-col sm:flex-row gap-2">
                {!verificationResult && (
                    <Button onClick={handleVerify} disabled={isVerifying} className="w-full">
                        {isVerifying && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {isVerifying ? 'Analyzing...' : 'Verify with AI'}
                    </Button>
                )}
                {verificationResult && (
                    <>
                        <Button onClick={() => handleDecision('approved')} disabled={isSubmitting} className="w-full bg-green-600 hover:bg-green-700">
                             {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                             Approve
                        </Button>
                        <Button onClick={() => handleDecision('rejected')} variant="destructive" disabled={isSubmitting} className="w-full">
                             {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                             Reject
                        </Button>
                    </>
                )}
            </CardFooter>
        </Card>
    );
}
