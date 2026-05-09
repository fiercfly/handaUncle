import React from 'react';
import { Save, Plus, Trash2, Loader2, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { Receipt, LineItem } from '../types';

interface EditorViewProps {
  receipt: Receipt;
  loading: boolean;
  savedMessage: boolean;
  onSave: () => void;
  onUpdateField: (field: keyof Receipt, value: any) => void;
  onUpdateLineItem: (index: number, field: keyof LineItem, value: any) => void;
  onAddLineItem: () => void;
  onRemoveLineItem: (index: number) => void;
}

export const EditorView: React.FC<EditorViewProps> = ({
  receipt,
  loading,
  savedMessage,
  onSave,
  onUpdateField,
  onUpdateLineItem,
  onAddLineItem,
  onRemoveLineItem
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="grid-2"
    >
      <div className="glass-card" style={{ padding: '1rem' }}>
        <h3 className="section-title">Original Document</h3>
        <img
          src={`http://localhost:3001/${receipt.imagePath}`}
          alt="Receipt"
          style={{ width: '100%', borderRadius: '8px', objectFit: 'contain', maxHeight: '70vh' }}
        />
      </div>

      <div className="glass-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3>Edit Information</h3>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            {savedMessage && (
              <span style={{ color: 'var(--success)', fontSize: '0.875rem' }}>
                <CheckCircle size={14} style={{ verticalAlign: 'middle' }} /> Changes Saved
              </span>
            )}
            <button className="btn btn-primary" onClick={onSave} disabled={loading}>
              {loading ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />} Save
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
          <div>
            <label className="label">Merchant</label>
            <input
              className="input"
              value={receipt.merchantName}
              onChange={(e) => onUpdateField('merchantName', e.target.value)}
            />
          </div>
          <div>
            <label className="label">Date</label>
            <input
              className="input"
              type="date"
              value={receipt.date ? new Date(receipt.date).toISOString().split('T')[0] : ''}
              onChange={(e) => onUpdateField('date', e.target.value)}
            />
          </div>
        </div>

        <h4 className="section-title">Line Items</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
          {receipt.lineItems.map((item, index) => (
            <div key={index} style={{ display: 'grid', gridTemplateColumns: '1fr 120px 40px', gap: '0.5rem', alignItems: 'center' }}>
              <input
                className="input"
                value={item.name}
                onChange={(e) => onUpdateLineItem(index, 'name', e.target.value)}
              />
              <input
                className="input"
                type="number"
                value={item.amount}
                onChange={(e) => onUpdateLineItem(index, 'amount', parseFloat(e.target.value) || 0)}
              />
              <button 
                onClick={() => onRemoveLineItem(index)} 
                style={{ background: 'none', border: 'none', color: 'var(--error)', cursor: 'pointer' }}
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
          <button className="btn btn-ghost" onClick={onAddLineItem} style={{ width: 'fit-content' }}>
            <Plus size={16} /> Add Item
          </button>
        </div>

        <div className="total-section" style={{ borderTop: '1px solid var(--border)' }}>
          <h3 style={{ color: 'var(--text-muted)' }}>Total</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '1.25rem', fontWeight: 700 }}>{receipt.currency}</span>
            <input
              className="input"
              type="number"
              style={{ width: '150px', fontSize: '1.25rem', fontWeight: 700 }}
              value={receipt.total}
              onChange={(e) => onUpdateField('total', parseFloat(e.target.value) || 0)}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};
