import { useId, useState } from 'react'
import { Button, Collapse, Typography } from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'

// A disclosure: a button that shows and hides a panel. MUI Button gives it a name
// (its text) and the button role. The open/closed state is shown visually by the
// rotating icon and the panel, and exposed to assistive technology only through
// aria-expanded. The button text stays the same in both states, so that the text
// does not hint at the state in the failing version.
const DisclosureExample = ({ exposeState }) => {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <>
      <Typography sx={{ mb: 1 }}>Riddle: What has keys but can’t open locks?</Typography>
      <Button
        variant="outlined"
        endIcon={
          <ExpandMoreIcon
            sx={{
              transform: open ? 'rotate(180deg)' : 'none',
              transition: (theme) => theme.transitions.create('transform'),
            }}
          />
        }
        onClick={() => setOpen((value) => !value)}
        aria-expanded={exposeState ? open : undefined}
        aria-controls={exposeState ? panelId : undefined}
      >
        Answer
      </Button>
      {/* Collapse hides the panel with visibility: hidden when closed,
          so its content is also hidden from screen readers. */}
      <Collapse in={open} id={panelId}>
        <Typography sx={{ mt: 1 }}>A keyboard. A piano works too!</Typography>
      </Collapse>
    </>
  )
}

export default DisclosureExample
