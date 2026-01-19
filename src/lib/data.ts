import type { MedicineListing, MedicineOrder, Pharmacy } from './definitions';
import placeholderData from './placeholder-images.json';
import { subDays, subHours } from 'date-fns';

const PlaceHolderImages = placeholderData.placeholderImages;

const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || 'https://images.unsplash.com/photo-1628771065518-1d82f326d4d7?q=80&w=1080';

export const mockMedicineListings: MedicineListing[] = [
  {
    id: '1',
    name: 'Paracetamol 500mg',
    batchNumber: 'P78901',
    expiryDate: '2025-03-20T12:00:00.000Z',
    packagingStatus: 'Sealed',
    imageUrl: getImage('paracetamol'),
    imageHint: 'medicine pills',
    verificationStatus: 'verified',
    listedBy: 'Jane Doe',
    price: 0,
  },
  {
    id: '2',
    name: 'Amoxicillin 250mg',
    batchNumber: 'A12345',
    expiryDate: '2025-07-20T12:00:00.000Z',
    packagingStatus: 'Sealed',
    imageUrl: getImage('amoxicillin'),
    imageHint: 'capsule bottle',
    verificationStatus: 'verified',
    listedBy: 'John Smith',
    price: 5.00,
  },
  {
    id: '3',
    name: 'Ibuprofen 200mg',
    batchNumber: 'I67890',
    expiryDate: '2025-01-20T12:00:00.000Z',
    packagingStatus: 'Slightly damaged box',
    imageUrl: getImage('ibuprofen'),
    imageHint: 'blister pack',
    verificationStatus: 'verified',
    listedBy: 'Emily White',
    price: 3.50,
  },
  {
    id: '4',
    name: 'Cough Syrup',
    batchNumber: 'CS54321',
    expiryDate: '2025-05-20T12:00:00.000Z',
    packagingStatus: 'Sealed',
    imageUrl: getImage('cough-syrup'),
    imageHint: 'syrup bottle',
    verificationStatus: 'verified',
    listedBy: 'Michael Green',
    price: 0,
  },
  {
    id: '5',
    name: 'Atorvastatin 40mg',
    batchNumber: 'ATV9876',
    expiryDate: '2026-07-20T12:00:00.000Z',
    packagingStatus: 'Sealed',
    imageUrl: getImage('atorvastatin'),
    imageHint: 'medicine box',
    verificationStatus: 'verified',
    listedBy: 'Sarah Johnson',
    price: 12.00,
  },
  {
    id: '6',
    name: 'Metformin 500mg',
    batchNumber: 'MET5544',
    expiryDate: '2026-01-20T12:00:00.000Z',
    packagingStatus: 'Open box, sealed blisters',
    imageUrl: getImage('metformin'),
    imageHint: 'pill bottle',
    verificationStatus: 'verified',
    listedBy: 'David Brown',
    price: 0,
  },
  {
    id: '7',
    name: 'Salbutamol Inhaler',
    batchNumber: 'SAL1122',
    expiryDate: '2025-11-20T12:00:00.000Z',
    packagingStatus: 'Sealed',
    imageUrl: getImage('salbutamol-inhaler'),
    imageHint: 'asthma inhaler',
    verificationStatus: 'verified',
    listedBy: 'Chris Lee',
    price: 15.00,
  },
  {
    id: '8',
    name: 'Omeprazole 20mg',
    batchNumber: 'OMP3344',
    expiryDate: '2026-04-20T12:00:00.000Z',
    packagingStatus: 'Sealed',
    imageUrl: getImage('omeprazole'),
    imageHint: 'medicine capsules',
    verificationStatus: 'pending',
    listedBy: 'Patricia Williams',
    price: 8.00,
  }
];

export function getMockMedicineOrders(): MedicineOrder[] {
  const now = new Date();
  return [
      {
          id: 'req1',
          medicineName: 'Paracetamol 500mg',
          orderDate: subDays(now, 2).toISOString(),
          status: 'Delivered',
          quantity: 1,
      },
      {
          id: 'req2',
          medicineName: 'Salbutamol Inhaler',
          orderDate: subHours(now, 12).toISOString(),
          status: 'Out for Delivery',
          quantity: 2,
      },
      {
          id: 'req5',
          medicineName: 'Ibuprofen 200mg',
          orderDate: subHours(now, 18).toISOString(),
          status: 'Out for Delivery',
          quantity: 1,
      },
      {
          id: 'req3',
          medicineName: 'Metformin 500mg',
          orderDate: subHours(now, 4).toISOString(),
          status: 'Approved',
          quantity: 1,
      },
      {
          id: 'req4',
          medicineName: 'Omeprazole 20mg',
          orderDate: subHours(now, 1).toISOString(),
          status: 'Pending Approval',
          quantity: 1,
      },
  ];
};

export const mockPharmacies: Pharmacy[] = [
  {
    id: 'ph-1',
    name: 'Wellness Pharmacy',
    location: 'Mumbai, MH',
    representative: 'Anjali Sharma',
    imageUrl: getImage('pharmacy-1'),
    imageHint: 'pharmacy interior',
  },
  {
    id: 'ph-2',
    name: 'City Health Center',
    location: 'Delhi, DL',
    representative: 'Vikram Singh',
    imageUrl: getImage('pharmacy-2'),
    imageHint: 'pharmacy store',
  },
  {
    id: 'ph-3',
    name: 'Community Care Pharma',
    location: 'Bangalore, KA',
    representative: 'Priya Rao',
    imageUrl: getImage('pharmacy-3'),
    imageHint: 'pharmacist counter',
  }
];
