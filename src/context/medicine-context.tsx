'use client';

import * as React from 'react';
import type { MedicineListing, MedicineOrder } from '@/lib/definitions';
import { mockMedicineListings, getMockMedicineOrders } from '@/lib/data';
import placeholderData from '@/lib/placeholder-images.json';

const PlaceHolderImages = placeholderData.placeholderImages;

type NewMedicineInput = {
    name: string;
    batchNumber: string;
    expiryDate: string; // DD/MM/YYYY
    packagingStatus: string;
    price?: number;
};

type UpdateMedicineInput = {
    id: string;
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
  updateMedicine: (medicine: UpdateMedicineInput) => void;
  deleteMedicine: (medicineId: string) => void;
  updateMedicineStatus: (medicineId: string, status: 'verified' | 'rejected') => void;
  orders: MedicineOrder[];
  addOrder: (order: NewOrderInput) => void;
  isLoaded: boolean;
};

const MedicineContext = React.createContext<MedicineContextType | undefined>(undefined);

export function MedicineProvider({ children }: { children: React.ReactNode }) {
  const [medicines, setMedicines] = React.useState<MedicineListing[]>(mockMedicineListings);
  const [orders, setOrders] = React.useState<MedicineOrder[]>([]);
  const [isLoaded, setIsLoaded] = React.useState(false);

  // On mount (client-side only), load data from localStorage
  React.useEffect(() => {
    try {
      const storedMedicines = localStorage.getItem('medicines');
      // If we have data in localStorage, parse and use it
      if (storedMedicines) {
        setMedicines(JSON.parse(storedMedicines));
      }
      
      const storedOrders = localStorage.getItem('orders');
      if (storedOrders) {
        setOrders(JSON.parse(storedOrders));
      } else {
        setOrders(getMockMedicineOrders());
      }
    } catch (error) {
      console.error("Failed to load data from localStorage", error);
      // If there's an error (e.g., corrupted data), we'll just use the mock data.
    }
    // Mark as loaded so we can start persisting changes
    setIsLoaded(true);
  }, []);

  // Persist medicines to localStorage whenever they change
  React.useEffect(() => {
    // Only save to localStorage after initial load is complete
    if (isLoaded) {
        try {
            localStorage.setItem('medicines', JSON.stringify(medicines));
        } catch (error) {
            console.error("Failed to save medicines to localStorage", error);
        }
    }
  }, [medicines, isLoaded]);

  // Persist orders to localStorage whenever they change
  React.useEffect(() => {
    if (isLoaded) {
        try {
            localStorage.setItem('orders', JSON.stringify(orders));
        } catch (error) {
            console.error("Failed to save orders to localStorage", error);
        }
    }
  }, [orders, isLoaded]);

  const addMedicine = (newMedicineData: NewMedicineInput) => {
    setMedicines(prevMedicines => {
        // Pick a random image from the placeholder list for any new medicine.
        const randomImage = PlaceHolderImages[Math.floor(Math.random() * PlaceHolderImages.length)];

        const newMedicine: MedicineListing = {
            id: `med-${Date.now()}`,
            name: newMedicineData.name,
            batchNumber: newMedicineData.batchNumber,
            packagingStatus: newMedicineData.packagingStatus,
            price: newMedicineData.price || 0,
            imageUrl: randomImage.imageUrl,
            imageHint: randomImage.imageHint,
            verificationStatus: 'pending',
            listedBy: 'User',
            expiryDate: new Date(newMedicineData.expiryDate.split('/').reverse().join('-')).toISOString(),
        };
        return [newMedicine, ...prevMedicines];
    });
  };

  const updateMedicine = (updatedMedicineData: UpdateMedicineInput) => {
    setMedicines(prevMedicines =>
      prevMedicines.map(m => {
        if (m.id === updatedMedicineData.id) {
          return {
            ...m,
            ...updatedMedicineData,
            expiryDate: new Date(updatedMedicineData.expiryDate.split('/').reverse().join('-')).toISOString(),
          };
        }
        return m;
      })
    );
  };
  
  const updateMedicineStatus = (medicineId: string, status: 'verified' | 'rejected') => {
    setMedicines(prevMedicines =>
      prevMedicines.map(m =>
        m.id === medicineId ? { ...m, verificationStatus: status } : m
      )
    );
  };

  const deleteMedicine = (medicineId: string) => {
    setMedicines(prevMedicines => prevMedicines.filter(m => m.id !== medicineId));
  };


  const addOrder = (newOrderData: NewOrderInput) => {
    const newOrder: MedicineOrder = {
        id: `req-${Date.now()}`,
        medicineName: newOrderData.medicineName,
        quantity: newOrderData.quantity,
        orderDate: new Date().toISOString(),
        status: 'Pending Approval',
    };
    setOrders(prevOrders => [newOrder, ...prevOrders]);
  };

  return (
    <MedicineContext.Provider value={{ medicines, addMedicine, updateMedicine, deleteMedicine, updateMedicineStatus, orders, addOrder, isLoaded }}>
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
