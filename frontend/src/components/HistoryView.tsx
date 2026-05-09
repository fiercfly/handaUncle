import React from 'react';
import { Receipt as ReceiptIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { Receipt } from '../types';

interface HistoryViewProps {
  history: Receipt[];
  onViewDetails: (receipt: Receipt) => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ history, onViewDetails }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
    >
      {history.length === 0 ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: '3rem' }}>
          <p style={{ color: 'var(--text-muted)' }}>No records found.</p>
        </div>
      ) : (
        history.map((receipt) => (
          <div 
            key={receipt.id} 
            className="glass-card" 
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 2rem' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{ background: 'var(--surface-accent)', padding: '0.75rem', borderRadius: '8px' }}>
                <ReceiptIcon size={24} color="var(--primary)" />
              </div>
              <div>
                <h4 style={{ fontSize: '1.1rem' }}>{receipt.merchantName}</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                  {receipt.date ? new Date(receipt.date).toLocaleDateString() : 'N/A'} • {receipt.lineItems.length} items
                </p>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                {receipt.currency} {receipt.total.toFixed(2)}
              </div>
              <button
                className="btn btn-ghost"
                style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', marginTop: '0.5rem' }}
                onClick={() => onViewDetails(receipt)}
              >
                View
              </button>
            </div>
          </div>
        ))
      )}
    </motion.div>
  );
};
