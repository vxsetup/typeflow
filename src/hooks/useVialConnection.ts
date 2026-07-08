import { useState, useCallback, useRef } from 'react';
import { VialProtocolClient } from '@/utils/vialProtocol';
import type { VialDevice, VialKeymapEntry } from '@/types/vial';

interface VialConnectionState {
  isConnected: boolean;
  isConnecting: boolean;
  device: VialDevice | null;
  error: string | null;
  keymap: VialKeymapEntry[];
  currentLayer: number;
}

export const useVialConnection = () => {
  const [state, setState] = useState<VialConnectionState>({
    isConnected: false,
    isConnecting: false,
    device: null,
    error: null,
    keymap: [],
    currentLayer: 0
  });

  const clientRef = useRef<VialProtocolClient | null>(null);
  const activeKeysRef = useRef<Set<string>>(new Set());

  const connect = useCallback(async () => {
    setState(prev => ({ ...prev, isConnecting: true, error: null }));

    try {
      const hidDevice = await VialProtocolClient.requestDevice();
      
      if (!hidDevice) {
        setState(prev => ({ 
          ...prev, 
          isConnecting: false, 
          error: 'Устройство не выбрано' 
        }));
        return;
      }

      const client = new VialProtocolClient(hidDevice);
      clientRef.current = client;

      const layerCount = await client.getLayerCount();

      const deviceInfo: VialDevice = {
        vendorId: hidDevice.vendorId,
        productId: hidDevice.productId,
        productName: hidDevice.productName || 'Unknown Vial Device',
        device: hidDevice
      };

      // Слушаем нажатия клавиш для визуализации
      client.onKeyEvent((row, col, pressed) => {
        const keyId = `${row}-${col}`;
        if (pressed) {
          activeKeysRef.current.add(keyId);
        } else {
          activeKeysRef.current.delete(keyId);
        }
      });

      setState({
        isConnected: true,
        isConnecting: false,
        device: deviceInfo,
        error: null,
        keymap: [],
        currentLayer: 0
      });

      console.log(`Connected to ${deviceInfo.productName}, ${layerCount} layers`);

    } catch (error) {
      setState(prev => ({
        ...prev,
        isConnecting: false,
        error: error instanceof Error ? error.message : 'Ошибка подключения'
      }));
    }
  }, []);

  const disconnect = useCallback(() => {
    clientRef.current?.disconnect();
    clientRef.current = null;
    setState({
      isConnected: false,
      isConnecting: false,
      device: null,
      error: null,
      keymap: [],
      currentLayer: 0
    });
  }, []);

  const fetchKeymap = useCallback(async (rows: number, cols: number, layers: number) => {
    if (!clientRef.current) return;

    try {
      const keymap = await clientRef.current.getFullKeymap(rows, cols, layers);
      setState(prev => ({ ...prev, keymap }));
    } catch (error) {
      console.error('Failed to fetch keymap:', error);
    }
  }, []);

  return {
    ...state,
    connect,
    disconnect,
    fetchKeymap,
    activeKeys: activeKeysRef.current
  };
};