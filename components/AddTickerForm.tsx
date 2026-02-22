import { useState } from 'react';
import { useTickerStore } from '../stores/useTickerStore';
import { toggleSubscription } from '@/services/marketService';

export const AddTickerForm = () => {
    const [symbol, setSymbol] = useState('');
    const updateTicker = useTickerStore((state) => state.updateTicker);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const upperSymbol = symbol.trim().toUpperCase();

        if (!upperSymbol) return;

        // 1. Register in the service first
        toggleSubscription(upperSymbol, 'sub');

        // 2. Initialize in the store
        useTickerStore.getState().updateTicker(upperSymbol, { price: 0, change: 0 });

        setSymbol('');
    };

    return (
        <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
            <input
                type="text"
                value={symbol}
                onChange={(e) => setSymbol(e.target.value)}
                placeholder="Enter Symbol"
                className="bg-gray-700 border border-gray-600 rounded px-4 py-2 focus:outline-none focus:border-blue-500 flex-1"
            />
            <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-500 px-6 py-2 rounded font-bold transition-colors"
            >
                Track
            </button>
        </form>
    );
};