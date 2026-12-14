import { useId, useState } from 'react'
import { Box, Card, CardContent, Chip, Paper, Popper, TextField, Tooltip, Typography } from '@mui/material'

const ink = '#2B2B2B'
const parchment = '#F4F1EA'

const colors = {
  ember: '#B3361B',
  frost: '#2C6E9B',
  swamp: '#4A6B1F',
  pocket: '#7A4A9E',
}

// The shared frame of every illustration: a light background with an outline, so the
// picture keeps its colors and stays visible in forced colors mode.
const Picture = ({ label, children }) => (
  <Box
    component="svg"
    viewBox="0 0 120 120"
    role="img"
    aria-label={label}
    focusable="false"
    sx={{
      display: 'block',
      width: '8rem',
      height: 'auto',
      alignSelf: 'end',
      forcedColorAdjust: 'none',
    }}
  >
    <rect x="1" y="1" width="118" height="118" rx="8" fill={parchment} stroke={ink} strokeWidth="2" />
    {children}
  </Box>
)

const Dragon = ({ color }) => (
  <g fill={color}>
    {/* Tail, wing, body, legs, neck, head and horn */}
    <polygon points="34,78 6,60 14,74 30,90" />
    <polygon points="48,64 60,26 66,40 80,30 76,64" opacity="0.75" />
    <ellipse cx="58" cy="78" rx="28" ry="18" />
    <rect x="42" y="88" width="8" height="16" rx="3" />
    <rect x="66" y="88" width="8" height="16" rx="3" />
    <polygon points="74,70 84,50 96,54 86,78" />
    <ellipse cx="94" cy="50" rx="14" ry="11" />
    <polygon points="90,40 94,28 98,40" />
    <circle cx="98" cy="47" r="3" fill="#FFFFFF" />
    <circle cx="98.5" cy="47" r="1.5" fill={ink} />
  </g>
)

const EmberLevel = () => (
  <g strokeLinecap="round" fill="none">
    <path d="M 20 84 A 40 40 0 0 1 100 84" stroke="#C9C2B4" strokeWidth="12" />
    <path d="M 20 84 A 40 40 0 0 1 88.3 55.7" stroke={colors.ember} strokeWidth="12" />
    <g stroke={ink} strokeWidth="3">
      <line x1="30" y1="84" x2="36" y2="84" />
      <line x1="38.8" y1="62.8" x2="43" y2="67" />
      <line x1="60" y1="54" x2="60" y2="60" />
      <line x1="81.2" y1="62.8" x2="77" y2="67" />
      <line x1="90" y1="84" x2="84" y2="84" />
    </g>
    <line x1="60" y1="84" x2="84" y2="60" stroke={ink} strokeWidth="4" />
    <circle cx="60" cy="84" r="5" fill={ink} />
  </g>
)

const HoardRotation = () => (
  <g>
    <path d="M 26 94 Q 60 46 94 94 Z" fill="#C9962B" stroke="#7A5A12" strokeWidth="2" />
    <g fill="#E3B94F" stroke="#7A5A12" strokeWidth="2">
      <ellipse cx="48" cy="82" rx="8" ry="4" />
      <ellipse cx="62" cy="72" rx="8" ry="4" />
      <ellipse cx="74" cy="86" rx="8" ry="4" />
    </g>
    <path d="M 20.2 49 A 46 46 0 0 1 99.8 49" fill="none" stroke={ink} strokeWidth="4" />
    <polygon points="103.8,55.9 104.1,46.5 95.5,51.5" fill={ink} stroke={ink} strokeWidth="2" strokeLinejoin="round" />
  </g>
)

const IcicleTrimming = () => (
  <g>
    <rect x="16" y="24" width="88" height="12" rx="3" fill={colors.frost} />
    <g fill="#BFE0F2" stroke={colors.frost} strokeWidth="2" strokeLinejoin="round">
      <polygon points="28,36 40,36 34,96" />
      <polygon points="52,36 66,36 59,104" />
      <polygon points="78,36 90,36 84,88" />
    </g>
    <line x1="18" y1="62" x2="102" y2="62" stroke={ink} strokeWidth="3" strokeDasharray="6 5" />
  </g>
)

const MudBath = () => (
  <g>
    <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round">
      <path d="M 44 60 q 6 -8 0 -16 q -6 -8 0 -16" />
      <path d="M 60 56 q 6 -8 0 -16 q -6 -8 0 -16" />
      <path d="M 76 60 q 6 -8 0 -16 q -6 -8 0 -16" />
    </g>
    <ellipse cx="60" cy="84" rx="46" ry="18" fill="#6B4A2B" />
    <g fill="#8A6640" stroke="#3E2A17" strokeWidth="2">
      <circle cx="44" cy="80" r="5" />
      <circle cx="66" cy="88" r="4" />
      <circle cx="80" cy="78" r="3" />
    </g>
  </g>
)

const PocketLining = () => (
  <g>
    <path d="M 26 30 H 94 V 76 Q 94 104 60 104 Q 26 104 26 76 Z" fill={colors.pocket} />
    <rect x="32" y="30" width="56" height="14" fill="#E9D9F5" />
    <path
      d="M 34 52 V 76 Q 34 96 60 96 Q 86 96 86 76 V 52"
      fill="none"
      stroke="#E9D9F5"
      strokeWidth="2"
      strokeDasharray="5 4"
    />
  </g>
)

const dragons = [
  {
    type: 'Ember',
    color: colors.ember,
    label: 'A red ember dragon',
    care: 'Check the ember level every morning and keep it above three. Do a hoard rotation once a week while the dragon is out flying.',
    words: [
      {
        term: 'Ember level',
        definition:
          'How hot the fire inside the dragon burns, on a scale from one to five. Below three, the dragon gets sleepy and cold.',
        label: 'A gauge with five marks. The needle points to the fourth mark.',
        Drawing: EmberLevel,
      },
      {
        term: 'Hoard rotation',
        definition:
          'Moving the treasure in the dragon\'s hoard around, so that the dragon does not always sleep on the same coins. A dragon that sleeps on the same coins every night gets sore scales, and it may start to guard one corner of the cave so fiercely that nobody can clean it. Turn the hoard from the bottom up, a little at a time, and put the coins from the top at the bottom of the pile.',
        label: 'A pile of gold coins with a curved arrow over it.',
        Drawing: HoardRotation,
      },
    ],
  },
  {
    type: 'Frost',
    color: colors.frost,
    label: 'A blue frost dragon',
    care: 'Keep the cave cold and dry. In winter, icicle trimming is needed every few days.',
    words: [
      {
        term: 'Icicle trimming',
        definition:
          'Cutting the icicles that grow on a frost dragon\'s chin before they get longer than a finger, so they do not snap off when the dragon eats.',
        label: 'Three icicles hanging from a ledge, with a dashed line across them where they are cut shorter.',
        Drawing: IcicleTrimming,
      },
    ],
  },
  {
    type: 'Swamp',
    color: colors.swamp,
    label: 'A green swamp dragon',
    care: 'Prepare a mud bath every evening. Swamp dragons are shy, so speak softly.',
    words: [
      {
        term: 'Mud bath',
        definition: 'A daily soak in warm mud that keeps a swamp dragon\'s scales soft. Without it, the scales dry out and crack.',
        label: 'A puddle of warm mud with bubbles, and steam rising from it.',
        Drawing: MudBath,
      },
    ],
  },
  {
    type: 'Pocket',
    color: colors.pocket,
    label: 'A purple pocket dragon',
    care: 'Carry it in a coat pocket with a soft pocket lining. Feed it one blueberry at a time.',
    words: [
      {
        term: 'Pocket lining',
        definition:
          'The soft cloth inside the pocket where a pocket dragon sleeps. Wash it every week, and choose cloth that does not catch fire easily.',
        label: 'A purple pocket with its light, soft lining showing at the top.',
        Drawing: PocketLining,
      },
    ],
  },
]

// One care card. Each word to know is a toggle chip: pressing it shows its illustration,
// and pressing it again shows the dragon. Hover and focus show the definition in a tooltip.
// describeChild keeps the term as the chip's name and makes the definition its description.
// In the failing version disableInteractive closes the tooltip when the pointer leaves the
// chip, so the pointer cannot be moved onto the long definition (hoverable). The tooltip is
// portaled to the end of body, so the failing version marks the popper with data-failure.
const CareCard = ({ dragon, broken }) => {
  const [selected, setSelected] = useState(null)
  const wordsId = useId()
  const word = dragon.words.find((item) => item.term === selected)

  return (
    <Card
      component="li"
      variant="outlined"
      sx={{ borderColor: 'grey.600', backgroundColor: 'grey.100' }}
    >
      <CardContent
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr auto' },
          gap: 2,
          '&:last-child': { pb: 2 },
        }}
      >
        <Box>
          <Typography variant="subtitle1" component="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
            {dragon.type} dragon
          </Typography>
          <Typography variant="body2" sx={{ mb: 1.5 }}>
            {dragon.care}
          </Typography>
          <Typography id={wordsId} variant="body2" sx={{ fontWeight: 700, mb: 1 }}>
            Words to know
          </Typography>
          <Box
            component="ul"
            aria-labelledby={wordsId}
            sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, m: 0, p: 0, listStyle: 'none' }}
          >
            {dragon.words.map(({ term, definition }) => {
              const pressed = selected === term
              return (
                <li key={term}>
                  <Tooltip
                    title={definition}
                    describeChild
                    placement="top"
                    disableInteractive={broken}
                    slotProps={broken ? { popper: { 'data-failure': '1.4.13' } } : undefined}
                  >
                    <Chip
                      label={term}
                      color="primary"
                      variant={pressed ? 'filled' : 'outlined'}
                      aria-pressed={pressed}
                      onClick={() => setSelected(pressed ? null : term)}
                    />
                  </Tooltip>
                </li>
              )
            })}
          </Box>
        </Box>
        <Picture label={word ? word.label : dragon.label}>
          {word ? <word.Drawing /> : <Dragon color={dragon.color} />}
        </Picture>
      </CardContent>
    </Card>
  )
}

// A search for care instructions by dragon type. The results filter as the user types.
// Focusing the search field opens search tips in a Popper that covers the top of the
// results. In the failing version only leaving the field closes the tips, so the user
// cannot see the results while typing (dismissible). The fixed version closes the tips
// with Escape and keeps focus in the field. The tips open again on the next focus.
// The Popper is not portaled, so it stays inside the example box and in the reading order.
// keepMounted keeps the tips in the DOM, so aria-describedby still finds them when closed.
const DragonCare = ({ broken }) => {
  const [query, setQuery] = useState('')
  const [tipsOpen, setTipsOpen] = useState(false)
  const [anchor, setAnchor] = useState(null)
  const tipsId = useId()

  const handleKeyDown = (event) => {
    if (!broken && event.key === 'Escape') setTipsOpen(false)
  }

  const search = query.trim().toLowerCase()
  const shown = dragons.filter((dragon) => dragon.type.toLowerCase().includes(search))
  const status =
    shown.length === 0
      ? `No dragon types match "${query.trim()}". Showing 0 of ${dragons.length} dragon types.`
      : `Showing ${shown.length} of ${dragons.length} dragon types.`

  return (
    <Box>
      <Typography variant="h6" component="h4" sx={{ fontWeight: 700, mb: 1 }}>
        Dragon care finder
      </Typography>
      <Box ref={setAnchor} sx={{ position: 'relative', width: 'min(100%, 22rem)', mb: 2 }}>
        <TextField
          label="Dragon type"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => setTipsOpen(true)}
          onBlur={() => setTipsOpen(false)}
          onKeyDown={handleKeyDown}
          fullWidth
          slotProps={{ htmlInput: { 'aria-describedby': tipsId } }}
        />
        <Popper
          open={tipsOpen}
          anchorEl={anchor}
          placement="bottom-start"
          disablePortal
          keepMounted
          modifiers={[{ name: 'offset', options: { offset: [0, 4] } }]}
          sx={{ width: '100%', zIndex: 1 }}
        >
          <Paper
            id={tipsId}
            elevation={4}
            sx={{ p: 2, border: 1, borderColor: 'grey.600' }}
          >
            <Typography variant="body2" sx={{ mb: 1 }}>
              Search by dragon type, such as Ember, Frost, Swamp or Pocket.
            </Typography>
            <Typography variant="body2">
              Part of a name is enough: &quot;fro&quot; finds frost dragons. The results update as you type.
            </Typography>
          </Paper>
        </Popper>
      </Box>

      <Typography aria-live="polite" aria-atomic="true" variant="body2" sx={{ mb: 1 }}>
        {status}
      </Typography>
      {shown.length > 0 && (
        <Box
          component="ul"
          sx={{ display: 'grid', gap: 2, maxWidth: '40rem', m: 0, p: 0, listStyle: 'none' }}
        >
          {shown.map((dragon) => (
            <CareCard key={dragon.type} dragon={dragon} broken={broken} />
          ))}
        </Box>
      )}
    </Box>
  )
}

export default DragonCare
