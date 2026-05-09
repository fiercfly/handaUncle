import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { AnimatePresence } from 'framer-motion';
import { Header } from './components/Header';
import { UploadView } from './components/UploadView';
import { ResultView } from './components/ResultView';
import { EditorView } from './components/EditorView';
import { HistoryView } from './components/HistoryView';
import { Receipt, LineItem, ViewState } from './types';

const API_URL = 'http://localhost:3001/api';

function App() {
  const [view, setView] = useState<ViewState>('upload');
  const [loading, setLoading] = useState(false);
  const [currentReceipt, setCurrentReceipt] = useState<Receipt | null>(null);
  const [history, setHistory] = useState<Receipt[]>([]);
  const [savedMessage, setSavedMessage] = useState(false);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await axios.get(`${API_URL}/receipts`);
      setHistory(res.data);
    } catch (err) {
      console.error('Failed to fetch history');
    }
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await axios.post(`${API_URL}/upload`, formData);
      setCurrentReceipt(res.data);
      setView('result');
    } catch (err) {
      alert('Failed to process document. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!currentReceipt) return;
    setLoading(true);
    try {
      const res = await axios.put(`${API_URL}/receipts/${currentReceipt.id}`, currentReceipt);
      setCurrentReceipt(res.data);
      setSavedMessage(true);
      fetchHistory();
      setTimeout(() => setSavedMessage(false), 3000);
      setView('result');
    } catch (err) {
      alert('Failed to save changes.');
    } finally {
      setLoading(false);
    }
  };

  const updateField = (field: keyof Receipt, value: any) => {
    if (!currentReceipt) return;
    setCurrentReceipt({ ...currentReceipt, [field]: value });
  };

  const updateLineItem = (index: number, field: keyof LineItem, value: any) => {
    if (!currentReceipt) return;
    const newItems = [...currentReceipt.lineItems];
    newItems[index] = { ...newItems[index], [field]: value };
    setCurrentReceipt({ ...currentReceipt, lineItems: newItems });
  };

  const addLineItem = () => {
    if (!currentReceipt) return;
    setCurrentReceipt({
      ...currentReceipt,
      lineItems: [...currentReceipt.lineItems, { name: 'New Item', amount: 0 }]
    });
  };

  const removeLineItem = (index: number) => {
    if (!currentReceipt) return;
    const newItems = currentReceipt.lineItems.filter((_, i) => i !== index);
    setCurrentReceipt({ ...currentReceipt, lineItems: newItems });
  };

  return (
    <div className="container">
      <Header view={view} setView={setView} />

      <AnimatePresence mode="wait">
        {view === 'upload' && (
          <UploadView key="upload" loading={loading} onUpload={handleUpload} />
        )}

        {view === 'result' && currentReceipt && (
          <ResultView 
            key="result" 
            receipt={currentReceipt} 
            onEdit={() => setView('editor')} 
          />
        )}

        {view === 'editor' && currentReceipt && (
          <EditorView
            key="editor"
            receipt={currentReceipt}
            loading={loading}
            savedMessage={savedMessage}
            onSave={handleSave}
            onUpdateField={updateField}
            onUpdateLineItem={updateLineItem}
            onAddLineItem={addLineItem}
            onRemoveLineItem={removeLineItem}
          />
        )}

        {view === 'history' && (
          <HistoryView 
            key="history" 
            history={history} 
            onViewDetails={(receipt) => {
              setCurrentReceipt(receipt);
              setView('result');
            }} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
