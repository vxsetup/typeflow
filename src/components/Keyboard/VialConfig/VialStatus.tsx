import React from 'react';
import clsx from 'clsx';
import { useVialConnection } from '@/hooks/useVialConnection';
import styles from './VialStatus.module.css';

export const VialStatus: React.FC = () => {
  const { isConnected, isConnecting, device, error, connect, disconnect } = useVialConnection();

  return (
    <div className={styles.container}>
      <div className={styles.statusRow}>
        <span 
          className={clsx(
            styles.dot, 
            isConnected && styles.connected,
            isConnecting && styles.connecting
          )} 
        />
        <span className={styles.label}>
          {isConnected 
            ? device?.productName 
            : isConnecting 
              ? 'Подключение...' 
              : 'Vial не подключен'}
        </span>
      </div>

      {error && (
        <div className={styles.error}>{error}</div>
      )}

      <button
        className={styles.button}
        onClick={isConnected ? disconnect : connect}
        disabled={isConnecting}
      >
        {isConnected ? 'Отключить' : 'Подключить Vial'}
      </button>
    </div>
  );
};