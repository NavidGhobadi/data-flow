import { initMarketWS } from '@/services/marketService';
import React, { useEffect } from 'react'

export const Layout = ({ children }: { children: React.ReactNode }) => {
    useEffect(() => {
        // Start the socket only on the client
        initMarketWS();
    }, []);
    return (
        <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
            <main>{children}</main>
        </div>
    )
}