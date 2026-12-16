import { Link as RouterLink } from 'react-router'
import { Link, List, ListItem, Typography } from '@mui/material'
import Page from '../components/Page.jsx'
import principles from '../failures/index.js'

const Home = () => (
  <Page title="Home" heading="Barriers: WCAG 2.2 failures on purpose">
    <Typography sx={{ mb: 2 }}>
      This site shows common accessibility failures against the Web Content Accessibility
      Guidelines (WCAG) 2.2, levels A and AA. Each example is built with the MUI component
      library and is broken on purpose, so you can experience the barrier yourself and compare
      it with a fixed version.
    </Typography>

    <Typography variant="h5" component="h2" gutterBottom sx={{ mt: 4 }}>
      How to use this site
    </Typography>
    <Typography sx={{ mb: 2 }}>
      Each principle page lists failures by success criterion. Every example has a short
      description, instructions for testing it and a switch between the failing version and the
      fixed version. Failing examples have an orange-red border and fixed examples a teal border,
      and each example is also labelled with a heading.
    </Typography>
    <Typography sx={{ mb: 2 }}>
      Everything outside the examples aims to meet WCAG 2.2 levels A and AA. Strictly speaking,
      a page that contains a failure does not conform to WCAG, but the goal is that each failure
      stays inside its own example and does not prevent you from using the rest of the page.
    </Typography>

    {/* Other pages link here (/#screen-readers). Layout moves focus to the heading, so it is
        focusable with tabIndex -1, like the page's <h1>. */}
    <Typography
      id="screen-readers"
      tabIndex={-1}
      variant="h5"
      component="h2"
      gutterBottom
      sx={{ mt: 4, '&:focus': { outline: 'none' } }}
    >
      Testing with a screen reader
    </Typography>
    <Typography sx={{ mb: 2 }}>
      Screen readers on Windows and Linux, such as NVDA and JAWS on Windows and Orca on Linux,
      have two modes on web pages. In browse mode the arrow keys move through the text of the
      page. In focus mode the keys go to the focused control, so that, for example, the arrow
      keys move between radio buttons. JAWS calls these modes the virtual cursor and forms mode.
    </Typography>
    <Typography sx={{ mb: 2 }}>
      The screen reader usually switches to focus mode by itself when you move to a control with
      the Tab key, but not always. If the arrow keys read single letters or lines instead of
      operating the control, switch to focus mode yourself.
    </Typography>
    <Typography sx={{ mb: 1 }}>
      Screen reader commands use a modifier key of their own: the NVDA key, the Orca key or the
      JAWS key. It is usually Insert. In laptop keyboard layouts it is Caps Lock.
    </Typography>
    <List sx={{ listStyleType: 'disc', pl: 3, mb: 2 }}>
      <ListItem sx={{ display: 'list-item', p: 0, mb: 1 }}>
        <strong>NVDA:</strong> NVDA+Space switches between browse mode and focus mode.
      </ListItem>
      <ListItem sx={{ display: 'list-item', p: 0, mb: 1 }}>
        <strong>Orca:</strong> Orca+A switches between browse mode and focus mode. Orca may switch
        back when focus moves. To stay in focus mode, press Orca+A twice quickly. To return to
        browse mode, press Orca+A once.
      </ListItem>
      <ListItem sx={{ display: 'list-item', p: 0, mb: 1 }}>
        <strong>JAWS:</strong> press Enter on the control to turn forms mode on, and Escape or
        Numpad Plus to turn it off.
      </ListItem>
      <ListItem sx={{ display: 'list-item', p: 0, mb: 1 }}>
        <strong>VoiceOver on macOS</strong> does not have these modes. If the arrow keys do not
        operate a control, turn Quick Nav off by pressing the Left and Right arrow keys together.
      </ListItem>
    </List>

    <Typography variant="h5" component="h2" gutterBottom sx={{ mt: 4 }}>
      The four principles
    </Typography>
    <List>
      {principles.map(({ path, name, summary }) => (
        <ListItem key={path} disableGutters sx={{ display: 'block' }}>
          <Link component={RouterLink} to={`/${path}`} sx={{ fontWeight: 500 }}>
            {name}
          </Link>
          : {summary}
        </ListItem>
      ))}
    </List>
  </Page>
)

export default Home
