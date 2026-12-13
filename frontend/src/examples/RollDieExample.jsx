import { useState } from 'react'
import { Box, Button, Typography } from '@mui/material'

const rollDie = () => Math.floor(Math.random() * 6) + 1

// The status message region is present in both versions so that only
// keyboard access differs between them (4.1.3 Status Messages is met in both).
// The roll count makes every press change the message, even when the same number comes up twice.
const RollDieExample = ({ broken }) => {
  const [rolls, setRolls] = useState(0)
  const [result, setResult] = useState(null)
  const handleClick = () => {
    setRolls((count) => count + 1)
    setResult(rollDie())
  }

  return (
    <>
      <Typography sx={{ mb: 1 }}>Roll a six-sided die. Nothing is saved or sent anywhere.</Typography>
      {broken ? (
        // A plain Box styled to look like a contained MUI Button.
        // It reacts to mouse clicks only: no focus, no role, no keyboard handling.
        <Box
          onClick={handleClick}
          sx={{
            display: 'inline-block',
            px: 2,
            py: 0.75,
            borderRadius: 1,
            bgcolor: 'primary.main',
            color: 'primary.contrastText',
            fontWeight: 500,
            fontSize: '0.875rem',
            letterSpacing: '0.02857em',
            textTransform: 'uppercase',
            boxShadow: 2,
            cursor: 'pointer',
            userSelect: 'none',
            '@media (hover: hover)': { '&:hover': { bgcolor: 'primary.light' } },
            '@media (forced-colors: active)': { border: '1px solid ButtonText' },
          }}
        >
          Roll a die
        </Box>
      ) : (
        <Button variant="contained" onClick={handleClick} sx={{ '@media (hover: hover)': { '&:hover': { bgcolor: 'primary.light' } } }}>
          Roll a die
        </Button>
      )}
      {/* aria-live instead of role="status": Orca reads a status role as "status bar"
          without its text in browse mode. This is an ordinary paragraph that is also announced. */}
      <Typography aria-live="polite" aria-atomic="true" sx={{ mt: 1, minHeight: '1.5em' }}>
        {result ? `Roll ${rolls}: you rolled a ${result}.` : ''}
      </Typography>
    </>
  )
}

export default RollDieExample
