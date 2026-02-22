import { toggleSubscription } from '@/services/marketService';
import { create } from 'zustand';

export interface TickerData { price: number; change: number; }

let updateBuffer = new Map<string, TickerData>();
let isFrameScheduled = false;

interface TickerStore {
    tickerMap: Map<string, TickerData>;
    tick: number;        // Price updates (60fps)
    symbolsTick: number; // Only changes when a NEW symbol is added
    updateTicker: (symbol: string, data: TickerData) => void;
    removeTicker: (symbol: string) => void;
}

export const useTickerStore = create<TickerStore>((set) => ({
    tickerMap: new Map(),
    tick: 0,
    symbolsTick: 0,
    updateTicker: (symbol, data) => {

        const currentMap = useTickerStore.getState().tickerMap;
        const existing = currentMap.get(symbol);

        if (existing && existing.price === data.price && existing.change === data.change) {
            return;
        }

        const isNew = !existing;
        updateBuffer.set(symbol, data);

        if (!isFrameScheduled) {
            isFrameScheduled = true;
            requestAnimationFrame(() => {
                set((state) => {
                    updateBuffer.forEach((val, key) => state.tickerMap.set(key, val));
                    updateBuffer.clear();
                    isFrameScheduled = false;
                    return {
                        tick: state.tick + 1,
                        // Only increment symbolsTick if the size of the map changed
                        symbolsTick: isNew ? state.symbolsTick + 1 : state.symbolsTick
                    };
                });
            });
        }
    },
    removeTicker: (symbol) => {
        // 1. Inform the Service to stop processing this symbol
        toggleSubscription(symbol, 'unsub');

        // 2. Remove from the local State
        set((state) => {
            const newMap = new Map(state.tickerMap); // Shallow copy for React
            newMap.delete(symbol);
            return {
                tickerMap: newMap,
                symbolsTick: state.symbolsTick + 1
            };
        });
    },
}));