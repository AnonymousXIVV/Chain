
import React, { createContext, useState, useEffect } from 'react';
import { getCryptoData, getTransactionData, getCardData, getNotifications, getUserSettings, getPlatformSettings } from '../api';

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [cryptoDataState, setCryptoDataState] = useState([]);
  const [transactionDataState, setTransactionDataState] = useState([]);
  const [cardDataState, setCardDataState] = useState([]);
  const [notificationsDataState, setNotificationsDataState] = useState([]);
  const [userSettingsState, setUserSettingsState] = useState({});
  const [platformSettingsState, setPlatformSettingsState] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [crypto, transactions, cards, notifications, userSettings, platformSettings] = await Promise.all([
          getCryptoData(),
          getTransactionData(),
          getCardData(),
          getNotifications(),
          getUserSettings(),
          getPlatformSettings(),
        ]);
        setCryptoDataState(crypto);
        setTransactionDataState(transactions);
        setCardDataState(cards);
        setNotificationsDataState(notifications);
        setUserSettingsState(userSettings);
        setPlatformSettingsState(platformSettings);
      } catch (error) {
        console.error("Failed to fetch data:", error);
        // Handle error state appropriately
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const shuffleCards = () => {
    setCardDataState(prevCards => {
      const shuffled = [...prevCards];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled;
    });
  };

  const reorderCardToTop = (cardId) => {
    setCardDataState(prevCards => {
      const clickedCard = prevCards.find(c => c.id === cardId);
      if (!clickedCard) return prevCards;
      return [clickedCard, ...prevCards.filter(c => c.id !== cardId)];
    });
  };

  const updateCardState = (updatedCard) => {
    setCardDataState(prevCards => prevCards.map(c => c.id === updatedCard.id ? updatedCard : c));
  };

  return (
    <DataContext.Provider value={{ 
        cryptoDataState, 
        transactionDataState, 
        cardDataState, 
        notificationsDataState, 
        userSettingsState, 
        platformSettingsState, 
        isLoading,
        shuffleCards,
        reorderCardToTop,
        updateCardState,
        setUserSettingsState,
    }}>
      {children}
    </DataContext.Provider>
  );
};
