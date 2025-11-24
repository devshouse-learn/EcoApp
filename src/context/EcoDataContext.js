import React, { createContext, useContext, useState, useEffect } from 'react';

const EcoDataContext = createContext();

export const EcoDataProvider = ({ children }) => {
  const [dailyUsage, setDailyUsage] = useState([]);
  const [recycledItems, setRecycledItems] = useState([]);
  const [completedChallenges, setCompletedChallenges] = useState([]);
  const [rewards, setRewards] = useState([]);
  const [ecoScore, setEcoScore] = useState(0);

  // Cargar datos del localStorage
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('ecoapp_user') || '{}');
    if (user.id) {
      const key = `ecoapp_data_${user.id}`;
      const savedData = localStorage.getItem(key);
      if (savedData) {
        const data = JSON.parse(savedData);
        setDailyUsage(data.dailyUsage || []);
        setRecycledItems(data.recycledItems || []);
        setCompletedChallenges(data.completedChallenges || []);
        setRewards(data.rewards || []);
        setEcoScore(data.ecoScore || 0);
      }
    }
  }, []);

  // Guardar datos en localStorage
  const saveData = (usage, recycled, challenges, rewardsData, score) => {
    const user = JSON.parse(localStorage.getItem('ecoapp_user') || '{}');
    if (user.id) {
      const key = `ecoapp_data_${user.id}`;
      localStorage.setItem(key, JSON.stringify({
        dailyUsage: usage,
        recycledItems: recycled,
        completedChallenges: challenges,
        rewards: rewardsData,
        ecoScore: score
      }));
    }
  };

  // Registrar consumo diario (plástico, agua, energía)
  const addDailyUsage = (type, amount, date = new Date()) => {
    const entry = {
      id: Date.now(),
      type, // 'plastic', 'water', 'energy'
      amount,
      date: date.toISOString().split('T')[0],
      timestamp: new Date().toISOString(),
      carbonFootprint: calculateCarbonFootprint(type, amount)
    };

    const newUsage = [...dailyUsage, entry];
    setDailyUsage(newUsage);
    saveData(newUsage, recycledItems, completedChallenges, rewards, ecoScore);
    return entry;
  };

  // Registrar producto reciclado
  const addRecycledItem = (product) => {
    const item = {
      id: Date.now(),
      ...product,
      timestamp: new Date().toISOString(),
      date: new Date().toISOString().split('T')[0]
    };

    const newRecycled = [...recycledItems, item];
    setRecycledItems(newRecycled);

    // Sumar puntos
    const newScore = ecoScore + (product.puntos || 10);
    setEcoScore(newScore);

    saveData(dailyUsage, newRecycled, completedChallenges, rewards, newScore);
    return item;
  };

  // Completar desafío
  const completeChallenge = (challenge) => {
    const completed = {
      ...challenge,
      completedAt: new Date().toISOString(),
      date: new Date().toISOString().split('T')[0]
    };

    const newCompleted = [...completedChallenges, completed];
    setCompletedChallenges(newCompleted);

    const newScore = ecoScore + challenge.puntos;
    setEcoScore(newScore);

    saveData(dailyUsage, recycledItems, newCompleted, rewards, newScore);
    return completed;
  };

  // Desbloquear recompensa
  const unlockReward = (reward) => {
    const unlockedReward = {
      ...reward,
      unlockedAt: new Date().toISOString(),
      date: new Date().toISOString().split('T')[0]
    };

    const newRewards = [...rewards, unlockedReward];
    setRewards(newRewards);

    saveData(dailyUsage, recycledItems, completedChallenges, newRewards, ecoScore);
    return unlockedReward;
  };

  // Obtener estadísticas
  const getStatistics = () => {
    const today = new Date().toISOString().split('T')[0];
    const thisMonth = new Date().toISOString().slice(0, 7);

    const todayUsage = dailyUsage.filter(u => u.date === today);
    const monthUsage = dailyUsage.filter(u => u.date.startsWith(thisMonth));

    return {
      today: {
        plastic: todayUsage.filter(u => u.type === 'plastic').reduce((sum, u) => sum + u.amount, 0),
        water: todayUsage.filter(u => u.type === 'water').reduce((sum, u) => sum + u.amount, 0),
        energy: todayUsage.filter(u => u.type === 'energy').reduce((sum, u) => sum + u.amount, 0)
      },
      month: {
        plastic: monthUsage.filter(u => u.type === 'plastic').reduce((sum, u) => sum + u.amount, 0),
        water: monthUsage.filter(u => u.type === 'water').reduce((sum, u) => sum + u.amount, 0),
        energy: monthUsage.filter(u => u.type === 'energy').reduce((sum, u) => sum + u.amount, 0),
        totalCarbonFootprint: monthUsage.reduce((sum, u) => sum + u.carbonFootprint, 0)
      },
      recycling: {
        itemsRecycled: recycledItems.length,
        pointsEarned: recycledItems.reduce((sum, i) => sum + (i.puntos || 0), 0)
      },
      challenges: {
        completed: completedChallenges.length,
        pointsEarned: completedChallenges.reduce((sum, c) => sum + c.puntos, 0)
      }
    };
  };

  const calculateCarbonFootprint = (type, amount) => {
    const factors = {
      plastic: 0.2, // kg CO2 por kg de plástico
      water: 0.001, // kg CO2 por litro
      energy: 0.5 // kg CO2 por kWh
    };
    return (amount * (factors[type] || 0)).toFixed(2);
  };

  return (
    <EcoDataContext.Provider value={{
      dailyUsage,
      recycledItems,
      completedChallenges,
      rewards,
      ecoScore,
      addDailyUsage,
      addRecycledItem,
      completeChallenge,
      unlockReward,
      getStatistics,
      setEcoScore
    }}>
      {children}
    </EcoDataContext.Provider>
  );
};

export const useEcoData = () => {
  const context = useContext(EcoDataContext);
  if (!context) {
    throw new Error('useEcoData debe usarse dentro de EcoDataProvider');
  }
  return context;
};
