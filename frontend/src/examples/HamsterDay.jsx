import { useState } from 'react'
import { Box, IconButton, Typography } from '@mui/material'
import RestaurantIcon from '@mui/icons-material/Restaurant'
import DirectionsRunIcon from '@mui/icons-material/DirectionsRun'
import BedtimeIcon from '@mui/icons-material/Bedtime'

const actions = [
  {
    id: 'feed',
    label: 'Feed Pip',
    Icon: RestaurantIcon,
    bg: '#B8D9B8',
    hover: '#B9EBB9',
    icon: '#1F6B35',
    message: (count) => `Pip stuffs a sunflower seed into a cheek pouch. Seeds stored: ${count}.`,
  },
  {
    id: 'run',
    label: 'Let Pip run in the wheel',
    Icon: DirectionsRunIcon,
    bg: '#D9B8C5',
    hover: '#F7A6CA',
    icon: '#9C2457',
    message: (count) => `Pip runs in the wheel. Laps so far: ${count}.`,
  },
  {
    id: 'sleep',
    label: 'Put Pip to bed',
    Icon: BedtimeIcon,
    bg: '#B8CAD9',
    hover: '#A0D6FA',
    icon: '#1F5A8F',
    message: (count) => `Pip curls up for a nap. Zzz. Naps today: ${count}.`,
  },
]

const fur = '#E3A35B'
const outline = '#6B4423'

// A static drawing of Pip doing the latest activity. It is decorative: the paragraph under
// it says the same in words. Nothing moves, so there is no animation to reduce.
const Hamster = ({ activity }) => {
  const asleep = activity === 'sleep'
  const eating = activity === 'feed'
  return (
    <Box
      component="svg"
      viewBox="0 0 200 170"
      aria-hidden="true"
      sx={{ display: 'block', width: 'min(100%, 14rem)', height: 'auto', mx: 'auto' }}
    >
      {activity === 'run' && (
        <g stroke="#8A7350" strokeWidth="4" fill="none">
          <circle cx="100" cy="92" r="70" />
          <line x1="100" y1="22" x2="100" y2="162" />
          <line x1="30" y1="92" x2="170" y2="92" />
          <line x1="50" y1="42" x2="150" y2="142" />
          <line x1="150" y1="42" x2="50" y2="142" />
          {/* Motion lines behind Pip */}
          <g stroke={outline} strokeWidth="3" strokeLinecap="round">
            <line x1="22" y1="98" x2="40" y2="98" />
            <line x1="16" y1="112" x2="38" y2="112" />
            <line x1="22" y1="126" x2="40" y2="126" />
          </g>
        </g>
      )}

      {/* Ears */}
      <circle cx="68" cy="72" r="13" fill={fur} stroke={outline} strokeWidth="3" />
      <circle cx="132" cy="72" r="13" fill={fur} stroke={outline} strokeWidth="3" />
      <circle cx="68" cy="72" r="6" fill="#F4A6B8" />
      <circle cx="132" cy="72" r="6" fill="#F4A6B8" />

      {/* Body and belly */}
      <ellipse cx="100" cy="108" rx="50" ry="42" fill={fur} stroke={outline} strokeWidth="3" />
      <ellipse cx="100" cy="124" rx="29" ry="22" fill="#FBE7C6" />

      {/* Full cheek pouches */}
      {eating && (
        <>
          <ellipse cx="70" cy="110" rx="15" ry="12" fill="#EDB774" stroke={outline} strokeWidth="2" />
          <ellipse cx="130" cy="110" rx="15" ry="12" fill="#EDB774" stroke={outline} strokeWidth="2" />
        </>
      )}

      {/* Eyes: open dots, or closed arcs when asleep */}
      {asleep ? (
        <g stroke="#222222" strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M80 97 q6 5 12 0" />
          <path d="M108 97 q6 5 12 0" />
        </g>
      ) : (
        <>
          <circle cx="86" cy="96" r="5" fill="#222222" />
          <circle cx="114" cy="96" r="5" fill="#222222" />
          <circle cx="88" cy="94" r="1.5" fill="#FFFFFF" />
          <circle cx="116" cy="94" r="1.5" fill="#FFFFFF" />
        </>
      )}

      {/* Nose, mouth and whiskers */}
      <ellipse cx="100" cy="106" rx="5" ry="3.5" fill="#E58FA5" />
      <path d="M94 112 q6 5 12 0" stroke={outline} strokeWidth="2" fill="none" strokeLinecap="round" />
      <g stroke={outline} strokeWidth="1.5" strokeLinecap="round">
        <line x1="88" y1="106" x2="62" y2="100" />
        <line x1="88" y1="109" x2="62" y2="112" />
        <line x1="112" y1="106" x2="138" y2="100" />
        <line x1="112" y1="109" x2="138" y2="112" />
      </g>

      {/* Front paws, holding a sunflower seed when eating */}
      {eating && (
        <ellipse cx="100" cy="128" rx="5" ry="9" fill="#4A4A4A" stroke="#222222" strokeWidth="1.5" />
      )}
      <ellipse cx="90" cy="130" rx="7" ry="5" fill="#F4C9A0" stroke={outline} strokeWidth="2" />
      <ellipse cx="110" cy="130" rx="7" ry="5" fill="#F4C9A0" stroke={outline} strokeWidth="2" />

      {asleep && (
        <g fill="#3F196B" fontFamily="sans-serif" fontWeight="700">
          <text x="140" y="62" fontSize="18">z</text>
          <text x="154" y="44" fontSize="24">z</text>
          <text x="170" y="22" fontSize="30">Z</text>
        </g>
      )}
    </Box>
  )
}

// Three icon-only buttons look after Pip the hamster. Both versions have the same pastel
// buttons and the same aria-labels, so screen readers get the same names and only
// 1.4.11 Non-text Contrast fails: in the failing version the white icons almost disappear
// into the pastel backgrounds. In forced colors both versions look the same, because the
// icons take the system button text color.
const HamsterDay = ({ lowContrast }) => {
  const [activity, setActivity] = useState(null)
  const [counts, setCounts] = useState({ feed: 0, run: 0, sleep: 0 })
  const current = actions.find((action) => action.id === activity)

  const handle = (id) => {
    setActivity(id)
    setCounts((previous) => ({ ...previous, [id]: previous[id] + 1 }))
  }

  return (
    <Box sx={{ maxWidth: '24rem', mx: 'auto' }}>
      <Typography variant="h6" component="h4" sx={{ fontWeight: 700, mb: 0.5, textAlign: 'center' }}>
        A day with Pip the hamster
      </Typography>
      <Hamster activity={activity} />
      {/* The buttons come before the message, so a message that wraps to more lines
          never moves them. */}
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 2 }}>
        {actions.map(({ id, label, Icon, bg, hover, icon }) => (
          <IconButton
            key={id}
            aria-label={label}
            onClick={() => handle(id)}
            sx={{
              width: '3.5rem',
              height: '3.5rem',
              bgcolor: bg,
              color: lowContrast ? '#FFFFFF' : icon,
              // MUI's own hover is a gray tint, and on touch screens it resets the
              // background to transparent. Both are replaced with this button's colors.
              '&:hover': {
                bgcolor: hover,
                '@media (hover: none)': { bgcolor: bg },
              },
              // Forced colors drop the background, which would leave a bare icon
              '@media (forced-colors: active)': { border: '1px solid ButtonText' },
            }}
          >
            <Icon sx={{ fontSize: '2rem' }} />
          </IconButton>
        ))}
      </Box>
      <Typography aria-live="polite" aria-atomic="true" sx={{ mt: 2, textAlign: 'center' }}>
        {current ? current.message(counts[current.id]) : 'Pip is awake and wonders what happens next.'}
      </Typography>
    </Box>
  )
}

export default HamsterDay
