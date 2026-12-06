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
