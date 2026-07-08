import React, { useState } from 'react';
import { SplitKeyboard }    from './SplitKeyboard';
import { HeatmapOverlay }   from './HeatmapOverlay';
import { VialPanel }        from './VialConfig/VialPanel';
import { LayoutEditor }     from './LayoutEditor/LayoutEditor';
import { KEYBOARD_LAYOUTS, LAYOUT_LIST } from './layouts';
import { useVialConnection } from '@/hooks/useVialConnection';
import type { KeyboardLayout } from '@/types/keyboard';
import styles from './KeyboardPanel.module.css';

type PanelTab = 'keyboard' | 'heatmap' | 'vial' | 'editor';

interface KeyboardPanelProps {
  activeKey:       string | null;
  keyPressHistory: { key: string; correct: boolean }[];
  isTyping:        boolean;
}

export const KeyboardPanel: React.FC<KeyboardPanelProps> = ({
  activeKey,
  keyPressHistory,
  isTyping,
}) => {
  const [tab, setTab]               = useState<PanelTab>('keyboard');
  const [layoutId, setLayoutId]     = useState('corne');
  const [customLayout, setCustomLayout] = useState<KeyboardLayout | null>(null);

  const { isConnected, isConnecting, device, connect, disconnect } = useVialConnection();

  const currentLayout = customLayout ?? KEYBOARD_LAYOUTS[layoutId];

  const tabs: { id: PanelTab; label: string }[] = [
    { id: 'keyboard', label: '⌨ клавиатура' },
    { id: 'heatmap',  label: '🔥 heatmap'   },
    { id: 'vial',     label: '⚡ vial'       },
    { id: 'editor',   label: '✏ редактор'   },
  ];

  return (
    <div className={`${styles.panel}${isTyping ? ` ${styles.dim}` : ''}`}>

      {/* Табы */}
      <div className={styles.tabs}>
        {tabs.map(t => (
          <button
            key={t.id}
            className={`${styles.tab}${tab === t.id ? ` ${styles.tabActive}` : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
            {t.id === 'vial' && (
              <span className={`${styles.vialDot}${isConnected ? ` ${styles.vialDotOn}` : ''}`} />
            )}
          </button>
        ))}

        {/* Выбор раскладки (только не в editor режиме) */}
        {tab !== 'editor' && (
          <div className={styles.layoutSelect}>
            <select
              value={customLayout ? 'custom' : layoutId}
              onChange={e => {
                if (e.target.value !== 'custom') {
                  setCustomLayout(null);
                  setLayoutId(e.target.value);
                }
              }}
              className={styles.select}
            >
              {LAYOUT_LIST.map(l => (
                <option key={l.id} value={l.id}>{l.name}</option>
              ))}
              {customLayout && (
                <option value="custom">Custom</option>
              )}
            </select>
          </div>
        )}
      </div>

      {/* Контент */}
      <div className={styles.content}>

        {tab === 'keyboard' && currentLayout && (
          <SplitKeyboard
            layout={currentLayout}
            activeKey={activeKey}
            pressedKeys={new Set()}
          />
        )}

        {tab === 'heatmap' && currentLayout && (
          <HeatmapOverlay
            layout={currentLayout}
            keyPressHistory={keyPressHistory}
          />
        )}

        {tab === 'vial' && (
          <VialPanel
            isConnected={isConnected}
            isConnecting={isConnecting}
            device={device}
            onConnect={connect}
            onDisconnect={disconnect}
          />
        )}

        {tab === 'editor' && (
          <LayoutEditor
            initial={currentLayout}
            onSave={(layout) => {
              setCustomLayout(layout);
              setTab('keyboard');
            }}
          />
        )}

      </div>
    </div>
  );
};