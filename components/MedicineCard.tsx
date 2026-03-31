'use client';

import React from 'react';
import Image from 'next/image';
import { Medicine } from '@/lib/types';

interface MedicineCardProps {
  medicine: Medicine;
  onRemove?: (id: string) => void;
  showRemoveButton?: boolean;
}

export function MedicineCard({ medicine, onRemove, showRemoveButton = false }: MedicineCardProps) {
  const isExpiringSoon = new Date(medicine.expiry) < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  const isExpired = new Date(medicine.expiry) < new Date();

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group hover:scale-105 transform">
      <div className="relative h-48 w-full overflow-hidden bg-gray-100">
        <Image
          src={medicine.image}
          alt={medicine.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {isExpired && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
            EXPIRED
          </div>
        )}
        {isExpiringSoon && !isExpired && (
          <div className="absolute top-2 right-2 bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
            EXPIRING SOON
          </div>
        )}
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">{medicine.name}</h3>
        
        <p className="text-sm text-gray-600 mb-3 line-clamp-2 h-10">{medicine.description}</p>

        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-gray-500">Expiry Date</p>
            <p className={`font-semibold ${isExpired ? 'text-red-600' : isExpiringSoon ? 'text-yellow-600' : 'text-green-600'}`}>
              {new Date(medicine.expiry).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </p>
          </div>
          {medicine.price && (
            <div className="text-right">
              <p className="text-xs text-gray-500">Price</p>
              <p className="text-xl font-bold text-blue-600">${medicine.price.toFixed(2)}</p>
            </div>
          )}
        </div>

        {showRemoveButton && onRemove && (
          <button
            onClick={() => onRemove(medicine.id)}
            className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 flex items-center justify-center gap-2"
          >
            <span>Remove</span>
            <span>✕</span>
          </button>
        )}
      </div>
    </div>
  );
}
