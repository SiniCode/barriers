import { useState } from 'react'
import { Link as RouterLink } from 'react-router'
import { Box, Link, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material'

// Renders one failure definition: explanation, broken/fixed toggle and the specimen.
// Only the box marked with data-failure contains an intentional WCAG failure.
const FailureDemo = ({ failure }) => {
  const [mode, setMode] = useState('broken')
  const headingId = `${failure.id}-heading`
  const isBroken = mode === 'broken'
  const Example = isBroken ? failure.Broken : failure.Fixed

  const handleModeChange = (_event, newMode) => {
    if (newMode) setMode(newMode)
  }

  return (
    <Box component="section" aria-labelledby={headingId} sx={{ mb: 6 }}>
      <Typography id={headingId} variant="h5" component="h2" gutterBottom>
        {failure.sc} {failure.title} (Level {failure.level})
      </Typography>

      <Typography sx={{ mb: 1 }}>{failure.description}</Typography>
      <Typography sx={{ mb: 2 }}>
        <strong>How to test:</strong> {failure.howToTest}
        {/* For examples operated with arrow keys, where the screen reader may stay in browse mode */}
        {failure.screenReaderModes && (
          <>
            {' '}
            If the arrow keys read single letters instead of operating the control, the screen
            reader is in browse mode. See{' '}
            <Link component={RouterLink} to="/#screen-readers">
              how to switch to focus mode
            </Link>
            .
          </>
        )}
      </Typography>

      <ToggleButtonGroup
        value={mode}
        exclusive
        onChange={handleModeChange}
        aria-label={`Example version for ${failure.sc}`}
        size="small"
      >
        <ToggleButton value="broken">Failing version</ToggleButton>
        <ToggleButton value="fixed">Fixed version</ToggleButton>
      </ToggleButtonGroup>

      <Box
        data-failure={isBroken ? failure.sc : undefined}
        sx={{
          mt: 2,
          p: 2,
          border: 2,
          borderColor: isBroken ? 'failing.main' : 'fixed.main',
          borderRadius: 1,
        }}
      >
        <Typography variant="subtitle1" component="h3" sx={{ fontWeight: 700, mb: 1 }}>
          {isBroken ? 'Failing example' : 'Fixed example'}
        </Typography>
        <Example />
      </Box>

      {failure.note && (
        <Typography variant="body2" sx={{ mt: 1 }}>
          <strong>Note:</strong> {failure.note}
        </Typography>
      )}

      <Typography sx={{ mt: 2 }}>
        <Link href={failure.understandingUrl}>
          Understanding {failure.sc} {failure.title} (W3C)
        </Link>
      </Typography>
    </Box>
  )
}

export default FailureDemo
