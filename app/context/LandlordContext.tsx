'use client';

import { createContext, useContext, ReactNode, useState, useEffect } from 'react';
import axios from 'axios';
import { Property } from './AppContext';
import { useAuth, API_URL } from './AuthContext';

type LandlordContextType = {
  properties: Property[];
  addProperty: (property: Omit<Property, 'id' | 'status'>) => void;
  draftProperty: Omit<Property, 'id' | 'status'> | null;
  setDraftProperty: (property: Omit<Property, 'id' | 'status'> | null) => void;
  stats: {
    totalProperties: number;
    occupied: number;
    viewed: number;
    monthlyIncome: number;
    pendingPayment: number;
    newViewRequests: number;
  };
};

const LandlordContext = createContext<LandlordContextType | undefined>(undefined);

export function LandlordProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [properties, setProperties] = useState<Property[]>([]);
  const [draftProperty, setDraftProperty] = useState<Omit<Property, 'id' | 'status'> | null>(null);

  useEffect(() => {
    const fetchMyProperties = async () => {
      if (!user?.token) return;
      try {
        const response = await axios.get(`${API_URL}/properties/my-properties`, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setProperties(response.data);
      } catch (error) {
        console.error('Failed to fetch landlord properties', error);
      }
    };
    fetchMyProperties();
  }, [user]);

  const addProperty = (prop: any) => {
    // This is now handled in the submit page directly
  };

  // Compute stats dynamically
  const dynamicMonthlyIncome = properties.reduce((sum, p) => sum + p.rent, 0);

  return (
    <LandlordContext.Provider value={{
      properties,
      addProperty,
      draftProperty,
      setDraftProperty,
      stats: {
        totalProperties: properties.length,
        occupied: properties.filter(p => p.status === 'Rented').length,
        viewed: properties.filter(p => p.status === 'Viewed').length,
        monthlyIncome: dynamicMonthlyIncome,
        pendingPayment: 0,
        newViewRequests: 0
      }
    }}>
      {children}
    </LandlordContext.Provider>
  );
}

export function useLandlord() {
  const context = useContext(LandlordContext);
  if (context === undefined) {
    throw new Error('useLandlord must be used within a LandlordProvider');
  }
  return context;
}
