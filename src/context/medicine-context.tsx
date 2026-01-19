'use client';

import * as React from 'react';
import type { MedicineListing, MedicineOrder } from '@/lib/definitions';
import { mockMedicineListings, mockMedicineOrders } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type NewMedicineInput = {
    name: string;
    batchNumber: string;
    expiryDate: string; // DD/MM/YYYY
    packagingStatus: string;
    price?: number;
};

type NewOrderInput = {
    medicineName: string;
    quantity: number;
};

type MedicineContextType = {
  medicines: MedicineListing[];
  addMedicine: (medicine: NewMedicineInput) => void;
  orders: MedicineOrder[];
  addOrder: (order: NewOrderInput) => void;
};

const MedicineContext = React.createContext<MedicineContextType | undefined>(undefined);

export function MedicineProvider({ children }: { children: React.ReactNode }) {
  const [medicines, setMedicines] = React.useState<MedicineListing[]>(mockMedicineListings);
  const [orders, setOrders] = React.useState<MedicineOrder[]>(mockMedicineOrders);

  const addMedicine = (newMedicineData: NewMedicineInput) => {
    setMedicines(prevMedicines => {
        const usedImageUrls = prevMedicines.map(m => m.imageUrl);
        const availableImages = PlaceHolderImages.filter(img => !usedImageUrls.includes(img.imageUrl));
        let randomImage;
        if (availableImages.length > 0) {
            randomImage = availableImages[Math.floor(Math.random() * availableImages.length)];
        } else {
            randomImage = { imageUrl: `https://picsum.photos/seed/${Math.random()}/600/400`, imageHint: 'medicine box' };
        }

        const newMedicine: MedicineListing = {
            id: (prevMedicines.length + 1).toString(),
            name: newMedicineData.name,
            batchNumber: newMedicineData.batchNumber,
            packagingStatus: newMedicineData.packagingStatus,
            price: newMedicineData.price || 0,
            imageUrl: randomImage.imageUrl,
            imageHint: randomImage.imageHint,
            verificationStatus: 'verified', // As per previous request
            listedBy: 'User', // Simulate current user
            // The form gives DD/MM/YYYY, convert to ISO string
            expiryDate: new Date(newMedicineData.expiryDate.split('/').reverse().join('-')).toISOString(),
        };
        return [newMedicine, ...prevMedicines];
    });
  };

  const addOrder = (newOrderData: NewOrderInput) => {
    const newOrder: MedicineOrder = {
        id: `req${orders.length + 1}`,
        medicineName: newOrderData.medicineName,
        quantity: newOrderData.quantity,
        orderDate: new Date().toISOString(),
        status: 'Pending Approval',
    };
    setOrders(prevOrders => [newOrder, ...prevOrders]);
  };

  return (
    <MedicineContext.Provider value={{ medicines, addMedicine, orders, addOrder }}>
      {children}
    </MedicineContext.Provider>
  );
}

export function useMedicines() {
  const context = React.useContext(MedicineContext);
  if (context === undefined) {
    throw new Error('useMedicines must be used within a MedicineProvider');
  }
  return context;
}
