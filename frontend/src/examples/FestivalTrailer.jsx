import { Box, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material'

// The first second of the trailer is a fast montage of night shots, cut to the beat.
// Relative luminance of each shot: mostly dark, and one brightly lit stage.
const shots = [0.05, 0.12, 0.08, 0.3, 0.1, 0.12]
// Times (in seconds) of the cuts between the shots
const cuts = [0.1, 0.3, 0.5, 0.7, 0.9]
// Relative luminance of a white flash frame
const white = 0.95

// Brightness over time as [seconds, relative luminance] points. In the failing version each
// cut is a white flash transition: the whole picture turns almost white for 0.04 seconds,
// about one video frame, before the next shot. In the fixed version the cuts are plain.
const pointsOf = (flashTransitions) => [
  [0, shots[0]],
  ...cuts.flatMap((t, i) =>
    flashTransitions
      ? [
          [t, shots[i]],
          [t + 0.01, white],
          [t + 0.05, white],
          [t + 0.06, shots[i + 1]],
        ]
      : [
          [t, shots[i]],
          [t + 0.01, shots[i + 1]],
        ],
  ),
  [1, shots.at(-1)],
]

// A flash is a pair of opposing changes in relative luminance of 10% or more, where the
// darker state is below 0.80. Smaller changes, such as most cuts between the dark shots,
// do not count. In this data the counted changes always alternate, a rise followed by a
// fall, so consecutive changes form one flash, and its middle state is a peak.
const flashesOf = (points) => {
  const changes = points
    .slice(1)
    .map((point, i) => ({ time: points[i][0], from: points[i][1], to: point[1] }))
    .filter(({ from, to }) => Math.abs(to - from) >= 0.1 && Math.min(from, to) < 0.8)
  return Array.from({ length: Math.floor(changes.length / 2) }, (_, i) => ({
    time: changes[2 * i].time,
    before: changes[2 * i].from,
    peak: changes[2 * i].to,
    after: changes[2 * i + 1].to,
  }))
}

const percent = (value) => `${Math.round(value * 100)}%`

const flashCount = (count) => `${count} ${count === 1 ? 'flash' : 'flashes'}`

// A static analysis of the first second of a festival trailer, shown instead of a real
// flashing video: this website never shows flashing content. The graph, the table and the
// verdict come from the same data, so they always agree.
//
// Accessibility of the graph: the graph and its axis labels are one image whose name gives
// the number of flashes and points to the table, which holds all the details. The axis labels
// are aria-hidden: browsers do not reliably hide the content of an img role, and screen
// readers would read the labels as loose lines after the image. The SVG has no
// text, because text in a scaled SVG shrinks with it and does not grow with text-only zoom:
// the axis labels are HTML. The line and the axes take the text colors, so they follow
// forced colors. Nothing moves and nothing depends on hover.
const FestivalTrailer = ({ flashTransitions }) => {
  const points = pointsOf(flashTransitions)
  const flashes = flashesOf(points)
  const fails = flashes.length > 3

  return (
    <Box sx={{ maxWidth: '32rem' }}>
      <Typography variant="h6" component="h4" sx={{ fontWeight: 700, mb: 2 }}>
        Festival trailer: brightness in the first second
      </Typography>

      <Box sx={{ ml: { xs: 0, sm: 2 } }}>
        <Box
          role="img"
          aria-label={`Line graph of the brightness over one second, with ${flashCount(flashes.length)}. The flashes are listed in the table below.`}
          sx={{
            display: 'grid',
            gridTemplateColumns: 'auto 1fr',
            gridTemplateRows: 'auto 10rem auto',
            columnGap: 1,
          }}
        >
          <Typography variant="body2" aria-hidden="true" sx={{ gridColumn: '1 / -1', mb: 0.5 }}>
            Brightness
          </Typography>
          <Box
            aria-hidden="true"
            sx={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              textAlign: 'right',
            }}
          >
            <Typography variant="body2">100%</Typography>
            <Typography variant="body2">0%</Typography>
          </Box>
          <Box
            sx={{ borderLeft: 1, borderBottom: 1, borderColor: 'text.secondary', color: 'text.primary' }}
          >
            <Box
              component="svg"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              sx={{ display: 'block', width: '100%', height: '100%', overflow: 'visible' }}
            >
              <polyline
                points={points.map(([t, l]) => `${t * 100},${100 - l * 100}`).join(' ')}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </Box>
          </Box>
          <Box
            aria-hidden="true"
            sx={{ gridColumn: 2, display: 'flex', justifyContent: 'space-between', gap: 1, mt: 0.5 }}
          >
            <Typography variant="body2">0 s</Typography>
            <Typography variant="body2">0.5 s</Typography>
            <Typography variant="body2">1 s</Typography>
          </Box>
        </Box>

        {/* Short headers and 8px cell padding (MUI's small size has 16px) keep the table
            inside the example box at 320px width. The caption says what the values are. */}
        <Table
          size="small"
          sx={{
            mt: 4,
            '& caption': { captionSide: 'top', px: 0, pt: 0, color: 'text.primary' },
            '& .MuiTableCell-root': { px: 1 },
          }}
        >
          <caption>Flashes in the first second: brightness before, at the peak and after</caption>
          <TableHead>
            <TableRow>
              <TableCell>Time</TableCell>
              <TableCell>Before</TableCell>
              <TableCell>Peak</TableCell>
              <TableCell>After</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {flashes.map((flash) => (
              <TableRow key={flash.time}>
                <TableCell component="th" scope="row">
                  {flash.time.toFixed(1)} s
                </TableCell>
                <TableCell>{percent(flash.before)}</TableCell>
                <TableCell>{percent(flash.peak)}</TableCell>
                <TableCell>{percent(flash.after)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <Typography sx={{ mt: 4 }}>
          {fails
            ? `Verdict: ${flashCount(flashes.length)} in one second. That is more than 3, and the white frames fill the whole picture, so the clip fails.`
            : `Verdict: ${flashCount(flashes.length)} in one second. That is not more than 3, so the clip passes.`}
        </Typography>
      </Box>
    </Box>
  )
}

export default FestivalTrailer
