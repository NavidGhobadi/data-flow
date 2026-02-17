import { useEffect, useState, useRef } from 'react'

export default function Home() {
  const [user, setUser] = useState<any>(null)
  const [messages, setMessages] = useState<string[]>([])
  const socketRef = useRef<WebSocket | null>(null)

  useEffect(() => {
    // 1. Test HTTP Mock
    fetch('/api/user')
      .then(res => res.json())
      .then(data => setUser(data))

    // 2. Initialize WebSocket Mock
    const ws = new WebSocket('wss://api.example.com/chat')
    socketRef.current = ws
    
    ws.onmessage = (event) => {
      setMessages(prev => [...prev, `Server: ${event.data}`])
    }

    return () => ws.close()
  }, [])

  const sendPing = () => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      setMessages(prev => [...prev, 'You: ping'])
      socketRef.current.send('ping') // This triggers the MSW handler!
    }
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <section style={{ marginBottom: '2rem', padding: '1rem', background: '#f4f4f4' }}>
        <h3>HTTP Mock Result:</h3>
        <p>{user ? `Welcome back, ${user.name}!` : 'Fetching user...'}</p>
      </section>

      <section style={{ padding: '1rem', border: '1px solid #ddd' }}>
        <h3>WebSocket Mock (Chat):</h3>
        
        <div style={{ height: '150px', overflowY: 'auto', background: '#fff', padding: '10px', marginBottom: '10px' }}>
          {messages.map((msg, i) => (
            <div key={i} style={{ color: msg.startsWith('You') ? 'blue' : 'green' }}>
              {msg}
            </div>
          ))}
        </div>

        <button 
          onClick={sendPing}
          style={{ padding: '10px 20px', cursor: 'pointer', background: '#0070f3', color: 'white', border: 'none', borderRadius: '5px' }}
        >
          Send "ping" to Mock Server
        </button>
      </section>
    </div>
  )
}