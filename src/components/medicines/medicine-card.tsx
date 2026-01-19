'use client';

import * as React from 'react';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { MedicineListing } from '@/lib/definitions';
import { CheckCircle, Clock, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format, parseISO } from 'date-fns';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { RequestMedicineForm } from './request-medicine-form';

const statusInfo = {
  verified: {
    icon: CheckCircle,
    label: 'Verified',
    color: 'bg-green-500',
    badgeVariant: 'default' as const,
  },
  pending: {
    icon: Clock,
    label: 'Pending',
    color: 'bg-yellow-500',
    badgeVariant: 'secondary' as const,
  },
  rejected: {
    icon: XCircle,
    label: 'Rejected',
    color: 'bg-red-500',
    badgeVariant: 'destructive' as const,
  },
};

export function MedicineCard({ medicine }: { medicine: MedicineListing }) {
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const { icon: Icon, label, badgeVariant } = statusInfo[medicine.verificationStatus];

  const expiryDate = parseISO(medicine.expiryDate);
  const isExpired = new Date() > expiryDate;

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <Card className="flex flex-col">
        <CardHeader className="p-0">
          <div className="relative h-48 w-full">
            <Image
              src={medicine.imageUrl}
              alt={`Image of ${medicine.name}`}
              fill
              className="object-cover rounded-t-lg"
              data-ai-hint={medicine.imageHint}
            />
          </div>
        </CardHeader>
        <CardContent className="flex-grow p-4 space-y-3">
          <div className="flex justify-between items-start gap-2">
              <CardTitle className="text-lg font-bold leading-tight">{medicine.name}</CardTitle>
              <div className="text-lg font-bold text-primary whitespace-nowrap">
                  {medicine.price && medicine.price > 0 ? `₹${medicine.price.toFixed(2)}` : 'Free'}
              </div>
          </div>
          <div className="space-y-1 text-sm text-muted-foreground">
              <p className={cn(isExpired ? 'text-destructive' : '')}>
                  Expires: {format(expiryDate, 'dd/MM/yyyy')}
              </p>
              <p>Packaging: {medicine.packagingStatus}</p>
              <p>Listed by: {medicine.listedBy}</p>
          </div>
           <Badge variant={badgeVariant} className="flex items-center gap-1.5 w-fit">
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
           </Badge>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <DialogTrigger asChild>
            <Button
                className="w-full"
                disabled={medicine.verificationStatus !== 'verified' || isExpired}>
                Request Medicine
            </Button>
          </DialogTrigger>
        </CardFooter>
      </Card>
       <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Request {medicine.name}</DialogTitle>
          <DialogDescription>
            Please fill out the details below to request this medicine.
          </DialogDescription>
        </DialogHeader>
        <RequestMedicineForm medicine={medicine} onFinished={() => setIsDialogOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}