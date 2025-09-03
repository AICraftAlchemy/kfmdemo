import { useEffect, useRef, useState, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const useWebSocket = (onMessage = null) => {
  const { user, isAdmin, isSuperuser } = useAuth();
  const [connectionStatus, setConnectionStatus] = useState('connected'); // Mock as always connected
  const [isConnecting, setIsConnecting] = useState(false);

  const connect = useCallback(() => {
    // Mock connection - no actual WebSocket connection
    setConnectionStatus('connected');
    setIsConnecting(false);
    
    // Show mock connection toast
    if (isAdmin || isSuperuser) {
      toast.success('Real-time notifications connected! (Mock)', {
        duration: 3000,
        icon: '🔔',
      });
    }

  }, [isAdmin, isSuperuser]);

  const disconnect = useCallback(() => {
    setConnectionStatus('disconnected');
    setIsConnecting(false);
  }, []);

  const reconnect = useCallback(() => {
    setConnectionStatus('connected');
    setIsConnecting(false);
  }, []);

  useEffect(() => {
    if (user && (isAdmin || isSuperuser)) {
      connect();
    } else {
      disconnect();
    }
  }, [user?.id, isAdmin, isSuperuser, connect, disconnect]);

  return {
    connectionStatus,
    isConnecting,
    connect,
    disconnect,
    reconnect
  };
};

export default useWebSocket;