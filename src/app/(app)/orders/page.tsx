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
import { mockMedicineOrders } from "@/lib/data"
import { cn } from "@/lib/utils";
import { format, parseISO, addHours } from "date-fns";
import type { MedicineOrder } from "@/lib/definitions";
import type { Metadata } from 'next';
import { Truck } from 'lucide-react';

export const metadata: Metadata = {
    title: 'My Orders | LifeCare Hub',
};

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
            {mockMedicineOrders.map((order) => {
              const orderDate = parseISO(order.orderDate);
              const expectedDelivery = addHours(orderDate, 24);

              return (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.medicineName}</TableCell>
                <TableCell>{order.quantity}</TableCell>
                <TableCell>{format(orderDate, 'MMMM d, yyyy')}</TableCell>
                <TableCell>
                  {['Approved', 'Out for Delivery', 'Delivered'].includes(order.status)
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
                    <Button variant="outline" size="sm" disabled={order.status !== 'Out for Delivery'}>
                        <Truck className="mr-2 h-4 w-4" />
                        Track Delivery
                    </Button>
                </TableCell>
              </TableRow>
            )})}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
