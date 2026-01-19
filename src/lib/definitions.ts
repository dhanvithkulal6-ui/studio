export type MedicineListing = {
  id: string;
  name: string;
  batchNumber: string;
  expiryDate: string;
  storageConditions: string;
  packagingStatus: string;
  imageUrl: string;
  imageHint: string;
  verificationStatus: 'verified' | 'pending' | 'rejected';
  listedBy: string;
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
