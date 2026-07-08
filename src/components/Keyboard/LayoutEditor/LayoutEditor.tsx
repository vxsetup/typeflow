import React, { useState, useCallback } from 'react';
import type { KeyboardLayout, KeyDefinition } from '@/types/keyboard';
import styles from './LayoutEditor.module.css';

interface LayoutEditorProps {
  initial: KeyboardLayout;
  onSave:  (layout: KeyboardLayout) => void;
}

type EditTarget = { half: 'left' | 'right'; row: number; col: number } | null;

export const LayoutEditor: React.FC<LayoutEditorProps> = ({ initial, onSave }) => {
  const [layout, setLayout] = useState<KeyboardLayout>(
    JSON.parse(JSON.stringify(initial)) // deep clone
  );
  const [editing, setEditing] = useState<EditTarget>(null);
  const [editKey, setEditKey] = useState('');
  const [editLabel, setEditLabel] = useState('');
  const [name, setName] = useState(initial.name + ' (custom)');
  const [rows, setRows] = useState({
    left:  initial.leftHalf.length,
    right: initial.rightHalf.length,
  });
  const [cols, setCols] = useState({
    left:  initial.leftHalf[0]?.length ?? 5,
    right: initial.rightHalf[0]?.length ?? 5,
  });

  /* ── Открыть редактор клавиши ── */
  const openEdit = (half: 'left' | 'right', row: number, col: number) => {
    const src  = half === 'left' ? layout.leftHalf : layout.rightHalf;
    const keyDef = src[row]?.[col];
    setEditing({ half, row, col });
    setEditKey(keyDef?.key ?? '');
    setEditLabel(keyDef?.label ?? '');
  };

  const saveKey = () => {
    if (!editing) return;
    const { half, row, col } = editing;
    const updated = JSON.parse(JSON.stringify(layout)) as KeyboardLayout;
    const half_ = half === 'left' ? updated.leftHalf : updated.rightHalf;
    if (half_[row] && half_[row][col]) {
      half_[row][col] = { ...half_[row][col], key: editKey, label: editLabel.toUpperCase() };
    }
    setLayout(updated);
    setEditing(null);
  };

  /* ── Изменить размер сетки ── */
  const resize = useCallback((
    half: 'left' | 'right',
    newRows: number,
    newCols: number,
  ) => {
    setLayout(prev => {
      const updated = JSON.parse(JSON.stringify(prev)) as KeyboardLayout;
      const src     = half === 'left' ? updated.leftHalf : updated.rightHalf;

      // Добавляем/убираем строки
      while (src.length < newRows) {
        const ri = src.length;
        src.push(Array.from({ length: newCols }, (_, ci) => ({
          key: '', label: '?', row: ri, col: ci,
        })));
      }
      src.length = newRows;

      // Добавляем/убираем столбцы в каждой строке
      for (let ri = 0; ri < src.length; ri++) {
        while (src[ri].length < newCols) {
          const ci = src[ri].length;
          src[ri].push({ key: '', label: '?', row: ri, col: ci });
        }
        src[ri].length = newCols;
      }

      if (half === 'left') updated.leftHalf  = src;
      else                 updated.rightHalf = src;
      return updated;
    });
  }, []);

  /* ── Импорт / экспорт JSON ── */
  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(layout, null, 2)], { type: 'application/json' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url; a.download = 'layout.json'; a.click();
    URL.revokeObjectURL(url);
  };

  const importJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const parsed = JSON.parse(ev.target?.result as string) as KeyboardLayout;
        setLayout(parsed);
        setName(parsed.name);
      } catch { alert('Неверный формат JSON'); }
    };
    reader.readAsText(file);
  };

  const renderHalf = (half: 'left' | 'right') => {
    const halfData = half === 'left' ? layout.leftHalf : layout.rightHalf;
    return (
      <div className={styles.half}>
        <div className={styles.halfTitle}>{half === 'left' ? 'Левая' : 'Правая'} половина</div>

        {/* Размер сетки */}
        <div className={styles.gridControls}>
          <label className={styles.gridLabel}>Строк</label>
          <input
            type="number" min={1} max={8}
            value={half === 'left' ? rows.left : rows.right}
            className={styles.numInput}
            onChange={e => {
              const v = Number(e.target.value);
              if (half === 'left') setRows(r => ({ ...r, left: v }));
              else setRows(r => ({ ...r, right: v }));
              resize(half, v, half === 'left' ? cols.left : cols.right);
            }}
          />
          <label className={styles.gridLabel}>Столбцов</label>
          <input
            type="number" min={1} max={12}
            value={half === 'left' ? cols.left : cols.right}
            className={styles.numInput}
            onChange={e => {
              const v = Number(e.target.value);
              if (half === 'left') setCols(c => ({ ...c, left: v }));
              else setCols(c => ({ ...c, right: v }));
              resize(half, half === 'left' ? rows.left : rows.right, v);
            }}
          />
        </div>

        {/* Сетка клавиш */}
        <div className={styles.grid}>
          {halfData.map((row, ri) => (
            <div key={ri} className={styles.gridRow}>
              {row.map((keyDef, ci) => (
                <button
                  key={ci}
                  className={styles.keyBtn}
                  onClick={() => openEdit(half, ri, ci)}
                  title="Нажми чтобы изменить"
                >
                  {keyDef.label || '?'}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <input
          className={styles.nameInput}
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Название раскладки"
        />
        <div className={styles.headerActions}>
          <label className={styles.importBtn}>
            Импорт JSON
            <input type="file" accept=".json" onChange={importJSON} hidden />
          </label>
          <button className={styles.exportBtn} onClick={exportJSON}>
            Экспорт JSON
          </button>
        </div>
      </div>

      <div className={styles.halves}>
        {renderHalf('left')}
        <div className={styles.divider} />
        {renderHalf('right')}
      </div>

      {/* Редактор клавиши */}
      {editing && (
        <div className={styles.keyEditor}>
          <div className={styles.keyEditorTitle}>
            Редактировать клавишу [{editing.half} R{editing.row}C{editing.col}]
          </div>
          <div className={styles.keyEditorRow}>
            <label className={styles.keyEditorLabel}>Key code</label>
            <input
              className={styles.keyEditorInput}
              value={editKey}
              onChange={e => setEditKey(e.target.value)}
              placeholder="a, enter, space..."
              maxLength={20}
            />
          </div>
          <div className={styles.keyEditorRow}>
            <label className={styles.keyEditorLabel}>Label</label>
            <input
              className={styles.keyEditorInput}
              value={editLabel}
              onChange={e => setEditLabel(e.target.value)}
              placeholder="A, ENT, SPC..."
              maxLength={8}
            />
          </div>
          <div className={styles.keyEditorActions}>
            <button className={styles.btnSave} onClick={saveKey}>Сохранить</button>
            <button className={styles.btnCancel} onClick={() => setEditing(null)}>Отмена</button>
          </div>
        </div>
      )}

      <button
        className={styles.btnApply}
        onClick={() => onSave({ ...layout, name, id: 'custom' })}
      >
        Применить раскладку
      </button>
    </div>
  );
};