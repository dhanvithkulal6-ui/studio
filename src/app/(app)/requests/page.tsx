import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge";
import { mockMedicineRequests } from "@/lib/data"
import { cn } from "@/lib/utils";
import { format, parseISO } from "date-fns";
import type { MedicineRequest } from "@/lib/definitions";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'My Requests | LifeCare Hub',
};

function getStatusVariant(status: MedicineRequest['status']): "default" | "secondary" | "destructive" | "outline" {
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

export default function RequestsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Medicine Requests</h1>
        <p className="text-muted-foreground">
          Track the status of your requested medicines.
        </p>
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Medicine</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Date Requested</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockMedicineRequests.map((request) => (
              <TableRow key={request.id}>
                <TableCell className="font-medium">{request.medicineName}</TableCell>
                <TableCell>{request.quantity}</TableCell>
                <TableCell>{format(parseISO(request.requestDate), 'MMMM d, yyyy')}</TableCell>
                <TableCell className="text-right">
                    <Badge variant={getStatusVariant(request.status)} className="capitalize">
                        {request.status.toLowerCase()}
                    </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
