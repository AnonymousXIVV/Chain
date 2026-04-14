
const API_URL = 'https://api.example.com'; // Replace with your actual API URL

export const getCryptoData = async () => {
  // In a real app, you would fetch this from an API
  // For now, we'll simulate a delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  return [
    { id: 'bitcoin', asset: 'Bitcoin', ticker: 'BTC', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/btc.png', price: 60000, change: 2.5, balance: 0, addresses: [] },
    { id: 'ethereum', asset: 'Ethereum', ticker: 'ETH', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/eth.png', price: 2000, change: -1.2, balance: 0, addresses: [] },
    { id: 'tether', asset: 'Tether', ticker: 'USDT', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/usdt.png', price: 1.00, change: 0.0, balance: 0, addresses: [] },
    { id: 'usd-coin', asset: 'USD Coin', ticker: 'USDC', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/usdc.png', price: 1.00, change: 0.0, balance: 0, addresses: [] },
    { id: 'binance-coin', asset: 'Binance Coin', ticker: 'BNB', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/bnb.png', price: 300, change: 1.5, balance: 0, addresses: [] },
    { id: 'solana', asset: 'Solana', ticker: 'SOL', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/sol.png', price: 100, change: 3.2, balance: 0, addresses: [] },
    { id: 'ripple', asset: 'Ripple', ticker: 'XRP', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/xrp.png', price: 0.5, change: 0.8, balance: 0, addresses: [] },
    { id: 'litecoin', asset: 'Litecoin', ticker: 'LTC', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/ltc.png', price: 150, change: 3.1, balance: 0, addresses: [] },
    { id: 'cardano', asset: 'Cardano', ticker: 'ADA', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/ada.png', price: 0.3, change: -0.5, balance: 0, addresses: [] },
    { id: 'polygon', asset: 'Polygon', ticker: 'MATIC', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/matic.png', price: 0.8, change: 2.1, balance: 0, addresses: [] },
    { id: 'avalanche', asset: 'Avalanche', ticker: 'AVAX', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/avax.png', price: 25, change: 4.5, balance: 0, addresses: [] },
    { id: 'chainlink', asset: 'Chainlink', ticker: 'LINK', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/link.png', price: 10, change: 1.8, balance: 0, addresses: [] },
    { id: 'uniswap', asset: 'Uniswap', ticker: 'UNI', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/uni.png', price: 8, change: -0.3, balance: 0, addresses: [] },
    { id: 'tron', asset: 'Tron', ticker: 'TRX', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/trx.png', price: 0.06, change: 0.9, balance: 0, addresses: [] },
    { id: 'polkadot', asset: 'Polkadot', ticker: 'DOT', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/dot.png', price: 6, change: 2.7, balance: 0, addresses: [] },
    { id: 'cosmos', asset: 'Cosmos', ticker: 'ATOM', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/atom.png', price: 8, change: 1.4, balance: 0, addresses: [] },
    { id: 'algorand', asset: 'Algorand', ticker: 'ALGO', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/algo.png', price: 0.15, change: -1.1, balance: 0, addresses: [] },
    { id: 'vechain', asset: 'VeChain', ticker: 'VET', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/vet.png', price: 0.02, change: 0.6, balance: 0, addresses: [] },
    { id: 'internet-computer', asset: 'Internet Computer', ticker: 'ICP', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/icp.png', price: 5, change: 3.8, balance: 0, addresses: [] },
    { id: 'stellar', asset: 'Stellar', ticker: 'XLM', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/xlm.png', price: 0.1, change: 0.4, balance: 0, addresses: [] },
    { id: 'dogecoin', asset: 'Dogecoin', ticker: 'DOGE', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/doge.png', price: 0.08, change: 5.2, balance: 0, addresses: [] },
    { id: 'shiba-inu', asset: 'Shiba Inu', ticker: 'SHIB', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/shib.png', price: 0.00001, change: 2.9, balance: 0, addresses: [] },
    { id: 'aave', asset: 'Aave', ticker: 'AAVE', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/aave.png', price: 80, change: -0.7, balance: 0, addresses: [] },
    { id: 'terra-luna', asset: 'Terra Luna', ticker: 'LUNA', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/luna.png', price: 0.5, change: 1.6, balance: 0, addresses: [] },
    { id: 'hedera', asset: 'Hedera', ticker: 'HBAR', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/hbar.png', price: 0.05, change: 0.2, balance: 0, addresses: [] },
  ];
};

export const getTransactionData = async () => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 500));
  return [
    { id: '#TXN891234', asset: 'Bitcoin', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/btc.png', type: 'Deposit', amount: '+0.5 BTC', fee: '0.0001 BTC', status: 'Completed', date: new Date('2025-07-25T10:00:00Z') },
    { id: '#TXN891233', asset: 'Ethereum', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/eth.png', type: 'Trade', amount: '+0.2 ETH', fee: '0.002 ETH', status: 'Completed', date: new Date('2025-07-24T15:30:00Z') },
    { id: '#TXN891232', asset: 'Solana', icon: 'https://raw.githubusercontent.com/atomiclabs/cryptocurrency-icons/master/128/color/sol.png', type: 'Withdrawal', amount: '-2 SOL', fee: '0.001 SOL', status: 'Pending', date: new Date('2025-07-23T09:00:00Z') },
  ];
};

export const getCardData = async () => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 500));
  return [
    { id: 'card-1', userId: 'user-1', type: 'platinum', cardholderName: 'John Doe', cardNumber: '5123456789012345', expiry: '12/28', cvv: '123', balance: 1500.00, status: 'active', pin: '1234', isFrozen: false, physicalCardStatus: 'shipped', limits: { daily: 5000, monthly: 20000, contactless: 200 } },
    { id: 'card-2', userId: 'user-2', type: 'gold', cardholderName: 'Jane Smith', cardNumber: '4123456789012345', expiry: '11/27', cvv: '456', balance: 2500.50, status: 'active', pin: '5678', isFrozen: false, physicalCardStatus: 'requested', limits: { daily: 2000, monthly: 10000, contactless: 100 } },
    { id: 'card-3', userId: 'user-1', type: 'premium', cardholderName: 'John Doe', cardNumber: '3123456789012345', expiry: '10/26', cvv: '789', balance: 5000.75, status: 'active', pin: '9012', isFrozen: false, physicalCardStatus: 'none', limits: { daily: 1000, monthly: 5000, contactless: 50 } },
  ];
};

export const getNotifications = async () => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 500));
  return [
    { id: 'notif-1', message: 'Welcome to Chain-IQ!', timestamp: new Date(), read: false },
    { id: 'notif-2', message: 'Your account has been successfully verified.', timestamp: new Date(), read: false },
  ];
};

export const getUserSettings = async () => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 500));
  return {
    name: 'John Doe',
    email: 'john.doe@example.com',
    currency: 'USD',
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    showCardBalance: true,
    onlineStatus: true,
    priceAlert: {
        enabled: false,
        assetId: null,
        lastPrice: 0
    }
  };
};

export const requestCard = async (cardDetails) => {
  console.log('Requesting card with details:', cardDetails);
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000));
  // In a real app, you would send a POST request to your backend
  // and handle the response.
  return { success: true, message: 'Card requested successfully!' };
};

export const deposit = async (asset, amount) => {
  console.log(`Depositing ${amount} of ${asset}`);
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000));
  return { success: true, message: 'Deposit successful!' };
};

export const withdraw = async (asset, amount, address) => {
  console.log(`Withdrawing ${amount} of ${asset} to ${address}`);
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000));
  return { success: true, message: 'Withdrawal successful!' };
};

export const changePassword = async (currentPassword, newPassword) => {
  console.log('Changing password');
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000));
  return { success: true, message: 'Password changed successfully!' };
};

export const getPlatformSettings = async () => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 500));
  return {
    cardBrandName: 'Chain-IQ',
    cardTypes: {
      platinum: { name: 'Platinum', monthlyFee: 20, transactionFee: '1%', withdrawalLimit: 5000, features: ['Feature A', 'Feature B'] },
      gold: { name: 'Gold', monthlyFee: 10, transactionFee: '1.5%', withdrawalLimit: 2000, features: ['Feature C', 'Feature D'] },
      premium: { name: 'Premium', monthlyFee: 5, transactionFee: '2%', withdrawalLimit: 1000, features: ['Feature E', 'Feature F'] }
    }
  };
};
