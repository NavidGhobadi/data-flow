import { useEffect, useState, useRef } from 'react'

export default function Home() {
  const [messages, setMessages] = useState<string[]>([])
  const [isBroadcasting, setIsBroadcasting] = useState(false)
  const socketRef = useRef<WebSocket | null>(null)

  useEffect(() => {
    const ws = new WebSocket('wss://api.example.com/chat')
    socketRef.current = ws
    
    ws.onmessage = (event) => {
      setMessages(prev => [...prev, event.data])
    }

    return () => ws.close()
  }, [])

  const toggleBroadcast = () => {
    if (isBroadcasting) {
      socketRef.current?.send('STOP_RANDOM')
    } else {
      socketRef.current?.send('START_RANDOM')
    }
    setIsBroadcasting(!isBroadcasting)
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>Socket Controls</h2>
      
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <button 
          onClick={() => socketRef.current?.send('ping')}
          style={{ padding: '8px' }}
        >
          Send Ping
        </button>

        <button 
          onClick={toggleBroadcast}
          style={{ 
            padding: '8px', 
            background: isBroadcasting ? '#ff4d4d' : '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '4px'
          }}
        >
          {isBroadcasting ? 'Stop Random Messages' : 'Start Random Messages'}
        </button>
      </div>

      <div style={{ 
        height: '300px', 
        border: '1px solid #ccc', 
        overflowY: 'scroll', 
        padding: '10px',
        backgroundColor: '#fafafa' 
      }}>
        {messages.map((m, i) => <div key={i} style={{ marginBottom: '5px' }}>{m}</div>)}
      </div>
    </div>
  )
}