import { useEffect, useRef, useState } from 'react'
import { Box, Button, Card, CardContent, Typography } from '@mui/material'
import SelfImprovementIcon from '@mui/icons-material/SelfImprovement'
import EmojiPeopleIcon from '@mui/icons-material/EmojiPeople'

const exercises = [
  {
    name: 'Easy cross-legged seat',
    Icon: SelfImprovementIcon,
    steps:
      'Sit on the floor or on a cushion and cross your legs loosely in front of you. Rest your hands on your knees, lengthen your back and relax your shoulders. Breathe slowly in and out ten times.',
  },
  {
    name: 'Side bend',
    Icon: EmojiPeopleIcon,
    steps:
      'Stand with your feet hip-width apart. Raise your right arm straight up and keep your left arm down by your side. Lean gently to the left and let your left hand slide down your leg. Hold for three slow breaths, then switch sides.',
  },
]

// Sunset from deep indigo at the top to pale gold at the bottom. White text on it goes
// from 16.05:1 at the top to 1.25:1 at the bottom, and drops below 4.5:1 at about half way.
const sunset = 'linear-gradient(#2B1055 0%, #7A2A7E 35%, #D9506A 60%, #F59A5B 80%, #FFE3A3 100%)'
// The fix keeps the sunset and lays a dark scrim over it, from clear at the top to 60%
// at the bottom. White text then has at least 5.81:1 at every point of the card, so it
// passes whatever the card's height and wherever the text wraps.
const scrim = 'linear-gradient(rgba(26, 8, 51, 0), rgba(26, 8, 51, 0.6))'

// The colors go in MUI's own CSS variables, not in bgcolor and color. MUI's disabled
// style sets background-color and color directly, so it still wins. A plain '&:hover'
// with bgcolor would beat the disabled background (same specificity, later) but not the
// disabled text color, leaving gray text on orange or indigo. Hover is only for devices
// that can hover: on touch screens :hover sticks to the tapped button.
const buttonStyle = (lowContrast) => ({
  '--variant-containedBg': lowContrast ? '#F59A5B' : '#2B1055',
  '--variant-containedColor': '#FFFFFF',
  '@media (hover: hover)': {
    '&:hover': { '--variant-containedBg': lowContrast ? '#E8834A' : '#4A2384' },
  },
})

const ExerciseCards = ({ lowContrast }) => {
  const [index, setIndex] = useState(0)
  const previousRef = useRef(null)
  const nextRef = useRef(null)
  // A disabled button loses focus. When the pressed button becomes disabled, focus moves
  // to the other one, after the render that enables it.
  const focusAfterRender = useRef(null)

  useEffect(() => {
    focusAfterRender.current?.current?.focus()
    focusAfterRender.current = null
  }, [index])

  const last = exercises.length - 1
  const { name, Icon, steps } = exercises[index]

  const goTo = (newIndex) => {
    if (newIndex === 0) focusAfterRender.current = nextRef
    if (newIndex === last) focusAfterRender.current = previousRef
    setIndex(newIndex)
  }

  return (
    <>
      <Card
        sx={{
          maxWidth: '28rem',
          minHeight: '22rem',
          display: 'flex',
          background: lowContrast ? sunset : `${scrim}, ${sunset}`,
          color: '#FFFFFF',
        }}
      >
        <CardContent
          sx={{
            flexGrow: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 3,
            // Leave some sunset below the instructions. MUI sets the bottom padding with
            // :last-child, so the override needs the same selector.
            '&:last-child': { pb: 6 },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {/* Decorative: the heading and instructions say everything the icon shows. */}
            <Icon sx={{ fontSize: '4rem' }} />
            <Box aria-live="polite" aria-atomic="true">
              <Box key={index}>
                <Typography variant="h5" component="h4" sx={{ fontWeight: 700 }}>
                  {name}
                </Typography>
                <Typography>{`Exercise ${index + 1} of ${exercises.length}`}</Typography>
              </Box>
            </Box>
          </Box>
          <Box>
            <Typography sx={{ mb: 1 }}>{steps}</Typography>
            <Typography>Move gently and stop if anything hurts.</Typography>
          </Box>
        </CardContent>
      </Card>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 2 }}>
        <Button
          ref={previousRef}
          variant="contained"
          disabled={index === 0}
          onClick={() => goTo(index - 1)}
          sx={buttonStyle(lowContrast)}
        >
          Previous exercise
        </Button>
        <Button
          ref={nextRef}
          variant="contained"
          disabled={index === last}
          onClick={() => goTo(index + 1)}
          sx={buttonStyle(lowContrast)}
        >
          Next exercise
        </Button>
      </Box>
    </>
  )
}

export default ExerciseCards
