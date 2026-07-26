'use client';

import { useEffect, useState } from 'react';
import { CheckCircle, AlertCircle, Loader } from 'lucide-react';

type Status = 'checking' | 'connected' | 'disconnected';

export default function ApiStatus() {
  const [status, setStatus] = useState<Status>('checking');

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const response = await fetch('/api/health');
        if (response.ok) {
          setStatus('connected');
        } else {
          setStatus('disconnected');
        }
      } catch {
        setStatus('disconnected');
      }
    };

    checkStatus();
    const interval = setInterval(checkStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const config = {
    checking: {
      icon: Loader,
      label: 'Checking server...',
      bg: 'bg-yellow-500/10',
      text: 'text-yellow-700 dark:text-yellow-400',
    },
    connected: {
      icon: CheckCircle,
      label: 'Backend server connected',
      bg: 'bg-green-500/10',
      text: 'text-green-700 dark:text-green-400',
    },
    disconnected: {
      icon: AlertCircle,
      label: 'Backend server offline (using fallback)',
      bg: 'bg-red-500/10',
      text: 'text-red-700 dark:text-red-400',
    },
  };

  const current = config[status];
  const Icon = current.icon;

  return (
    <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${current.bg} ${current.text} text-xs font-medium`}>
      <Icon className={`h-4 w-4 ${status === 'checking' ? 'animate-spin' : ''}`} />
      {current.label}
    </div>
  );
}
