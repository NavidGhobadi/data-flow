import { useMemo } from 'react';
import { useTickerStore } from '../stores/useTickerStore';
import { TickerRow } from './TickerRow';

export const TickerList = () => {
    // Subscribe ONLY to the length/keys changes
    const symbolsTick = useTickerStore((state) => state.symbolsTick);

    const symbols = useMemo(() => {
        return Array.from(useTickerStore.getState().tickerMap.keys());
    }, [symbolsTick]);

    if (symbols.length === 0) {
        return <div className="text-gray-500 text-center py-10">No tickers tracked yet.</div>;
    }

    return (
        <div className="space-y-1">
            {symbols.map((symbol) => (
                <TickerRow key={symbol} symbol={symbol} />
            ))}
        </div>
    );
};