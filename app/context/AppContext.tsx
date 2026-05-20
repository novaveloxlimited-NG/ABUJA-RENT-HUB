'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import axios from 'axios';
import { io, Socket } from 'socket.io-client';
import { API_URL } from './AuthContext';

// Reuse Property type from before, slightly enhanced
export type Property = {
  id: string;
  title: string;
  type?: string;
  location: string;
  bedrooms: string;
  rent: number;
  status: 'Viewed' | 'Rented' | 'Requested' | 'New' | 'Available';
  images: string[];
  description?: string;
  amenities?: string[];
  serviceCharge?: number;
  cautionFee?: number;
  viewingDays?: string;
  viewingTime?: string;
  landlord?: {
    _id: string;
    fullName: string;
    phone: string;
    email: string;
  };
};

type AppContextType = {
  properties: Property[];
  addProperty: (property: Omit<Property, 'id' | 'status'>) => void;
  savedPropertyIds: string[];
  toggleSavedProperty: (id: string) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [properties, setProperties] = useState<Property[]>([]);
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    // Connect to Socket.io
    const newSocket = io('http://localhost:5001');
    setSocket(newSocket);

    // Fetch initial properties
    const fetchProperties = async () => {
      try {
        const response = await axios.get(`${API_URL}/properties`);
        setProperties(response.data);
      } catch (error) {
        console.error('Failed to fetch properties:', error);
      }
    };
    fetchProperties();

    // Listen for new properties
    newSocket.on('new_property', (property: Property) => {
      setProperties(prev => [property, ...prev]);
    });

    return () => {
      newSocket.disconnect();
    };
  }, []);

  const [savedPropertyIds, setSavedPropertyIds] = useState<string[]>(['1', '2', '3']);

  const addProperty = (propertyData: Omit<Property, 'id' | 'status'>) => {
    const newProperty: Property = {
      ...propertyData,
      id: Math.random().toString(36).substring(7),
      status: 'New'
    };
    setProperties(prev => [newProperty, ...prev]);
  };

  const toggleSavedProperty = (id: string) => {
    setSavedPropertyIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(pid => pid !== id);
      }
      return [...prev, id];
    });
  };

  return (
    <AppContext.Provider value={{ properties, addProperty, savedPropertyIds, toggleSavedProperty }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
