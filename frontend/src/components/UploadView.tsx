import React from 'react';
import { Upload, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface UploadViewProps {
  loading: boolean;
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const UploadView: React.FC<UploadViewProps> = ({ loading, onUpload }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="glass-card"
      style={{ textAlign: 'center', padding: '5rem 2rem' }}
    >
      {loading ? (
        <div className="loader-container">
          <Loader2 className="animate-spin" size={48} color="var(--primary)" />
          <h3>Processing Document</h3>
          <p style={{ color: 'var(--text-muted)' }}>Extracting structured data using Llama 4 Scout.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ background: 'var(--surface-accent)', padding: '2rem', borderRadius: '50%' }}>
            <Upload size={48} color="var(--primary)" />
          </div>
          <div>
            <h2>Upload Bill</h2>
            <p style={{ color: 'var(--text-muted)' }}>Supported formats: JPG, PNG, PDF</p>
          </div>
          <input
            type="file"
            id="file-upload"
            hidden
            accept="image/*,application/pdf"
            onChange={onUpload}
          />
          <label htmlFor="file-upload" className="btn btn-primary">
            Select File
          </label>
        </div>
      )}
    </motion.div>
  );
};
