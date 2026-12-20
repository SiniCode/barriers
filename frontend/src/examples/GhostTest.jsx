import { useId, useRef, useState } from 'react'
import {
  Box,
  Button,
  Checkbox,
  Fade,
  FormControl,
  FormControlLabel,
  FormGroup,
  FormLabel,
  Radio,
  RadioGroup,
  Snackbar,
  TextField,
  Typography,
} from '@mui/material'

const undoSeconds = 8

const noAnswers = { name: '', style: '', walk: [], captain: '', stairs: '', wail: '', lamp: '' }

// Every answer is a string or an array
const isEmpty = (answers) => Object.values(answers).every((value) => value.length === 0)

const styles = [
  { value: 'sigh', label: 'Sighing in the stairwell', job: 'Senior Stairwell Sigher' },
  { value: 'rattle', label: 'Rattling chains', job: 'Head of Rattling' },
  {
    value: 'teacup',
    label: "Moving the keeper's teacup slightly to the left",
    job: 'Teacup Displacement Specialist',
  },
]

const obstacles = [
  { value: 'walls', label: 'Walls' },
  { value: 'doors', label: 'Locked doors' },
  { value: 'foghorn', label: 'The foghorn' },
  { value: 'conversations', label: 'Awkward conversations' },
]

const captainReplies = [
  { value: 'wave', label: 'Wave back', comment: 'The captains already like you.' },
  {
    value: 'fade',
    label: 'Fade away politely',
    comment: 'The captains will never be quite sure about you.',
  },
  {
    value: 'curtain',
    label: 'Pretend to be a curtain',
    comment: 'The lighthouse has no curtains, but nobody has noticed.',
  },
]

const stairCounts = [
  { value: '10', label: '10', comment: 'There will be a chair for you on every landing.' },
  { value: '100', label: '100', comment: 'The top of the tower is within your reach.' },
  {
    value: 'lost',
    label: 'I have lost count since 1873',
    comment: 'The stairs have lost count too.',
  },
]

const walkComment = (walk) => {
  if (walk.length === 0) return 'You do not walk through anything yet, so please use the door.'
  if (walk.includes('foghorn')) {
    return 'When you walk through the foghorn, please be careful not to turn it on.'
  }
  return 'You will not need a key.'
}

const harbourCounts = ['three', 'four', 'five', 'six', 'seven', 'eight', 'nine']

// Answers with only spaces do not count, as they are not used in the verdict either
const answerCount = (answers) =>
  Object.values(answers).filter((value) =>
    typeof value === 'string' ? value.trim() : value.length > 0,
  ).length

const lampComments = [
  'Your plan for the lamp is a bright idea.',
  'Your plan for the lamp has been passed on to the seagulls for review.',
  'Your plan for the lamp has given the keeper some light reading.',
  'Your plan for the lamp would keep any ship off the rocks.',
  'Your plan for the lamp outshines the lamp itself.',
]

const getVerdict = (answers) => {
  const { name, style, walk, captain, stairs, wail, lamp } = answers
  const harbours = harbourCounts[answerCount(answers) - 1]
  return {
    job: styles.find(({ value }) => value === style)?.job ?? 'Ghost Without Portfolio',
    text: [
      `Congratulations, ${name.trim() || 'nameless one'}!`,
      walkComment(walk),
      captainReplies.find(({ value }) => value === captain)?.comment,
      stairCounts.find(({ value }) => value === stairs)?.comment,
      wail.trim() && `Your wail, “${wail.trim()}”, was heard in ${harbours} harbours.`,
      lamp.trim() && lampComments[walk.length],
    ]
      .filter(Boolean)
      .join(' '),
  }
}

// Black also while a control in the group has focus, like the text field questions
const questionStyle = {
  color: 'text.primary',
  '&.Mui-focused': { color: 'text.primary' },
  fontWeight: 700,
  mb: 0.5,
}

const snackbarButtonStyle = {
  '&.Mui-focusVisible': { outlineColor: 'currentColor' },
  '@media (hover: hover)': { '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.15)' } },
}

// Discard answers stays focusable when there is nothing to discard: aria-disabled instead of
// disabled, so focus is not lost when the button you just pressed empties the answers, and
// closing the message can move focus back to it.
// The forced-colors rule is inside the aria-disabled selector, because a media query adds no
// specificity: on its own it would lose to the selector's colors.
const discardButtonStyle = {
  '&[aria-disabled="true"], &[aria-disabled="true"]:hover': {
    color: 'text.disabled',
    borderColor: 'action.disabledBackground',
    bgcolor: 'transparent',
    cursor: 'default',
    '@media (forced-colors: active)': { color: 'GrayText', borderColor: 'GrayText' },
  },
}

// The question is above the field and not an MUI floating label, which would be cut off
// on narrow screens instead of wrapping
const TextQuestion = ({ question, ...props }) => {
  const id = useId()
  return (
    <Box>
      <FormLabel htmlFor={id} sx={{ ...questionStyle, display: 'block' }}>
        {question}
      </FormLabel>
      <TextField id={id} size="small" fullWidth autoComplete="off" {...props} />
    </Box>
  )
}

const RadioQuestion = ({ question, options, value, onChange }) => {
  const id = useId()
  return (
    <FormControl>
      {/* A div, not MUI's default label: a label element cannot point to a group, and
          aria-labelledby names the group */}
      <FormLabel id={id} component="div" sx={questionStyle}>
        {question}
      </FormLabel>
      <RadioGroup aria-labelledby={id} name={id} value={value} onChange={onChange}>
        {options.map((option) => (
          <FormControlLabel
            key={option.value}
            value={option.value}
            control={<Radio />}
            label={option.label}
          />
        ))}
      </RadioGroup>
    </FormControl>
  )
}

const GhostTest = ({ timeLimit }) => {
  const [answers, setAnswers] = useState(noAnswers)
  const [verdict, setVerdict] = useState(null)
  // The answers that Restore discarded answers brings back. Every discard gets a new id, which
  // is the Snackbar's key: the previous message is removed and a new one opens, with its own
  // announcement and, in the failing version, its own timer. The id and answers are kept when
  // the message closes, so that it can fade out.
  const [undo, setUndo] = useState({ open: false, answers: noAnswers, id: 0 })
  const [restored, setRestored] = useState(false)
  const discardRef = useRef(null)
  const snackbarRef = useRef(null)

  const nothingToDiscard = isEmpty(answers)

  const discardAnswers = () => {
    if (nothingToDiscard) return
    setUndo({ open: true, answers, id: undo.id + 1 })
    setAnswers(noAnswers)
    setVerdict(null)
    setRestored(false)
  }

  const closeUndo = () => {
    // Focus would be lost with the message
    if (snackbarRef.current?.contains(document.activeElement)) discardRef.current.focus()
    setUndo({ ...undo, open: false })
  }

  const undoDiscard = () => {
    // Ignored while the message is fading out
    if (!undo.open) return
    closeUndo()
    setAnswers(undo.answers)
    setVerdict(null)
    setRestored(true)
  }

  // Also closes the message: Restore discarded answers would replace the answers that the
  // verdict is about
  const showVerdict = () => {
    if (undo.open) closeUndo()
    setVerdict(getVerdict(answers))
    setRestored(false)
  }

  // MUI also closes a Snackbar on Escape and on a click anywhere else on the page. Those are
  // ignored, so that the message closes only with its buttons or when the time runs out.
  const handleSnackbarClose = (_event, reason) => {
    if (reason === 'timeout') closeUndo()
  }

  const setAnswer = (key) => (event) => setAnswers({ ...answers, [key]: event.target.value })

  const toggleWalk = (event) => {
    const { value, checked } = event.target
    setAnswers({
      ...answers,
      walk: checked ? [...answers.walk, value] : answers.walk.filter((item) => item !== value),
    })
  }

  return (
    <Box sx={{ maxWidth: '36rem' }}>
      <Typography variant="h6" component="h4" sx={{ fontWeight: 700, mb: 1 }}>
        Aptitude test for a lighthouse ghost
      </Typography>
      <Typography>
        Do you have what it takes to haunt a lighthouse? Answer seven questions and get your
        verdict at once. You can skip any question.
      </Typography>

      {/* Not a form element: nothing is sent anywhere, and in a form with a submit button, Enter
          in a field would show the verdict by accident and close the undo message */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, mt: 3 }}>
        <TextQuestion
          question="What is your ghost name?"
          value={answers.name}
          onChange={setAnswer('name')}
        />
        <RadioQuestion
          question="How do you prefer to haunt?"
          options={styles}
          value={answers.style}
          onChange={setAnswer('style')}
        />
        <FormControl component="fieldset">
          <FormLabel component="legend" sx={questionStyle}>
            Which of these can you walk through?
          </FormLabel>
          <FormGroup>
            {obstacles.map(({ value, label }) => (
              <FormControlLabel
                key={value}
                control={
                  <Checkbox
                    value={value}
                    checked={answers.walk.includes(value)}
                    onChange={toggleWalk}
                  />
                }
                label={label}
              />
            ))}
          </FormGroup>
        </FormControl>
        <RadioQuestion
          question="A ship's captain waves at you. What do you do?"
          options={captainReplies}
          value={answers.captain}
          onChange={setAnswer('captain')}
        />
        <RadioQuestion
          question="How many stairs can you float up without a break?"
          options={stairCounts}
          value={answers.stairs}
          onChange={setAnswer('stairs')}
        />
        <TextQuestion
          question="Write your best ghostly wail."
          value={answers.wail}
          onChange={setAnswer('wail')}
        />
        <TextQuestion
          question="What would you do if the lamp went out?"
          multiline
          rows={3}
          value={answers.lamp}
          onChange={setAnswer('lamp')}
        />
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
          <Button variant="contained" onClick={showVerdict}>
            See your verdict
          </Button>
          {/* No ripple while unavailable, so that a press does not look like it did something */}
          <Button
            ref={discardRef}
            variant="outlined"
            aria-disabled={nothingToDiscard}
            disableRipple={nothingToDiscard}
            onClick={discardAnswers}
            sx={discardButtonStyle}
          >
            Discard answers
          </Button>
        </Box>
        <Box>
          {/* A Snackbar is normally fixed to the edge of the window. This one stays in the
              example box, right after the buttons, so Restore discarded answers is the next tab
              stop after Discard answers. The button's name says what it does, because the
              message is not read with it when the user tabs to it. Focus stays on Discard
              answers: MUI pauses the timer while focus is in the message, which would hide the
              failure.
              The message is added inside a live region that is always in the page, and the Snackbar's
              own alert role is removed, so that the message is not announced twice. Without
              aria-atomic, Orca does not read the message: it would read only the added element,
              which is a div with the text nested inside. */}
          <Box aria-live="polite" aria-atomic="true">
            <Snackbar
              key={undo.id}
              ref={snackbarRef}
              open={undo.open}
              autoHideDuration={timeLimit ? undoSeconds * 1000 : null}
              onClose={handleSnackbarClose}
              // Names the button, because screen readers announce only the text, not the
              // buttons in the message
              message="Answers discarded. To get them back, select Restore discarded answers."
              action={
                // No ripple: it adds elements inside the live region, and with aria-atomic Orca
                // would then read the whole message again when the button is pressed
                <>
                  <Button
                    color="inherit"
                    size="small"
                    disableRipple
                    onClick={undoDiscard}
                    sx={snackbarButtonStyle}
                  >
                    Restore discarded answers
                  </Button>
                  <Button
                    color="inherit"
                    size="small"
                    disableRipple
                    onClick={closeUndo}
                    sx={snackbarButtonStyle}
                  >
                    Close message
                  </Button>
                </>
              }
              slots={{ transition: Fade }}
              slotProps={{
                // The message opens below the buttons, so it can be out of view when Discard
                // answers is at the bottom of the window. 'nearest' scrolls only as far as
                // needed, and not at all when the message is already visible. Focus stays on
                // Discard answers.
                transition: { onEnter: (node) => node.scrollIntoView({ block: 'nearest' }) },
                content: {
                  // null, not undefined, because MUI uses its default for undefined
                  role: null,
                  sx: {
                    border: '1px solid transparent',
                    '& .MuiSnackbarContent-action': {
                      flexWrap: 'wrap',
                      justifyContent: 'flex-end',
                      gap: 1,
                    },
                  },
                },
              }}
              sx={{ position: 'static', mb: 3 }}
            />
          </Box>
          {/* Always in the page, so that screen readers announce the verdict or the restored
              answers when the text appears. Focus stays on the button. */}
          <Box aria-live="polite" aria-atomic="true">
            {verdict && (
              <>
                <Typography sx={{ fontWeight: 700, mb: 1 }}>
                  Your verdict: {verdict.job}.
                </Typography>
                <Typography>{verdict.text}</Typography>
              </>
            )}
            {restored && <Typography>Answers restored.</Typography>}
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default GhostTest
