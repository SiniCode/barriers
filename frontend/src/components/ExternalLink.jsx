import { Box, Link } from '@mui/material'
import { visuallyHidden } from '@mui/utils'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'

// A link that opens in a new tab: a visible icon, and hidden text for screen readers.
// Set announceNewTab to false when the link text itself says that it opens in a new tab.
// The word joiner (U+2060) keeps the icon on the same line as the last word of the text.
const ExternalLink = ({ href, announceNewTab = true, children }) => (
  <Link href={href} target="_blank" rel="noopener noreferrer">
    {children}
    <Box component="span" sx={{ whiteSpace: 'nowrap' }}>
      {'⁠'}
      <OpenInNewIcon
        aria-hidden="true"
        sx={{ fontSize: '1.2em', ml: 0.5, verticalAlign: 'text-bottom' }}
      />
    </Box>
    {announceNewTab && (
      <Box component="span" sx={visuallyHidden}>
        , opens in a new tab
      </Box>
    )}
  </Link>
)

export default ExternalLink
