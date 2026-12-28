import { useId, useState } from 'react'
import { Box, Tab, Tabs, Typography } from '@mui/material'
import LanguageIcon from '@mui/icons-material/Language'
import ExampleFrame from '../components/ExampleFrame.jsx'
import ExternalLink from '../components/ExternalLink.jsx'

// 2.4.2 applies to a whole page, so each tab of the mock browser is a separate small
// document with its own <title>. The same documents can be opened in a real new tab.
const pages = [
  {
    // The default title of a new Vite project, which was never changed
    brokenTitle: 'Vite + React',
    title: 'Invisibility potion recipe | Cauldron Weekly',
    heading: 'Invisibility potion',
    text: 'Stir three drops of morning fog into a cup of moonwater, anticlockwise. If you can still see the spoon, keep stirring.',
  },
  {
    // The default name of a new document in an editor
    brokenTitle: 'Untitled document',
    title: 'Teapot singing lessons | The Humming Kettle',
    heading: 'Teapot singing lessons',
    text: 'Does your teapot only whistle one note? In six gentle lessons it will learn a lullaby for your afternoon tea. Sugar bowls may listen for free.',
  },
  // The last two pages belong to the same site, and only the site name is in their titles
  {
    brokenTitle: 'The Bristle Workshop',
    title: 'Broom repair | The Bristle Workshop',
    heading: 'Broom repair',
    text: 'Does your broom pull to the left or stall over lakes? We replace bristles and straighten handles while you wait.',
  },
  {
    brokenTitle: 'The Bristle Workshop',
    title: 'Opening hours | The Bristle Workshop',
    heading: 'Opening hours',
    text: 'The workshop is open from dusk to dawn, Monday to Saturday. Closed on the first Monday of the month, when we count our twigs.',
  },
]

const pageDocument = (title, { heading, text }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<style>
  body { font-family: Roboto, Arial, sans-serif; line-height: 1.5; margin: 1rem; color: #212121; background: #ffffff; overflow-wrap: break-word; }
  h1 { font-size: 1.25rem; margin: 0 0 0.5rem; }
  p { margin: 0; max-width: 40rem; }
</style>
</head>
<body>
<h1>${heading}</h1>
<p>${text}</p>
</body>
</html>`

// The tab label is read from the document's <title> element, as a browser does.
// The blob URLs are created once and live as long as this page.
const createTab = (html) => ({
  html,
  title: new DOMParser().parseFromString(html, 'text/html').title,
  url: URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' })),
})

const brokenTabs = pages.map((page) => createTab(pageDocument(page.brokenTitle, page)))
const fixedTabs = pages.map((page) => createTab(pageDocument(page.title, page)))

// Styled like browser tabs. The tabs wrap to more rows instead of scrolling or cutting off
// titles, so the sliding indicator is replaced by a line on top of the selected tab: the
// white background alone would be too faint against the grey strip (1.4.11).
// The transparent borders show in forced colors, where the backgrounds are dropped.
const tabSx = {
  flex: '1 1 11rem',
  maxWidth: '18rem',
  minHeight: 48,
  justifyContent: 'flex-start',
  textAlign: 'left',
  textTransform: 'none',
  borderStyle: 'solid',
  borderWidth: '3px 1px 0',
  borderColor: 'transparent',
  borderRadius: '10px 10px 0 0',
  '&.Mui-selected': { bgcolor: '#ffffff', borderTopColor: 'primary.main' },
  // Inside the tab, because the strip clips an outline around it
  '&.Mui-focusVisible': { outlineOffset: '-3px' },
  '@media (hover: hover)': {
    '&:hover:not(.Mui-selected)': { bgcolor: 'primary.lavenderHover', color: 'primary.main' },
  },
  '@media (forced-colors: active)': {
    '&.Mui-selected': { borderWidth: '6px 1px 0', borderTopColor: 'Highlight' },
  },
}

const WizardTabs = ({ broken }) => {
  const [selected, setSelected] = useState(0)
  const id = useId()
  const tabs = broken ? brokenTabs : fixedTabs
  const tab = tabs[selected]

  return (
    <Box>
      <Typography sx={{ mb: 1 }}>
        A wizard has four pages open in their browser. This is a mock-up of the browser&apos;s
        tabs, showing the title of each page.
      </Typography>

      {/* The browser window */}
      <Box sx={{ border: 1, borderColor: 'text.secondary', borderRadius: 2, overflow: 'hidden' }}>
        <Tabs
          value={selected}
          onChange={(_event, value) => setSelected(value)}
          aria-label="Open pages"
          sx={{ bgcolor: 'grey.200' }}
          slotProps={{
            list: { sx: { flexWrap: 'wrap', gap: '2px', pt: 1, px: 1 } },
            indicator: { sx: { display: 'none' } },
          }}
        >
          {tabs.map((item, index) => (
            <Tab
              key={item.url}
              id={`${id}-tab-${index}`}
              aria-controls={`${id}-panel-${index}`}
              label={item.title}
              icon={<LanguageIcon aria-hidden="true" fontSize="small" />}
              iconPosition="start"
              sx={tabSx}
            />
          ))}
        </Tabs>

        {/* One panel for each tab. Only the selected one has a frame, so each page gets a
            new frame: changing srcDoc would add to the browser history. */}
        {tabs.map((item, index) => (
          <Box
            key={item.url}
            role="tabpanel"
            id={`${id}-panel-${index}`}
            aria-labelledby={`${id}-tab-${index}`}
            hidden={index !== selected}
          >
            {index === selected && (
              <ExampleFrame
                title="Content of the selected page"
                srcDoc={item.html}
                sx={{ width: '100%', border: 0, borderRadius: 0 }}
              />
            )}
          </Box>
        ))}
      </Box>

      <Typography sx={{ mt: 1 }}>
        <ExternalLink href={tab.url} announceNewTab={false}>
          Open the {pages[selected].heading} example in a new tab
        </ExternalLink>
      </Typography>
    </Box>
  )
}

export default WizardTabs
