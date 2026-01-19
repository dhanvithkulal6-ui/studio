'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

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
import { Card, CardContent } from '../ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { useMedicines } from '@/context/medicine-context';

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
  medicinePhoto: z.any().refine(files => files?.length === 1, "A photo of the medicine is required."),
});

export function NewMedicineForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const { addMedicine } = useMedicines();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      batchNumber: "",
      expiryDate: "",
      packagingStatus: "",
      price: 0.00,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
        const { medicinePhoto, ...medicineData } = values;
        addMedicine(medicineData);
        toast({
            title: "Medicine Listed!",
            description: `${values.name} has been added to your inventory.`,
        });
        form.reset();
        // Reset file input manually
        const fileInput = document.getElementById('medicinePhoto') as HTMLInputElement;
        if(fileInput) fileInput.value = '';
        setIsSubmitting(false);
    }, 1000);
  }

  return (
    <Card>
        <CardContent className="p-6">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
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
                <FormField
                    control={form.control}
                    name="medicinePhoto"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Medicine Photo</FormLabel>
                        <FormControl>
                            <Input id="medicinePhoto" type="file" accept="image/*" onChange={(e) => field.onChange(e.target.files)} />
                        </FormControl>
                        <FormDescription>Upload a clear photo of the medicine box and label.</FormDescription>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {isSubmitting ? 'Submitting...' : 'List Medicine for Donation'}
                </Button>
                </form>
            </Form>
        </CardContent>
    </Card>
  );
}
