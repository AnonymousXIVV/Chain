
import React, { createContext, useState, useEffect } from 'react';
import { authLogin, authRegister, getCryptoData, getTransactionData, getCardData, getNotifications, getUserSettings, getPlatformSettings, getSimulatedUsers } from '../api';

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [cryptoDataState, setCryptoDataState] = useState([]);
  const [transactionDataState, setTransactionDataState] = useState([]);
  const [cardDataState, setCardDataState] = useState([]);
  const [notificationsDataState, setNotificationsDataState] = useState([]);
  const [userSettingsState, setUserSettingsState] = useState({});
  const [platformSettingsState, setPlatformSettingsState] = useState({});
  const [simulatedUsersState, setSimulatedUsersState] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [authError, setAuthError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUsers = localStorage.getItem('chainiq_simulated_users');
    const storedCurrentUser = localStorage.getItem('chainiq_current_user');

    if (storedUsers) {
      try {
        setSimulatedUsersState(JSON.parse(storedUsers));
      } catch {
        localStorage.removeItem('chainiq_simulated_users');
      }
    }

    if (storedCurrentUser) {
      try {
        setCurrentUser(JSON.parse(storedCurrentUser));
      } catch {
        localStorage.removeItem('chainiq_current_user');
      }
    }
  }, []);

  useEffect(() => {
    if (simulatedUsersState.length > 0) {
      localStorage.setItem('chainiq_simulated_users', JSON.stringify(simulatedUsersState));
    }
  }, [simulatedUsersState]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('chainiq_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('chainiq_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    if (currentUser) {
      setUserSettingsState(prev => ({
        ...prev,
        name: currentUser.name,
        email: currentUser.email,
      }));
    }
  }, [currentUser]);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [crypto, transactions, cards, notifications, platformSettings] = await Promise.all([
          getCryptoData(),
          getTransactionData(),
          getCardData(),
          getNotifications(),
          getPlatformSettings(),
        ]);
        setCryptoDataState(crypto);
        setTransactionDataState(transactions);
        setCardDataState(cards);
        setNotificationsDataState(notifications);
        setPlatformSettingsState(platformSettings);
        setUserSettingsState({
          name: '',
          email: '',
          currency: 'USD',
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          showCardBalance: true,
          onlineStatus: true,
          priceAlertEnabled: false,
          priceAlertAsset: null,
          priceAlertLastPrice: 0,
        });
      } catch (error) {
        console.error("Failed to fetch data:", error);
        setCryptoDataState([]);
        setTransactionDataState([]);
        setCardDataState([]);
        setNotificationsDataState([]);
        setPlatformSettingsState({ cardBrandName: 'Chain-IQ', cardTypes: {} });
        setUserSettingsState({
          name: '',
          email: '',
          currency: 'USD',
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          showCardBalance: true,
          onlineStatus: true,
          priceAlertEnabled: false,
          priceAlertAsset: null,
          priceAlertLastPrice: 0,
        });
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (!currentUser) {
      return;
    }

    const loadUserSettings = async () => {
      try {
        const settings = await getUserSettings(currentUser.id);
        setUserSettingsState(prev => ({
          ...prev,
          ...settings,
          name: currentUser.name,
          email: currentUser.email,
          showCardBalance: Boolean(settings.showCardBalance),
          onlineStatus: Boolean(settings.onlineStatus),
        }));
      } catch (error) {
        console.error('Failed to load user settings:', error);
      }
    };

    loadUserSettings();
  }, [currentUser]);

  useEffect(() => {
    const loadUsers = async () => {
      if (simulatedUsersState.length === 0) {
        try {
          const users = await getSimulatedUsers();
          setSimulatedUsersState(users);
        } catch (error) {
          console.error('Failed to load users:', error);
        }
      }
    };

    loadUsers();
  }, [simulatedUsersState.length]);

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

  const login = async (email, password) => {
    setAuthError(null);
    try {
      const matchedUser = await authLogin(email, password);
      setCurrentUser(matchedUser);
      setSimulatedUsersState(prev => {
        const existing = prev.some(user => user.id === matchedUser.id);
        return existing ? prev : [...prev, { ...matchedUser, password: '' }];
      });
      return matchedUser;
    } catch (error) {
      setAuthError(error.message);
      throw error;
    }
  };

  const logout = () => {
    setCurrentUser(null);
    setUserSettingsState(prev => ({
      ...prev,
      name: prev.name || 'Guest',
      email: '',
    }));
  };

  const register = async ({ name, email, password }) => {
    setAuthError(null);
    try {
      const newUser = await authRegister(name, email, password);
      setSimulatedUsersState(prev => [...prev, newUser]);
      setCurrentUser(newUser);
      return newUser;
    } catch (error) {
      setAuthError(error.message);
      throw error;
    }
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
        simulatedUsersState,
        currentUser,
        authError,
        login,
        logout,
        register,
        shuffleCards,
        reorderCardToTop,
        updateCardState,
        setUserSettingsState,
    }}>
      {children}
    </DataContext.Provider>
  );
};
