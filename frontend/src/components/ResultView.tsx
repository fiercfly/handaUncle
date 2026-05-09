import React from 'react';
import { Edit3 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Receipt } from '../types';

interface ResultViewProps {
  receipt: Receipt;
  onEdit: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({ receipt, onEdit }) => {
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
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h3>Extraction Results</h3>
          <button className="btn btn-ghost" onClick={onEdit}>
            <Edit3 size={16} /> Edit
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
          <div>
            <label className="label">Merchant</label>
            <div className="read-only-value">{receipt.merchantName}</div>
          </div>
          <div>
            <label className="label">Date</label>
            <div className="read-only-value">
              {receipt.date ? new Date(receipt.date).toLocaleDateString() : 'N/A'}
            </div>
          </div>
        </div>

        <h4 className="section-title">Line Items</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '2rem' }}>
          {receipt.lineItems.map((item, index) => (
            <div key={index} className="line-item">
              <div style={{ color: 'var(--text-muted)' }}>{item.name}</div>
              <div style={{ fontWeight: 600 }}>{receipt.currency} {item.amount.toFixed(2)}</div>
            </div>
          ))}
        </div>

        <div className="total-section">
          <h3 style={{ color: 'var(--text-muted)' }}>Total Amount</h3>
          <div className="total-amount">
            {receipt.currency} {receipt.total.toFixed(2)}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
