import React from 'react'

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <header>
        <h1>My MSW-Mocked App</h1>
        <nav style={{ marginBottom: '1rem', borderBottom: '1px solid #ccc' }}>
          Mocking: HTTP & WebSockets
        </nav>
      </header>
      <main>{children}</main>
    </div>
  )
}