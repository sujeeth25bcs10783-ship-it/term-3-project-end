const getStorageKey = (userId) => `mindvault_dreams_${userId}`;

export const addDream = async (userId, dreamData) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const parsed = JSON.parse(localStorage.getItem(getStorageKey(userId)) || '[]');
  const dreams = Array.isArray(parsed) ? parsed : [];
  const newDream = {
    id: Date.now().toString(),
    ...dreamData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  dreams.unshift(newDream); // Add to beginning
  localStorage.setItem(getStorageKey(userId), JSON.stringify(dreams));
  
  // Dispatch custom event so DreamsContext can pick it up
  window.dispatchEvent(new Event('dreams_updated'));
  
  return newDream;
};

export const getDreams = async (userId) => {
  await new Promise(resolve => setTimeout(resolve, 300));
  const parsed = JSON.parse(localStorage.getItem(getStorageKey(userId)) || '[]');
  return Array.isArray(parsed) ? parsed : [];
};

export const subscribeToDreams = (userId, callback) => {
  // Initial load
  const loadDreams = () => {
    const parsed = JSON.parse(localStorage.getItem(getStorageKey(userId)) || '[]');
    const dreams = Array.isArray(parsed) ? parsed : [];
    // Sort by date descending
    dreams.sort((a, b) => new Date(b.date || Date.now()) - new Date(a.date || Date.now()));
    callback(dreams);
  };
  
  loadDreams();

  // Listen for custom events from our own app
  const handleUpdate = () => loadDreams();
  window.addEventListener('dreams_updated', handleUpdate);
  
  // Listen for storage events (if changed in another tab)
  const handleStorage = (e) => {
    if (e.key === getStorageKey(userId)) loadDreams();
  };
  window.addEventListener('storage', handleStorage);

  // Return unsubscribe function
  return () => {
    window.removeEventListener('dreams_updated', handleUpdate);
    window.removeEventListener('storage', handleStorage);
  };
};

export const updateDream = async (userId, dreamId, updatedData) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const parsed = JSON.parse(localStorage.getItem(getStorageKey(userId)) || '[]');
  let dreams = Array.isArray(parsed) ? parsed : [];
  const index = dreams.findIndex(d => d.id === dreamId);
  
  if (index === -1) throw new Error('Dream not found');
  
  dreams[index] = {
    ...dreams[index],
    ...updatedData,
    updatedAt: new Date().toISOString()
  };
  
  localStorage.setItem(getStorageKey(userId), JSON.stringify(dreams));
  window.dispatchEvent(new Event('dreams_updated'));
};

export const deleteDream = async (userId, dreamId) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const parsed = JSON.parse(localStorage.getItem(getStorageKey(userId)) || '[]');
  let dreams = Array.isArray(parsed) ? parsed : [];
  dreams = dreams.filter(d => d.id !== dreamId);
  
  localStorage.setItem(getStorageKey(userId), JSON.stringify(dreams));
  window.dispatchEvent(new Event('dreams_updated'));
};
