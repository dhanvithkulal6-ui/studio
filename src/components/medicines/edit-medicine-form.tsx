'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format, parseISO } from 'date-fns';

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { useMedicines } from '@/context/medicine-context';
import type { MedicineListing } from '@/lib/definitions';

const formSchema = z.object({
  name: z.string().min(3, "Medicine name must be at least 3 characters long."),
  batchNumber: z.string().min(1, "Batch number is required."),
  expiryDate: z.string()
    .regex(/^\d{2}\/\d{2}\/\d{4}$/, "Date must be in DD/MM/YYYY format.")
    .refine(val => {
        const [day, month, year] = val.split('/').map(Number);
        const date = new Date(year, month - 1, day);
        return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
    }, {
        message: "Please enter a valid date."
    })
    .refine(val => {
        const [day, month, year] = val.split('/').map(Number);
        const expiry = new Date(year, month - 1, day);
        
        const sixMonthsFromNow = new Date();
        sixMonthsFromNow.setHours(0, 0, 0, 0); // Start of today
        sixMonthsFromNow.setMonth(sixMonthsFromNow.getMonth() + 6);

        return expiry > sixMonthsFromNow;
    }, {
        message: "Expiry date must be at least 6 months from now."
    }),
  packagingStatus: z.string().min(3, "Packaging status is required."),
  price: z.coerce.number().min(0, "Price must be a positive number.").optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function EditMedicineForm({ medicine, onFinished }: { medicine: MedicineListing, onFinished: () => void }) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const { updateMedicine } = useMedicines();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: medicine.name,
      batchNumber: medicine.batchNumber,
      expiryDate: format(parseISO(medicine.expiryDate), 'dd/MM/yyyy'),
      packagingStatus: medicine.packagingStatus,
      price: medicine.price || 0,
    },
  });

  function onSubmit(values: FormValues) {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
        updateMedicine({ id: medicine.id, ...values });
        toast({
            title: "Medicine Updated!",
            description: `${values.name} has been updated.`,
        });
        setIsSubmitting(false);
        onFinished();
    }, 1000);
  }

  return (
    <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
              <FormItem>
                  <FormLabel>Medicine Name</FormLabel>
                  <FormControl>
                  <Input placeholder="e.g., Paracetamol 500mg" {...field} />
                  </FormControl>
                  <FormMessage />
              </FormItem>
              )}
          />
          <FormField
              control={form.control}
              name="batchNumber"
              render={({ field }) => (
              <FormItem>
                  <FormLabel>Batch Number</FormLabel>
                  <FormControl>
                  <Input placeholder="e.g., BATCH12345" {...field} />
                  </FormControl>
                  <FormMessage />
              </FormItem>
              )}
          />
          <FormField
              control={form.control}
              name="expiryDate"
              render={({ field }) => (
              <FormItem>
                  <FormLabel>Expiry Date</FormLabel>
                  <FormControl>
                      <Input placeholder="DD/MM/YYYY" {...field} />
                  </FormControl>
                  <FormDescription>Must be at least 6 months from today. Use DD/MM/YYYY format.</FormDescription>
                  <FormMessage />
              </FormItem>
              )}
          />
          <FormField
              control={form.control}
              name="packagingStatus"
              render={({ field }) => (
              <FormItem>
                  <FormLabel>Packaging Status</FormLabel>
                  <FormControl>
                  <Input placeholder="e.g., Sealed, Unopened box" {...field} />
                  </FormControl>
                  <FormMessage />
              </FormItem>
              )}
          />
          <FormField
              control={form.control}
              name="price"
              render={({ field }) => (
              <FormItem>
                  <FormLabel>Price in Rupees (Optional)</FormLabel>
                  <FormControl>
                  <Input type="number" placeholder="0.00" {...field} />
                  </FormControl>
                  <FormDescription>
                      Enter a price in Rupees (₹) to cover costs, or leave as 0 for a free donation.
                  </FormDescription>
                  <FormMessage />
              </FormItem>
              )}
          />
          <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isSubmitting ? 'Saving...' : 'Save Changes'}
          </Button>
        </form>
    </Form>
  );
}
