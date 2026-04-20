import { useContext } from 'react';
import { DreamsContext } from '../context/DreamsContext';

export const useDreams = () => {
  const context = useContext(DreamsContext);
  if (!context) {
    throw new Error('useDreams must be used within a DreamsProvider');
  }
  return context;
};
