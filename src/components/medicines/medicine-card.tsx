'use client';

import * as React from 'react';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { MedicineListing } from '@/lib/definitions';
import { CheckCircle, Clock, XCircle, Pencil, Trash2 } from 'lucide-react';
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useMedicines } from '@/context/medicine-context';
import { EditMedicineForm } from './edit-medicine-form';
import { useToast } from '@/hooks/use-toast';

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

export function MedicineCard({ medicine, showActions = false }: { medicine: MedicineListing, showActions?: boolean }) {
  const [isRequestDialogOpen, setIsRequestDialogOpen] = React.useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = React.useState(false);
  const { deleteMedicine } = useMedicines();
  const { toast } = useToast();

  const { icon: Icon, label, badgeVariant } = statusInfo[medicine.verificationStatus];

  const expiryDate = parseISO(medicine.expiryDate);
  const isExpired = new Date() > expiryDate;

  const handleDelete = () => {
    deleteMedicine(medicine.id);
    toast({
        title: "Medicine Deleted",
        description: `${medicine.name} has been removed from your inventory.`,
    });
  }

  return (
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
          {showActions ? (
            <div className="w-full grid grid-cols-2 gap-2">
              <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="w-full">
                    <Pencil className="mr-2 h-4 w-4" /> Edit
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Edit {medicine.name}</DialogTitle>
                    <DialogDescription>
                      Update the details of your medicine listing below.
                    </DialogDescription>
                  </DialogHeader>
                  <EditMedicineForm medicine={medicine} onFinished={() => setIsEditDialogOpen(false)} />
                </DialogContent>
              </Dialog>
              
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive" className="w-full">
                    <Trash2 className="mr-2 h-4 w-4" /> Delete
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently delete the listing for {medicine.name}.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          ) : (
             <Dialog open={isRequestDialogOpen} onOpenChange={setIsRequestDialogOpen}>
                <DialogTrigger asChild>
                    <Button
                        className="w-full"
                        disabled={medicine.verificationStatus !== 'verified' || isExpired}>
                        Request Medicine
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Request {medicine.name}</DialogTitle>
                        <DialogDescription>
                            Please fill out the details below to request this medicine.
                        </DialogDescription>
                    </DialogHeader>
                    <RequestMedicineForm medicine={medicine} onFinished={() => setIsRequestDialogOpen(false)} />
                </DialogContent>
            </Dialog>
          )}
        </CardFooter>
      </Card>
  );
}
