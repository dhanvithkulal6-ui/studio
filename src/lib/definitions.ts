export type MedicineListing = {
  id: string;
  name: string;
  batchNumber: string;
  expiryDate: string;
  packagingStatus: string;
  imageUrl: string;
  imageHint: string;
  verificationStatus: 'verified' | 'pending' | 'rejected';
  listedBy: string;
  price?: number;
};

export type User = {
    id: string;
    name: string;
    email: string;
    role: 'patient' | 'pharmacist' | 'admin';
};

export type MedicineOrder = {
    id: string;
    medicineName: string;
    quantity: number;
    orderDate: string;
    status: 'Pending Approval' | 'Approved' | 'Out for Delivery' | 'Delivered' | 'Rejected';
};

export type Pharmacy = {
  id: string;
  name: string;
  location: string;
  representative: string;
  imageUrl: string;
  imageHint: string;
};
