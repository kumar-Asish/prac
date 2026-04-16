// components/common/Toast.tsx
'use client';

import { useEffect, useState } from 'react';
import { ToastType } from './ToastContext';

interface ToastProps {
  id: string;
  message: string;
  type: ToastType;
  title?: string;
  duration?: number;
  onClose: (id: string) => void;
}

export default function Toast({ 
  id, 
  message, 
  type, 
  title, 
  duration = 5000, 
  onClose 
}: ToastProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    const timer = setTimeout(() => {
      handleClose();
    }, duration);

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev <= 0) {
          clearInterval(interval);
          return 0;
        }
        return prev - (100 / (duration / 100));
      });
    }, 100);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [duration]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      onClose(id);
    }, 300);
  };

  const getTypeStyles = () => {
    switch (type) {
      case 'success':
        return {
          bg: 'bg-green-50',
          border: 'border-green-400',
          text: 'text-green-800',
          icon: '✅',
          progressBg: 'bg-green-500',
          iconBg: 'bg-green-100',
        };
      case 'error':
        return {
          bg: 'bg-red-50',
          border: 'border-red-400',
          text: 'text-red-800',
          icon: '❌',
          progressBg: 'bg-red-500',
          iconBg: 'bg-red-100',
        };
      case 'warning':
        return {
          bg: 'bg-yellow-50',
          border: 'border-yellow-400',
          text: 'text-yellow-800',
          icon: '⚠️',
          progressBg: 'bg-yellow-500',
          iconBg: 'bg-yellow-100',
        };
      default:
        return {
          bg: 'bg-blue-50',
          border: 'border-blue-400',
          text: 'text-blue-800',
          icon: 'ℹ️',
          progressBg: 'bg-blue-500',
          iconBg: 'bg-blue-100',
        };
    }
  };

  const styles = getTypeStyles();

  return (
    <div
      className={`
        transform transition-all duration-300 ease-in-out
        ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}
      `}
    >
      <div className={`min-w-[320px] max-w-md rounded-lg shadow-lg border ${styles.bg} ${styles.border} overflow-hidden`}>
        <div className="p-4">
          <div className="flex items-start">
            <div className={`flex-shrink-0 w-8 h-8 rounded-full ${styles.iconBg} flex items-center justify-center`}>
              <span className="text-lg">{styles.icon}</span>
            </div>
            <div className="ml-3 flex-1">
              {title && (
                <h3 className={`text-sm font-semibold ${styles.text}`}>
                  {title}
                </h3>
              )}
              <div className={`text-sm ${styles.text} ${title ? 'mt-1' : ''}`}>
                {message}
              </div>
            </div>
            <button
              onClick={handleClose}
              className={`ml-4 flex-shrink-0 ${styles.text} hover:opacity-70 focus:outline-none`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        <div className={`h-1 ${styles.progressBg} transition-all duration-100 ease-linear`} style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}