import { useEffect, useRef } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import {
  AppBar,
  Box,
  Button,
  Container,
  Link as MuiLink,
  SvgIcon,
  Toolbar,
  Typography,
} from '@mui/material'
import principles from '../failures/index.js'
import ExternalLink from './ExternalLink.jsx'

// Width of <main> (Container maxWidth="md"), and the viewport width from which the site
// name fits in the gutter to the left of it (81.25em = 1300px at the default font size)
const contentWidth = 900
const wideLayout = '@media (min-width: 81.25em)'

const navItems = [
  { path: '/', label: 'Home' },
  ...principles.map(({ path, name }) => ({ path: `/${path}`, label: name })),
]

// The favicon's shape, drawn in currentColor: white on the app bar, the system link color
// in forced colors mode. Decorative: SvgIcon sets aria-hidden, and the link has its own name.
const Logo = () => (
  <SvgIcon viewBox="0 0 1920 1920" sx={{ fontSize: '1.5rem' }}>
    <path
      fillRule="evenodd"
      d="M213.333 960c0-167.36 56-321.707 149.44-446.4L1406.4 1557.227c-124.693 93.44-279.04 149.44-446.4 149.44-411.627 0-746.667-335.04-746.667-746.667m1493.334 0c0 167.36-56 321.707-149.44 446.4L513.6 362.773c124.693-93.44 279.04-149.44 446.4-149.44 411.627 0 746.667 335.04 746.667 746.667M960 0C429.76 0 0 429.76 0 960s429.76 960 960 960 960-429.76 960-960S1490.24 0 960 0"
    />
  </SvgIcon>
)

const SkipLink = () => (
  <Box
    component="a"
    href="#main-content"
    sx={{
      position: 'absolute',
      left: 8,
      top: 8,
      zIndex: (theme) => theme.zIndex.appBar + 1,
      p: 1.5,
      bgcolor: 'background.paper',
      color: 'primary.main',
      fontWeight: 500,
      transform: 'translateY(-200%)',
      '&:focus': {
        transform: 'none',
        outline: '3px solid',
        outlineOffset: '2px',
      },
    }}
  >
    Skip to main content
  </Box>
)

// After client-side navigation, move focus to the new page's <h1> so that
// keyboard and screen reader users notice the page changed. A link to a section
// (e.g. /#screen-readers) moves focus to that section's heading instead, which needs
// tabIndex -1. Focusing also scrolls the target into view.
const useFocusOnNavigation = () => {
  const { pathname, hash } = useLocation()
  const previousLocation = useRef(pathname + hash)

  useEffect(() => {
    if (previousLocation.current === pathname + hash) return
    previousLocation.current = pathname + hash
    const section = hash && document.getElementById(decodeURIComponent(hash.slice(1)))
    const target = section || document.getElementById('page-title')
    target?.focus()
  }, [pathname, hash])
}

const Layout = () => {
  useFocusOnNavigation()

  return (
    <>
      <SkipLink />
      <AppBar position="static">
        <Toolbar
          sx={{
            flexWrap: 'wrap',
            gap: 1,
            py: 1,
            [wideLayout]: {
              display: 'grid',
              gridTemplateColumns: `1fr minmax(0, ${contentWidth}px) 1fr`,
              gap: 0,
            },
          }}
        >
          {/* Site name links home, as many users expect. "Home" stays in the navigation for
              users who don't know the convention. The accessible name starts with the visible
              text (2.5.3 Label in Name) and says where the link goes. */}
          <Typography
            component={Link}
            to="/"
            aria-label="Barriers, home"
            variant="h5"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
              justifySelf: 'start',
              mr: 2,
              px: 1,
              py: 0.5,
              borderRadius: 1,
              color: 'inherit',
              textDecoration: 'none',
              '@media (hover: hover)': { '&:hover': { bgcolor: 'primary.light' } },
              // Doubled class beats the theme's global purple link ring, invisible on the app bar
              '&&:focus-visible': { outlineColor: 'currentColor' },
            }}
          >
            <Logo />
            Barriers
          </Typography>
          <Box
            component="nav"
            aria-label="Main"
            sx={{ [wideLayout]: { pl: 2 } }}
          >
            <Box
              component="ul"
              sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, m: 0, p: 0, listStyle: 'none' }}
            >
              {navItems.map(({ path, label }) => (
                <li key={path}>
                  <Button
                    component={NavLink}
                    to={path}
                    end
                    color="inherit"
                    sx={{
                      textTransform: 'none',
                      fontSize: '1rem',
                      '&.active': { textDecoration: 'underline', textUnderlineOffset: '0.3em' },
                      '@media (hover: hover)': { '&:hover': { bgcolor: 'primary.light' } },
                      '&.Mui-focusVisible': { outlineColor: 'currentColor' },
                    }}
                  >
                    {label}
                  </Button>
                </li>
              ))}
            </Box>
          </Box>
        </Toolbar>
      </AppBar>
      <Container
        component="main"
        id="main-content"
        tabIndex={-1}
        maxWidth="md"
        sx={{ py: 4, '&:focus': { outline: 'none' } }}
      >
        <Outlet />
      </Container>
      <Box component="footer" sx={{ borderTop: 1, borderColor: 'divider' }}>
        <Container
          maxWidth="md"
          sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', columnGap: 3, py: 3 }}
        >
          {/* licenses.txt is written by the production build (build.license in
              vite.config.js), so the dev server has no such file. A plain link, not a router
              Link, because it is a file, not a route. BASE_URL keeps it working in a subfolder. */}
          {import.meta.env.PROD && (
            <Typography>
              <MuiLink href={`${import.meta.env.BASE_URL}licenses.txt`}>
                Third-party licenses
              </MuiLink>
            </Typography>
          )}
          <Typography>
            <ExternalLink href="https://github.com/SiniCode/barriers">
              Source code on GitHub
            </ExternalLink>
          </Typography>
        </Container>
      </Box>
    </>
  )
}

export default Layout
