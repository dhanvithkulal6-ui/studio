'use client';

import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useMedicines } from "@/context/medicine-context";
import { cn } from "@/lib/utils";
import { format, parseISO, addHours } from "date-fns";
import type { MedicineOrder } from "@/lib/definitions";
import { Truck } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

function getStatusVariant(status: MedicineOrder['status']): "default" | "secondary" | "destructive" | "outline" {
    switch (status) {
        case 'Delivered':
            return 'default';
        case 'Approved':
        case 'Out for Delivery':
            return 'secondary';
        case 'Pending Approval':
            return 'outline';
        case 'Rejected':
            return 'destructive';
        default:
            return 'outline';
    }
}

export default function OrdersPage() {
  const { orders } = useMedicines();
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Medicine Orders</h1>
        <p className="text-muted-foreground">
          Track the status of your ordered medicines. Delivery is expected within 24 hours of approval.
        </p>
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Medicine</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Date Ordered</TableHead>
              <TableHead>Est. Delivery</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => {
              const orderDate = parseISO(order.orderDate);
              const expectedDelivery = addHours(orderDate, 24);

              let trackingMessage = '';
              switch (order.status) {
                  case 'Pending Approval':
                      trackingMessage = 'Your order is currently pending approval by a pharmacist. You will be notified once it is approved.';
                      break;
                  case 'Approved':
                      trackingMessage = `Your order for ${order.medicineName} has been approved. It is being prepared for dispatch and is expected to be delivered on ${isMounted ? format(expectedDelivery, 'MMMM d, yyyy') : '...'}.`;
                      break;
                  case 'Out for Delivery':
                      trackingMessage = `Your medicine is out for delivery! It is expected to arrive today at your registered address. Our delivery partner will contact you shortly.`;
                      break;
                  case 'Delivered':
                      const deliveryDate = addHours(orderDate, 18); // Simulate delivery time
                      trackingMessage = `Your order was successfully delivered on ${isMounted ? format(deliveryDate, 'MMMM d, yyyy, h:mm a') : '...'}. We hope you are feeling better.`;
                      break;
                  case 'Rejected':
                      trackingMessage = 'Unfortunately, your order was rejected. Please check your notifications for more details or contact support.';
                      break;
                  default:
                      trackingMessage = 'No tracking information available at this moment.';
              }

              return (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.medicineName}</TableCell>
                <TableCell>{order.quantity}</TableCell>
                <TableCell>{isMounted ? format(orderDate, 'MMMM d, yyyy') : '...'}</TableCell>
                <TableCell>
                  {isMounted && ['Approved', 'Out for Delivery', 'Delivered'].includes(order.status)
                    ? format(expectedDelivery, 'MMM d, h:mm a')
                    : 'N/A'
                  }
                </TableCell>
                <TableCell>
                    <Badge variant={getStatusVariant(order.status)} className="capitalize">
                        {order.status.toLowerCase()}
                    </Badge>
                </TableCell>
                <TableCell className="text-right">
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="outline" size="sm">
                            <Truck className="mr-2 h-4 w-4" />
                            Track Delivery
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delivery Status: {order.status}</AlertDialogTitle>
                          <AlertDialogDescription>
                            {trackingMessage}
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogAction>Close</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                </TableCell>
              </TableRow>
            )})}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
