'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { add } from 'date-fns';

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
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from '../ui/card';
import { DatePicker } from '../ui/date-picker';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

const sixMonthsFromNow = add(new Date(), { months: 6 });

const formSchema = z.object({
  name: z.string().min(3, "Medicine name must be at least 3 characters long."),
  batchNumber: z.string().min(1, "Batch number is required."),
  expiryDate: z.date().min(sixMonthsFromNow, "Expiry date must be at least 6 months from now."),
  storageConditions: z.string().min(5, "Storage conditions must be described."),
  packagingStatus: z.string().min(3, "Packaging status is required."),
  medicinePhoto: z.any().refine(files => files?.length === 1, "A photo of the medicine is required."),
});

export function NewMedicineForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      batchNumber: "",
      storageConditions: "",
      packagingStatus: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
        console.log(values);
        toast({
            title: "Medicine Listed!",
            description: `${values.name} has been submitted for verification.`,
        });
        form.reset();
        // Reset file input manually
        const fileInput = document.getElementById('medicinePhoto') as HTMLInputElement;
        if(fileInput) fileInput.value = '';
        setIsSubmitting(false);
    }, 2000);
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
                    <FormItem className="flex flex-col">
                        <FormLabel>Expiry Date</FormLabel>
                        <FormControl>
                            <DatePicker value={field.value} onSelect={field.onChange} />
                        </FormControl>
                        <FormDescription>Must be at least 6 months from today.</FormDescription>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="storageConditions"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Storage Conditions</FormLabel>
                        <FormControl>
                        <Textarea placeholder="e.g., Store in a cool, dry place." {...field} />
                        </FormControl>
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
