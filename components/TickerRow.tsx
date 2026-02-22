import { toggleSubscription } from '@/services/marketService';
import { useTickerStore } from '../stores/useTickerStore';
import React from 'react';

export const TickerRow = React.memo(({ symbol }: { symbol: string }) => {
    const data = useTickerStore((state) => {
        // state.tick;
        return state.tickerMap.get(symbol);
    });

    const removeTicker = useTickerStore((state) => state.removeTicker);

    const handleRemove = () => {
        removeTicker(symbol);
        // toggleSubscription(symbol, 'unsub');
    };

    if (!data) return null;

    return (
        <div className="group flex justify-between items-center p-3 border-b border-gray-700/50 hover:bg-gray-700/20 transition-colors">
            <div className="flex flex-col">
                <span className="font-bold text-blue-400">{symbol}</span>
            </div>

            <div className="flex items-center gap-4">
                <span className={`font-mono text-lg ${data.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    ${data.price.toFixed(2)}
                </span>

                <button
                    onClick={handleRemove}
                    className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/20 rounded text-gray-500 hover:text-red-500 transition-all"
                    title="Unfollow"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
        </div>
    );
});
