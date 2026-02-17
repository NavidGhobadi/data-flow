import { http, HttpResponse, ws } from 'msw'

// Define the WebSocket link
const chat = ws.link('wss://api.example.com/chat')

export const handlers = [
  // --- HTTP Mocking ---
  http.get('/api/user', () => {
    return HttpResponse.json({ id: 1, name: 'Alex' })
  }),

  // --- WebSocket Mocking ---
  chat.addEventListener('connection', ({ client }) => {
    client.send(JSON.stringify({ message: 'Connected to mock socket!' }))

    client.addEventListener('message', (event) => {
      if (event.data === 'ping') {
        client.send('pong')
      }
    })
  }),
]