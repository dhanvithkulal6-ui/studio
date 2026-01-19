'use client';

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Pharmacy } from '@/lib/definitions';
import { MapPin, User, Mail } from 'lucide-react';

export function PharmacyCard({ pharmacy }: { pharmacy: Pharmacy }) {
  return (
      <Card className="flex flex-col">
        <CardHeader className="p-0">
          <div className="relative h-40 w-full">
            <Image
              src={pharmacy.imageUrl}
              alt={`Image of ${pharmacy.name}`}
              fill
              className="object-cover rounded-t-lg"
              data-ai-hint={pharmacy.imageHint}
            />
          </div>
        </CardHeader>
        <CardContent className="flex-grow p-4 space-y-3">
            <CardTitle className="text-lg font-bold leading-tight">{pharmacy.name}</CardTitle>
            <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{pharmacy.location}</span>
                </div>
                <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span>{pharmacy.representative}</span>
                </div>
            </div>
             <Button variant="outline" className="w-full mt-2">
                <Mail className="mr-2 h-4 w-4" /> Contact
            </Button>
        </CardContent>
      </Card>
  );
}
