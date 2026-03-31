'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Medicine, MedicineContextType } from './types';

const MedicineContext = createContext<MedicineContextType | undefined>(undefined);

const INITIAL_MEDICINES: Medicine[] = [
  {
    id: '1',
    name: 'Aspirin',
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde0b?w=500&h=500&fit=crop',
    description: 'Pain reliever and fever reducer. Effective for headaches and inflammation.',
    expiry: '2025-12-31',
    price: 5.99,
  },
  {
    id: '2',
    name: 'Ibuprofen',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5f15714ae?w=500&h=500&fit=crop',
    description: 'Anti-inflammatory medication used for fever and pain relief.',
    expiry: '2026-06-30',
    price: 7.99,
  },
  {
    id: '3',
    name: 'Amoxicillin',
    image: 'https://images.unsplash.com/photo-1631549916768-4cb1560f90cc?w=500&h=500&fit=crop',
    description: 'Antibiotic used to treat bacterial infections.',
    expiry: '2025-11-30',
    price: 12.99,
  },
  {
    id: '4',
    name: 'Vitamin D',
    image: 'https://images.unsplash.com/photo-1535821243341-c02c2c9b58c5?w=500&h=500&fit=crop',
    description: 'Supports bone health and immune system function.',
    expiry: '2027-03-31',
    price: 9.99,
  },
  {
    id: '5',
    name: 'Metformin',
    image: 'https://images.unsplash.com/photo-1585149776414-bc2a40b9b483?w=500&h=500&fit=crop',
    description: 'First-line medication for managing type 2 diabetes.',
    expiry: '2026-01-31',
    price: 15.99,
  },
];

export function MedicineProvider({ children }: { children: ReactNode }) {
  const [medicines, setMedicines] = useState<Medicine[]>(INITIAL_MEDICINES);

  const addMedicine = (medicine: Medicine) => {
    setMedicines((prev) => [...prev, medicine]);
  };

  const removeMedicine = (id: string) => {
    setMedicines((prev) => prev.filter((medicine) => medicine.id !== id));
  };

  const updateMedicine = (id: string, updates: Partial<Medicine>) => {
    setMedicines((prev) =>
      prev.map((medicine) =>
        medicine.id === id ? { ...medicine, ...updates } : medicine
      )
    );
  };

  return (
    <MedicineContext.Provider value={{ medicines, addMedicine, removeMedicine, updateMedicine }}>
      {children}
    </MedicineContext.Provider>
  );
}

export function useMedicines(): MedicineContextType {
  const context = useContext(MedicineContext);
  if (!context) {
    throw new Error('useMedicines must be used within MedicineProvider');
  }
  return context;
}
