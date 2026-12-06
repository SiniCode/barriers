import { useEffect, useRef } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router'
import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material'
import principles from '../failures/index.js'

const navItems = [
  { path: '/', label: 'Home' },
  ...principles.map(({ path, name }) => ({ path: `/${path}`, label: name })),
]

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
// keyboard and screen reader users notice the page changed.
const useFocusOnNavigation = () => {
  const { pathname } = useLocation()
  const previousPath = useRef(pathname)

  useEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    document.getElementById('page-title')?.focus()
  }, [pathname])
}

const Layout = () => {
  useFocusOnNavigation()

  return (
    <>
      <SkipLink />
      <AppBar position="static">
        <Toolbar sx={{ flexWrap: 'wrap', gap: 1, py: 1 }}>
          <Typography component="p" variant="h6" sx={{ mr: 2 }}>
            Barriers
          </Typography>
          <Box component="nav" aria-label="Main">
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
                      '&:hover': { bgcolor: 'primary.light' },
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
    </>
  )
}

export default Layout
