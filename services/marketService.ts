import { useTickerStore } from '../stores/useTickerStore';
import { useNotificationStore } from '../stores/useNotificationStore';

// 1. Private registry of active symbols
const activeSubscriptions = new Set<string>();
let streamInterval: NodeJS.Timeout | null = null;
/**
 * Simulates real-time data ingestion. 
 * In a real app, this would be your socket.onmessage handler.
 */
const startDataStream = () => {
    if (streamInterval) return;

    streamInterval = setInterval(() => {
        if (activeSubscriptions.size === 0) return;

        activeSubscriptions.forEach((symbol) => {
            // Simulate market volatility
            const basePrice = 150;
            const price = basePrice + (Math.random() * 20 - 10);
            const change = (Math.random() * 2) - 1;

            // Update the Store (High-Frequency O(1) Map Update)
            useTickerStore.getState().updateTicker(symbol, { price, change });

            // Trigger Side-Effect (Notification) if certain logic is met
            if (price > 158) {
                useNotificationStore.getState().addNotify(`Target Hit: ${symbol} is surging!`, 'success');
            }
        });
    }, 100); // 10 updates per second per ticker
};

/**
 * Public method to manage the subscription list
 */
export const toggleSubscription = (symbol: string, action: 'sub' | 'unsub') => {
    const upperSymbol = symbol.toUpperCase();

    if (action === 'sub') {
        activeSubscriptions.add(upperSymbol);
        // Start stream if first sub
        if (!streamInterval) startDataStream();
    } else {
        activeSubscriptions.delete(upperSymbol);
        // Stop stream if no subs left to save CPU
        if (activeSubscriptions.size === 0 && streamInterval) {
            clearInterval(streamInterval);
            streamInterval = null;
        }
    }
};

/**
 * Initializer for the App (called in _app.tsx)
 */
export const initMarketWS = () => {
    console.log("Market Service Initialized. Waiting for subscriptions...");
};