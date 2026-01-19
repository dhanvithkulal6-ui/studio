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
import { format, parseISO, addHours, isFuture } from "date-fns";
import type { MedicineOrder } from "@/lib/definitions";
import { Truck, Clock, CheckCircle, PackageCheck, XCircle } from 'lucide-react';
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
import { Skeleton } from '@/components/ui/skeleton';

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

const TrackingStep = ({ icon: Icon, title, date, isCompleted, isCurrent, isLast }: { icon: React.ElementType, title: string, date: string | null, isCompleted: boolean, isCurrent: boolean, isLast: boolean }) => {
    return (
        <div className="flex gap-4">
            <div className="flex flex-col items-center">
                <div className={cn("flex h-10 w-10 items-center justify-center rounded-full", isCompleted || isCurrent ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>
                    <Icon className="h-5 w-5" />
                </div>
                {!isLast && <div className={cn("w-0.5 flex-1", isCompleted ? 'bg-primary' : 'bg-muted')}></div>}
            </div>
            <div className="pt-1.5 flex-grow">
                <p className={cn("font-medium", isCurrent && "text-primary")}>{title}</p>
                {date && <p className="text-sm text-muted-foreground">{date}</p>}
            </div>
        </div>
    )
}

export default function OrdersPage() {
  const { orders, isLoaded } = useMedicines();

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
            {!isLoaded ? (
              [...Array(5)].map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-4 w-[150px]" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-[50px]" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-[100px]" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-[150px]" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-[100px]" /></TableCell>
                  <TableCell className="text-right"><Skeleton className="h-8 w-[120px]" /></TableCell>
                </TableRow>
              ))
            ) : (
              orders.map((order) => {
                const orderDate = parseISO(order.orderDate);
                const approvalDate = addHours(orderDate, 2); // Mock approval time is 2 hours after order
                let expectedDelivery = addHours(approvalDate, 24);

                if (order.status === 'Out for Delivery' && !isFuture(expectedDelivery)) {
                    expectedDelivery = addHours(new Date(), 8); // Set to 8 hours from now
                }
                
                const allSteps = [
                    { name: 'Pending Approval', date: order.orderDate, icon: Clock, status: 'Pending Approval' },
                    { name: 'Approved', date: approvalDate.toISOString(), icon: CheckCircle, status: 'Approved' },
                    { name: 'Out for Delivery', date: addHours(approvalDate, 6).toISOString(), icon: Truck, status: 'Out for Delivery' },
                    { name: 'Delivered', date: expectedDelivery.toISOString(), icon: PackageCheck, status: 'Delivered' },
                ];

                const currentStatusIndex = allSteps.findIndex(step => step.status === order.status);

                return (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.medicineName}</TableCell>
                  <TableCell>{order.quantity}</TableCell>
                  <TableCell>{format(orderDate, 'dd/MM/yyyy')}</TableCell>
                  <TableCell>
                    {['Approved', 'Out for Delivery', 'Delivered'].includes(order.status)
                      ? format(expectedDelivery, 'dd/MM/yyyy, h:mm a')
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
                            <AlertDialogTitle>Track Order: #{order.id.slice(-6)}</AlertDialogTitle>
                            <AlertDialogDescription>
                              {order.quantity} x {order.medicineName}
                            </AlertDialogDescription>
                          </AlertDialogHeader>

                          <div className="py-4">
                              {order.status === 'Rejected' ? (
                                  <div className="flex flex-col items-center gap-4 text-center">
                                      <XCircle className="h-16 w-16 text-destructive" />
                                      <p className="font-semibold text-lg">Order Rejected</p>
                                      <p className="text-muted-foreground text-sm">Unfortunately, your order could not be fulfilled at this time. Please contact support for more information.</p>
                                  </div>
                              ) : (
                                  <div className="flex flex-col">
                                      {allSteps.map((step, index) => (
                                          <TrackingStep
                                              key={step.name}
                                              icon={step.icon}
                                              title={step.name}
                                              date={index <= currentStatusIndex ? format(parseISO(step.date), 'dd/MM/yyyy, h:mm a') : null}
                                              isCompleted={index < currentStatusIndex}
                                              isCurrent={index === currentStatusIndex}
                                              isLast={index === allSteps.length - 1}
                                          />
                                      ))}
                                  </div>
                              )}
                          </div>

                          <AlertDialogFooter>
                            <AlertDialogAction>Close</AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                  </TableCell>
                </TableRow>
              )})
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
