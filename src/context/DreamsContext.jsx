import { createContext, useState, useEffect, useCallback } from 'react';
import {
  subscribeToDreams,
  addDream as addDreamService,
  updateDream as updateDreamService,
  deleteDream as deleteDreamService,
} from '../services/dreamsService';
import { useAuth } from '../hooks/useAuth';
import PropTypes from 'prop-types';

export const DreamsContext = createContext(null);

export const DreamsProvider = ({ children }) => {
  const { user } = useAuth();
  const [dreams, setDreams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setDreams([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsubscribe = subscribeToDreams(user.uid, (updatedDreams) => {
      setDreams(updatedDreams);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const addDream = useCallback(
    async (dreamData) => {
      if (!user) throw new Error('You must be logged in to add a dream.');
      return await addDreamService(user.uid, dreamData);
    },
    [user]
  );

  const updateDream = useCallback(
    async (dreamId, updatedData) => {
      if (!user) throw new Error('You must be logged in to update a dream.');
      await updateDreamService(user.uid, dreamId, updatedData);
    },
    [user]
  );

  const deleteDream = useCallback(
    async (dreamId) => {
      if (!user) throw new Error('You must be logged in to delete a dream.');
      await deleteDreamService(user.uid, dreamId);
    },
    [user]
  );

  const value = {
    dreams,
    loading,
    addDream,
    updateDream,
    deleteDream,
  };

  return (
    <DreamsContext.Provider value={value}>
      {children}
    </DreamsContext.Provider>
  );
};

DreamsProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
