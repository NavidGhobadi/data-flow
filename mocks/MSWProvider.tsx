'use client'
import React, { useEffect, useState } from 'react'

export const MSWProvider = ({ children }: { children: React.ReactNode }) => {
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    async function initMocks() {
      if (process.env.NODE_ENV === 'development') {
        const { worker } = await import('./browser')
        // Start the worker and wait for it to be ready
        await worker.start({
          onUnhandledRequest: 'bypass', // Don't warn about real Next.js assets
        })
      }
      setIsReady(true)
    }

    initMocks()
  }, [])

  if (!isReady) return <div>Loading Mocks...</div>

  return <>{children}</>
}