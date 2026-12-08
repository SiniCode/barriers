import { useId, useState } from 'react'
import { Box, Button, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup } from '@mui/material'
import { visuallyHidden } from '@mui/utils'

// One Yes/No question with a button that clears the answer. Both versions render the
// same components, so they look the same. The question is shown visually next to its
// radio buttons and its Clear answer button, but only the fixed version exposes that
// relationship: the question names the radio group (FormLabel id + aria-labelledby, as in
// the MUI docs) and is part of the button's name as visually hidden text. In the failing version screen readers
// announce just "Yes", "No" and "Clear answer". The answers are not saved or sent anywhere.
const HotTake = ({ question, linked }) => {
  const [answer, setAnswer] = useState('')
  const labelId = useId()

  return (
    <FormControl sx={{ display: 'block', mb: 2 }}>
      <FormLabel
        id={labelId}
        component="div"
        sx={{ color: 'text.primary', '&.Mui-focused': { color: 'text.primary' } }}
      >
        {question}
      </FormLabel>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: 1 }}>
        <RadioGroup
          row
          value={answer}
          onChange={(event) => setAnswer(event.target.value)}
          aria-labelledby={linked ? labelId : undefined}
        >
          <FormControlLabel value="yes" control={<Radio />} label="Yes" />
          <FormControlLabel value="no" control={<Radio />} label="No" />
        </RadioGroup>
        {/* The question is added as visually hidden text, so the name comes from the
            button's own content. With aria-labelledby pointing to the question, some screen
            readers read the question element and then the name, so the question twice.
            The name starts with the visible text "Clear answer", so speech input users can
            still say what they see (2.5.3 Label in Name). */}
        <Button variant="outlined" size="small" onClick={() => setAnswer('')}>
          Clear answer
          {linked && (
            <Box component="span" sx={visuallyHidden}>
              {` to: ${question}`}
            </Box>
          )}
        </Button>
      </Box>
    </FormControl>
  )
}

const HotTakesPoll = ({ linked }) => (
  <>
    <HotTake question="Is a hot dog a sandwich?" linked={linked} />
    <HotTake question="Does pineapple belong on pizza?" linked={linked} />
  </>
)

export default HotTakesPoll
