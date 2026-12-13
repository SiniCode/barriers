import { useState } from 'react'
import { Link as RouterLink } from 'react-router'
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Link,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import ExternalLink from './ExternalLink.jsx'
import { criterionUrl, wcag } from '../wcag.js'

// Renders one failure definition: explanation, broken/fixed toggle and the specimen.
// Only the box marked with data-failure contains an intentional WCAG failure.
const FailureDemo = ({ failure }) => {
  const [mode, setMode] = useState('broken')
  const headingId = `${failure.id}-heading`
  const criterionId = `${failure.id}-criterion`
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
          mt: 1,
          p: 2,
          border: 2,
          borderColor: isBroken ? 'failing.main' : 'fixed.main',
          borderRadius: 1,
        }}
      >
        <Typography variant="h6" component="h3" sx={{ fontWeight: 700, mb: 1 }}>
          {isBroken ? 'Failing example' : 'Fixed example'}
        </Typography>
        <Example />
      </Box>

      {failure.note && (
        <Typography variant="body2" sx={{ mt: 1 }}>
          <strong>Note:</strong> {failure.note}
        </Typography>
      )}

      {/* The success criterion quoted from WCAG 2.2 and the link to its Understanding page,
          collapsed by default. The summary is a button inside an h3 (MUI default). In forced
          colors mode the background is dropped and the border keeps the box visible. */}
      <Accordion
        disableGutters
        elevation={0}
        sx={{
          mt: 2,
          bgcolor: 'primary.lavender',
          border: 1,
          borderColor: 'primary.main',
          borderRadius: 1,
          // Keeps the summary's hover background inside the rounded corners
          overflow: 'hidden',
          '&::before': { display: 'none' },
        }}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon sx={{ color: 'primary.main' }} />}
          aria-controls={criterionId}
          id={`${criterionId}-summary`}
          sx={{
            fontWeight: 700,
            '&.Mui-focusVisible': { bgcolor: 'transparent', outlineOffset: '-5px' },
            // After focusVisible, so hover shows on a focused button too. Only for devices
            // that can hover, so the color does not stick after a tap.
            '@media (hover: hover)': { '&:hover': { bgcolor: 'primary.lavenderHover' } },
          }}
        >
          Success criterion {failure.sc} in WCAG 2.2
        </AccordionSummary>
        <AccordionDetails id={criterionId} sx={{ pt: 0 }}>
          <Box component="blockquote" sx={{ m: 0 }}>
            <Typography>{failure.criterion}</Typography>
            {failure.criterionList && (
              <Box component="ul" sx={{ mt: 1, mb: 0, pl: 3 }}>
                {failure.criterionList.map((item) => (
                  <Typography component="li" key={item.term ?? item.text} sx={{ mb: 0.5 }}>
                    {item.term && (
                      <>
                        <strong>{item.term}:</strong>{' '}
                      </>
                    )}
                    {item.text}
                  </Typography>
                ))}
              </Box>
            )}
            {failure.criterionAfter && <Typography sx={{ mt: 1 }}>{failure.criterionAfter}</Typography>}
          </Box>
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2">Source:</Typography>
            <Typography variant="body2">
              <ExternalLink href={criterionUrl(failure.understandingUrl)}>
                {wcag.title}, Success Criterion {failure.sc}
              </ExternalLink>
              , {wcag.status}.
            </Typography>
            <Typography variant="body2">{wcag.copyright}</Typography>
            <Typography variant="body2">
              <ExternalLink href={wcag.licenseUrl}>W3C document license</ExternalLink>
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ mt: 1.5 }}>
            More information:
          </Typography>
          <Typography variant="body2">
            <ExternalLink href={failure.understandingUrl}>
              Understanding {failure.sc} {failure.title} (W3C)
            </ExternalLink>
          </Typography>
          {failure.criterionLinks?.map((link) => (
            <Typography variant="body2" key={link.href}>
              <ExternalLink href={link.href}>{link.text}</ExternalLink>
            </Typography>
          ))}
        </AccordionDetails>
      </Accordion>
    </Box>
  )
}

export default FailureDemo
