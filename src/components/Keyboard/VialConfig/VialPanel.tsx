import React, { useState } from 'react';
import type { VialDevice } from '@/types/vial';
import styles from './VialPanel.module.css';

interface VialPanelProps {
  isConnected:  boolean;
  isConnecting: boolean;
  device:       VialDevice | null;
  onConnect:    () => void;
  onDisconnect: () => void;
}

export const VialPanel: React.FC<VialPanelProps> = ({
  isConnected, isConnecting, device, onConnect, onDisconnect,
}) => {
  const isSupported = typeof navigator !== 'undefined' && 'hid' in navigator;

  return (
    <div className={styles.wrap}>
      {/* Статус */}
      <div className={styles.statusCard}>
        <div className={styles.statusLeft}>
          <div className={`${styles.dot}${isConnected ? ` ${styles.dotOn}` : ''}`} />
          <div className={styles.statusInfo}>
            <span className={styles.statusTitle}>
              {isConnected ? device?.productName ?? 'Vial Device'
                : isConnecting ? 'Подключение...'
                : 'Не подключено'}
            </span>
            {isConnected && device && (
              <span className={styles.statusSub}>
                VID: 0x{device.vendorId.toString(16).toUpperCase()}{' '}
                PID: 0x{device.productId.toString(16).toUpperCase()}
              </span>
            )}
          </div>
        </div>

        <button
          className={`${styles.btn}${isConnected ? ` ${styles.btnDanger}` : ` ${styles.btnPrimary}`}`}
          onClick={isConnected ? onDisconnect : onConnect}
          disabled={isConnecting || !isSupported}
        >
          {isConnecting ? 'Подключение...'
            : isConnected ? 'Отключить'
            : 'Подключить'}
        </button>
      </div>

      {/* Требования */}
      {!isSupported && (
        <div className={styles.warning}>
          <span className={styles.warningIcon}>⚠</span>
          <div>
            <p className={styles.warningTitle}>WebHID не поддерживается</p>
            <p className={styles.warningText}>
              Используйте Chrome или Edge 89+. Firefox не поддерживает WebHID.
            </p>
          </div>
        </div>
      )}

      {/* Инструкция */}
      {!isConnected && isSupported && (
        <div className={styles.guide}>
          <div className={styles.guideTitle}>Как подключить Vial</div>
          <ol className={styles.guideList}>
            <li>Убедитесь, что клавиатура прошита Vial-совместимой прошивкой</li>
            <li>Подключите клавиатуру по USB</li>
            <li>Нажмите «Подключить» и выберите устройство в диалоге браузера</li>
            <li>После подключения раскладка подсветится в реальном времени</li>
          </ol>

          <div className={styles.supported}>
            <div className={styles.supportedTitle}>Поддерживаемые прошивки</div>
            <div className={styles.chips}>
              {['Vial', 'QMK + Vial', 'KMK + Vial'].map(f => (
                <span key={f} className={styles.chip}>{f}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Подключено */}
      {isConnected && (
        <div className={styles.connected}>
          <div className={styles.connectedRow}>
            <span className={styles.connectedLabel}>Устройство</span>
            <span className={styles.connectedValue}>{device?.productName}</span>
          </div>
          <div className={styles.connectedRow}>
            <span className={styles.connectedLabel}>Vendor ID</span>
            <span className={styles.connectedValue}>
              0x{device?.vendorId.toString(16).toUpperCase().padStart(4, '0')}
            </span>
          </div>
          <div className={styles.connectedRow}>
            <span className={styles.connectedLabel}>Product ID</span>
            <span className={styles.connectedValue}>
              0x{device?.productId.toString(16).toUpperCase().padStart(4, '0')}
            </span>
          </div>
          <div className={styles.connectedRow}>
            <span className={styles.connectedLabel}>Протокол</span>
            <span className={styles.connectedValue}>Vial / QMK HID</span>
          </div>
          <p className={styles.connectedHint}>
            Нажатия клавиш отображаются на визуализаторе в реальном времени
          </p>
        </div>
      )}
    </div>
  );
};