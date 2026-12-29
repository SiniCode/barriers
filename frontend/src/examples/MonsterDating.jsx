import { Box, Card, CardActions, CardContent, Link, SvgIcon, Typography } from '@mui/material'
import { focusHighlight } from '../focusHighlight.js'

const monsters = [
  {
    name: 'Gloria',
    color: '#7BAF6A',
    alt: 'A smiling green creature with two eyes and pointed ears',
    // Extra shapes that tell the monsters apart, drawn behind the body
    extras: 'M5 9 2 3l7 3zM19 9l3-6-7 3z',
    eyes: [
      [9, 12],
      [15, 12],
    ],
    teaser:
      "Hi, I'm Gloria, a 340-year-old swamp creature. I'm looking for someone who doesn't mind a damp sofa.",
    details: [
      'Lives in: the third puddle from the left',
      'Perfect first date: a slow wade at dusk, then pondweed soup',
      'Deal-breaker: towels',
    ],
  },
  {
    name: 'Bartholomew',
    color: '#8EC5E8',
    alt: 'A smiling light blue creature with two eyes and little horns',
    extras: 'M7 6 6 1l5 4zM17 6l1-5-5 4z',
    eyes: [
      [9, 11],
      [15, 11],
    ],
    teaser:
      "I'm Bartholomew, a yeti who knits. People expect roaring, but mostly you'll hear the click of needles.",
    details: [
      'Lives in: a cave with very good curtains',
      'Perfect first date: cocoa, and measuring you for mittens',
      'Deal-breaker: Blurry photos. I have had enough of those.',
    ],
  },
  {
    name: 'Zib',
    color: '#C79BE0',
    alt: 'A smiling purple creature with three eyes and an antenna',
    extras: 'M11 2h2v5h-2z',
    eyes: [
      [8, 12],
      [12, 9],
      [16, 12],
    ],
    teaser: 'Zib here! Three eyes, no bones, endless hugs. I once absorbed a whole picnic by accident.',
    details: [
      'Lives in: A bathtub, but I am flexible. Very flexible.',
      'Perfect first date: A picnic. I promise to behave.',
      'Deal-breaker: drinking straws',
    ],
  },
]

// Cartoon profile pictures, with a text alternative in both versions (1.1.1). SvgIcon hides
// itself by default, so aria-hidden is removed. Its titleAccess prop is not used, because the
// <title> it adds shows a tooltip on mouse hover only.
const Portrait = ({ color, extras, eyes, alt }) => (
  <SvgIcon
    viewBox="0 0 24 24"
    role="img"
    aria-label={alt}
    aria-hidden={undefined}
    sx={{ fontSize: '5rem', display: 'block', mx: 'auto' }}
  >
    <path d={extras} fill={color} />
    <path d="M12 4c6 0 9 5 9 11 0 5-3 7-9 7s-9-2-9-7C3 9 6 4 12 4Z" fill={color} />
    {eyes.map(([x, y]) => (
      <g key={x}>
        <circle cx={x} cy={y} r="2" fill="#fff" />
        <circle cx={x} cy={y} r="1" fill="#222" />
      </g>
    ))}
    <path d="M9 17q3 2.5 6 0" fill="none" stroke="#222" strokeWidth="1" strokeLinecap="round" />
  </SvgIcon>
)

// Readable ids, as they show in the links' URLs. They stay unique, because only one version
// of the example is on the page at a time.
const detailsId = (name) => `monster-${name.toLowerCase()}-details`
const linkId = (name) => `monster-${name.toLowerCase()}-read-more`

// A dating app for monsters: a card with a teaser and a link to the profile details for each.
// The failing version's links all say only "Read more". Nothing around them tells which
// profile they open in a way that code can find: the link is not in the teaser's paragraph,
// the card is a plain div rather than a list item, and the name is part of the teaser text,
// not a heading before the link (which would be enough, H80).
// The fixed version puts the name in the visible link text. It looks different on purpose:
// hidden text would be enough for screen readers, but would not help, for example, screen
// magnifier users. It also marks up the cards as a list, so screen readers can tell where
// each card starts and ends. The failing version must not: a list item would give each link
// its context.
const MonsterDating = ({ vague }) => {

  // The links move focus themselves instead of following their href. A followed #fragment
  // would change the page's URL, and the router would treat it as navigation.
  const moveFocus = (targetId) => (event) => {
    event.preventDefault()
    document.getElementById(targetId).focus()
  }

  return (
    <Box>
      <Typography variant="h6" component="h4" sx={{ fontWeight: 700 }}>
        Monster Mingle
      </Typography>
      <Typography sx={{ mb: 2 }}>
        Fancy someone tall, dark and gruesome, or short, round and gooey? Get to know today&apos;s
        most eligible creatures and let love creep into your life.
      </Typography>

      <Box
        component={vague ? 'div' : 'ul'}
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 13rem), 1fr))',
          gap: 2,
          m: 0,
          p: 0,
          listStyle: 'none',
        }}
      >
        {monsters.map(({ name, color, alt, extras, eyes, teaser }) => (
          <Card
            key={name}
            component={vague ? 'div' : 'li'}
            variant="outlined"
            sx={{
              display: 'flex',
              flexDirection: 'column',
              borderColor: 'grey.600',
              backgroundColor: 'grey.100',
            }}
          >
            <CardContent sx={{ flex: 1, pb: 1 }}>
              <Portrait color={color} extras={extras} eyes={eyes} alt={alt} />
              <Typography variant="body2" sx={{ mt: 1 }}>
                {teaser}
              </Typography>
            </CardContent>
            <CardActions sx={{ px: 2, pb: 2 }}>
              <Link
                id={linkId(name)}
                href={`#${detailsId(name)}`}
                onClick={moveFocus(detailsId(name))}
                variant="body2"
              >
                {vague ? 'Read more' : `Read more about ${name}`}
              </Link>
            </CardActions>
          </Card>
        ))}
      </Box>

      <Typography variant="subtitle1" component="h5" sx={{ fontWeight: 700, mt: 3 }}>
        Profile details
      </Typography>
      {monsters.map(({ name, details }) => (
        <Box key={name} sx={{ mt: 1.5 }}>
          {/* Focus target of the card's link. A heading is not an interactive component, so
              it needs no focus indicator, but the fading highlight shows where focus went. */}
          <Typography
            id={detailsId(name)}
            tabIndex={-1}
            variant="subtitle2"
            component="h6"
            sx={{ fontWeight: 700, px: 1, mx: -1, borderRadius: 1, ...focusHighlight }}
          >
            {name}
          </Typography>
          {details.map((detail) => (
            <Typography key={detail} variant="body2">
              {detail}
            </Typography>
          ))}
          <Link
            href={`#${linkId(name)}`}
            onClick={moveFocus(linkId(name))}
            variant="body2"
          >
            Back to {name}
          </Link>
        </Box>
      ))}
    </Box>
  )
}

export default MonsterDating
