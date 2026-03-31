export interface Medicine {
  id: string;
  name: string;
  image: string;
  description: string;
  expiry: string;
  price?: number;
}

export interface MedicineContextType {
  medicines: Medicine[];
  addMedicine: (medicine: Medicine) => void;
  removeMedicine: (id: string) => void;
  updateMedicine: (id: string, medicine: Partial<Medicine>) => void;
}
