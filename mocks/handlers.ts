import { http, HttpResponse, ws } from 'msw'

const socket = ws.link('wss://api.example.com/chat')

export const handlers = [
  http.get('/api/user', () => {
    return HttpResponse.json({ id: 1, name: 'Alex' })
  }),

  socket.addEventListener('connection', ({ client }) => {
    let intervalId: NodeJS.Timeout | null = null

    client.addEventListener('message', (event) => {
      const data = event.data

      if (data === 'START_RANDOM') {
        // Prevent multiple intervals
        if (intervalId) return 
        
        client.send('System: Starting random broadcast...')
        intervalId = setInterval(() => {
          const randomVal = Math.floor(Math.random() * 100)
          client.send(`Server Broadcast: Random number is ${randomVal}`)
        }, 1000)
      }

      if (data === 'STOP_RANDOM') {
        if (intervalId) {
          clearInterval(intervalId)
          intervalId = null
          client.send('System: Broadcast stopped.')
        }
      }
      
      if (data === 'ping') {
        client.send('pong')
      }
    })

    // Clean up if the browser tab closes or socket disconnects
    client.addEventListener('close', () => {
      if (intervalId) clearInterval(intervalId)
    })
  }),
]