import { useEffect, useState } from 'react'
import { CssBaseline, Container, Typography, Button } from '@mui/material'

function App() {
  const [message, setMessage] = useState('Loading...')

  useEffect(() => {
    fetch('/api/hello')
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage('Could not reach the backend'))
  }, []);

  return (
    <>
      <CssBaseline />
      <Container sx={{ mt: 4 }}>
        <Typography variant="h3" gutterBottom>Barriers</Typography>
        <Typography sx={{ mb: 2 }}>{message}</Typography>
        <Button variant="contained">Hello MUI</Button>
      </Container>
    </>
  )
}

export default App
