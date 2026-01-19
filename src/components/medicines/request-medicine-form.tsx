'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import type { MedicineListing } from '@/lib/definitions';
import { useMedicines } from '@/context/medicine-context';

const requestFormSchema = z.object({
  customerName: z.string().min(1, "Name is required."),
  location: z.string().min(1, "Location is required."),
  phoneNumber: z.string().regex(/^\d{10}$/, "Must be a valid 10-digit phone number."),
  cause: z.string().min(10, "Please provide a brief cause (min. 10 characters)."),
  paymentMethod: z.enum(['cod', 'online'], { required_error: "Please select a payment method." }),
  quantity: z.coerce.number().min(1, "Quantity must be at least 1."),
});

type RequestFormValues = z.infer<typeof requestFormSchema>;

export function RequestMedicineForm({ medicine, onFinished }: { medicine: MedicineListing, onFinished: () => void }) {
  const { toast } = useToast();
  const { addOrder } = useMedicines();
  const form = useForm<RequestFormValues>({
    resolver: zodResolver(requestFormSchema),
    defaultValues: {
      customerName: '',
      location: '',
      phoneNumber: '',
      cause: '',
      quantity: 1,
    },
  });

  function onSubmit(data: RequestFormValues) {
    addOrder({
      medicineName: medicine.name,
      quantity: data.quantity,
    });
    toast({
      title: "Request Submitted!",
      description: `Your request for ${medicine.name} has been submitted.`,
    });
    onFinished();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="customerName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name</FormLabel>
              <FormControl>
                <Input placeholder="John Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="location"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Location</FormLabel>
              <FormControl>
                <Input placeholder="Your city and area" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="phoneNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel>10-Digit Phone Number</FormLabel>
              <FormControl>
                <Input type="tel" placeholder="9876543210" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="cause"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Cause for request</FormLabel>
              <FormControl>
                <Textarea placeholder="Briefly explain why you need this medicine." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="quantity"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Quantity</FormLabel>
                <FormControl>
                  <Input type="number" min="1" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="paymentMethod"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Payment Method</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="flex flex-col space-y-1 pt-2"
                  >
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="cod" />
                      </FormControl>
                      <FormLabel className="font-normal">
                        Cash on Delivery
                      </FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="online" disabled={!medicine.price || medicine.price <= 0} />
                      </FormControl>
                      <FormLabel className="font-normal">
                        Online Payment {(!medicine.price || medicine.price <= 0) && '(N/A for free items)'}
                      </FormLabel>
                    </FormItem>
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <Button type="submit" className="w-full">
          Submit Request
        </Button>
      </form>
    </Form>
  );
}
