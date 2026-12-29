import { useEffect, useId, useRef, useState } from 'react'
import {
  Box,
  Button,
  Card,
  CardContent,
  Link,
  Typography,
  createSvgIcon,
} from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import BathtubIcon from '@mui/icons-material/Bathtub'
import ExtensionIcon from '@mui/icons-material/Extension'
import HomeIcon from '@mui/icons-material/Home'
import KitchenIcon from '@mui/icons-material/Kitchen'
import ParkIcon from '@mui/icons-material/Park'
import PetsIcon from '@mui/icons-material/Pets'
import StorefrontIcon from '@mui/icons-material/Storefront'
import TimerIcon from '@mui/icons-material/Timer'
import ToysIcon from '@mui/icons-material/Toys'
import { productIcons } from './productIcons.js'
import SearchField from '../components/SearchField.jsx'

const drawnIcon = (name) =>
  createSvgIcon(<path fillRule="evenodd" d={productIcons[name]} />, name)

// There is only one ball in the store, and no other product name or description may contain
// the word, so that searching for it gives one result.
const categories = [
  {
    name: 'Bathroom',
    Icon: BathtubIcon,
    tint: '#D9EEF7',
    products: [
      { name: 'Bath mat', price: 14, Icon: drawnIcon('bathMat'), description: 'Soft and thirsty, for wet feet on cold floors.' },
      { name: 'Rubber duck', price: 4, Icon: drawnIcon('rubberDuck'), description: 'Keeps you company in the tub. Floats upright, mostly.' },
      { name: 'Soap dish', price: 7, Icon: drawnIcon('soapDish'), description: 'Stops the soap from sliding into the sink.' },
      { name: 'Striped towel', price: 18, Icon: drawnIcon('towel'), description: 'Large enough to wrap up in after a long soak.' },
    ],
  },
  {
    name: 'Kitchen',
    Icon: KitchenIcon,
    tint: '#FBE4D5',
    products: [
      { name: 'Colander', price: 9, Icon: drawnIcon('colander'), description: 'Keeps the spaghetti and lets the water go.' },
      { name: 'Egg timer', price: 5, Icon: TimerIcon, description: 'Rings when your breakfast is ready.' },
      { name: 'Oven gloves', price: 11, Icon: drawnIcon('ovenGlove'), description: 'Thick quilted cotton for hot trays.' },
      { name: 'Teapot', price: 22, Icon: drawnIcon('teapot'), description: 'Holds six cups and pours without dripping.' },
    ],
  },
  {
    name: 'Outdoors',
    Icon: ParkIcon,
    tint: '#DDF0D8',
    products: [
      { name: 'Hammock', price: 35, Icon: drawnIcon('hammock'), description: 'Hangs between two trees for an afternoon nap.' },
      { name: 'Kite', price: 16, Icon: drawnIcon('kite'), description: 'A red diamond with a long tail, for windy days.' },
      { name: 'Skipping rope', price: 6, Icon: drawnIcon('skippingRope'), description: 'Wooden handles and a length you can adjust.' },
      { name: 'Tent', price: 79, Icon: drawnIcon('tent'), description: 'Sleeps two campers, or one camper and a lot of snacks.' },
    ],
  },
  {
    name: 'Toys',
    Icon: ToysIcon,
    tint: '#FBDDE8',
    products: [
      { name: 'Building blocks', price: 24, Icon: drawnIcon('blocks'), description: 'Sixty wooden pieces for towers that fall down.' },
      { name: 'Jigsaw puzzle', price: 13, Icon: ExtensionIcon, description: 'A thousand pieces, most of them blue sky.' },
      { name: 'Teddy bear', price: 19, Icon: drawnIcon('teddyBear'), description: 'A patient listener with a ribbon around its neck.' },
      { name: 'Yo-yo', price: 3, Icon: drawnIcon('yoyo'), description: 'Goes down, and with practice comes back up.' },
    ],
  },
  {
    name: 'Pets',
    Icon: PetsIcon,
    tint: '#FFF1B8',
    products: [
      { name: 'Cat basket', price: 28, Icon: drawnIcon('catBasket'), description: 'A cushioned bed that your cat may ignore for the box.' },
      { name: 'Dog lead', price: 12, Icon: drawnIcon('dogLead'), description: 'Strong woven nylon for long walks.' },
      { name: 'Ball', price: 5, Icon: drawnIcon('ball'), description: 'Bouncy solid rubber, for dogs who love to fetch.' },
      { name: 'Scratching post', price: 32, Icon: drawnIcon('scratchingPost'), description: 'Gives claws something to do besides the sofa.' },
    ],
  },
]

const products = categories.flatMap((category) =>
  category.products.map((product) => ({ ...product, category: category.name, tint: category.tint })),
)

const searchProducts = (query) => {
  const words = query.trim().toLowerCase()
  if (!words) return []
  return products.filter(({ name, description }) =>
    `${name} ${description}`.toLowerCase().includes(words),
  )
}

const resultCount = (count) => {
  if (count === 0) return 'No products found. Try another word.'
  return count === 1 ? '1 product found.' : `${count} products found.`
}

const gridSx = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 12rem), 1fr))',
  gap: 2,
  m: 0,
  p: 0,
  listStyle: 'none',
}

// A decorative picture on a colored background (SvgIcon hides itself from screen readers).
// Forced colors drop the background, and the icon stays.
const Picture = ({ Icon, tint, height, size }) => (
  <Box
    sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height, bgcolor: tint }}
  >
    <Icon sx={{ fontSize: size, color: '#3D3D3D' }} />
  </Box>
)

// A small shop whose "pages" are views of one component. In the failing version the only way
// to a product page is through the menu: choose a category, then the product. The fixed
// version adds a second way, a search. There are deliberately no other links between
// products (such as related products), because they would be another way to find a page.
const DepartmentStore = ({ search }) => {
  const [page, setPage] = useState({ type: 'home' })
  const [query, setQuery] = useState('')
  const headingRef = useRef(null)
  const navigated = useRef(false)
  const storeId = useId()

  // Moves focus to the new page's heading, as if a page had loaded, but not on first render
  useEffect(() => {
    if (navigated.current) headingRef.current.focus()
  }, [page])

  const openPage = (next) => {
    navigated.current = true
    setPage(next)
  }

  // Props for a link to a page of the store. The links do not follow their href: a followed
  // #fragment would change the page's URL, and the router would treat it as navigation.
  const linkTo = (next) => ({
    href: `#${storeId}`,
    onClick: (event) => {
      event.preventDefault()
      openPage(next)
    },
  })

  const handleSearch = (event) => {
    event.preventDefault()
    openPage({ type: 'search', query: query.trim() })
  }

  const category = categories.find(({ name }) => name === page.category)
  const product = products.find(({ name }) => name === page.product)
  const results = page.type === 'search' ? searchProducts(page.query) : []

  const heading = {
    home: 'Welcome',
    category: page.category,
    product: page.product,
    search: page.query ? `Search results for "${page.query}"` : 'Search results',
  }[page.type]

  const productList = (items) => (
    <Box component="ul" sx={gridSx}>
      {items.map((item) => (
        <Card
          key={item.name}
          component="li"
          variant="outlined"
          sx={{ borderColor: 'grey.600' }}
        >
          <Picture Icon={item.Icon} tint={item.tint} height="5rem" size="3rem" />
          <CardContent sx={{ '&:last-child': { pb: 2 } }}>
            <Link
              // The query is kept when the list is search results, for the link back to them
              {...linkTo({
                type: 'product',
                category: item.category,
                product: item.name,
                query: page.type === 'search' ? page.query : undefined,
              })}
              sx={{ fontWeight: 700 }}
            >
              {item.name}
            </Link>
            <Typography variant="body2" sx={{ mt: 0.5 }}>
              {item.description}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Box>
  )

  return (
    <Box
      id={storeId}
      sx={{ border: 1, borderColor: 'grey.600', borderRadius: 2, overflow: 'hidden' }}
    >
      {/* Light, so that the purple focus ring stays visible on it */}
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
          p: 2,
          bgcolor: 'primary.lavender',
          color: 'primary.main',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <StorefrontIcon sx={{ fontSize: '2.5rem' }} />
          <Typography
            variant="h6"
            component="h4"
            sx={{ fontFamily: 'Georgia, serif', fontWeight: 700, lineHeight: 1.3 }}
          >
            Pennywhistle&apos;s Department Store
          </Typography>
        </Box>

        {search && (
          <Box
            component="form"
            role="search"
            onSubmit={handleSearch}
            sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}
          >
            <SearchField
              label="Search products"
              value={query}
              onChange={setQuery}
              sx={{ '& .MuiInputBase-root': { bgcolor: 'background.paper' } }}
            />
            <Button type="submit" variant="contained">
              Search
            </Button>
          </Box>
        )}
      </Box>

      <Box component="nav" aria-label="Store categories">
        <Box
          component="ul"
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            columnGap: 1,
            rowGap: 1,
            m: 0,
            px: 2,
            py: 1,
            listStyle: 'none',
            borderTop: 1,
            borderBottom: 1,
            borderColor: 'grey.600',
          }}
        >
          {[{ name: 'Home', Icon: HomeIcon }, ...categories].map(({ name, Icon }) => {
            const isHome = name === 'Home'
            const onPage = isHome ? page.type === 'home' : page.type === 'category' && page.category === name
            // On a product page, its category is marked as the current section
            const inSection = page.type === 'product' && page.category === name
            return (
              <Box component="li" key={name}>
                <Link
                  {...linkTo(isHome ? { type: 'home' } : { type: 'category', category: name })}
                  aria-current={onPage ? 'page' : inSection ? 'true' : undefined}
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.5,
                    px: 1.5,
                    py: 0.5,
                    borderRadius: 5,
                    // The current page or section is filled, which does not rely on color alone
                    '&[aria-current]': {
                      bgcolor: 'primary.main',
                      color: 'primary.contrastText',
                      fontWeight: 700,
                      textDecoration: 'none',
                      '@media (forced-colors: active)': {
                        forcedColorAdjust: 'none',
                        bgcolor: 'Highlight',
                        color: 'HighlightText',
                        '&:focus-visible': { outlineColor: 'CanvasText' },
                      },
                    },
                  }}
                >
                  <Icon fontSize="small" />
                  {name}
                </Link>
              </Box>
            )
          })}
        </Box>
      </Box>

      <Box sx={{ p: 2 }}>
        {/* Takes focus when the page changes. A heading is not an interactive component, so
            it needs no focus indicator: the new content shows that the page changed. */}
        <Typography
          ref={headingRef}
          tabIndex={-1}
          variant="h6"
          component="h5"
          sx={{ fontWeight: 700, mb: 1.5, '&:focus': { outline: 'none' } }}
        >
          {heading}
        </Typography>

        {page.type === 'home' && (
          <>
            <Typography sx={{ mb: 2 }}>
              A store full of must-haves! Look around and find what you need!
            </Typography>
            {/* The same way to the pages as the menu: browsing by category */}
            <Box component="ul" sx={gridSx}>
              {categories.map(({ name, Icon, tint }) => (
                <Card key={name} component="li" variant="outlined" sx={{ borderColor: 'grey.600' }}>
                  <Picture Icon={Icon} tint={tint} height="6rem" size="3.5rem" />
                  <CardContent sx={{ textAlign: 'center', '&:last-child': { pb: 2 } }}>
                    <Link {...linkTo({ type: 'category', category: name })} sx={{ fontWeight: 700 }}>
                      {name}
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </Box>
          </>
        )}
        {category && page.type === 'category' &&
          productList(products.filter((item) => item.category === category.name))}
        {product && page.type === 'product' && (
          <>
            <Card variant="outlined" sx={{ maxWidth: '24rem', borderColor: 'grey.600' }}>
              <Picture Icon={product.Icon} tint={product.tint} height="10rem" size="6rem" />
              <CardContent sx={{ '&:last-child': { pb: 2 } }}>
                <Typography variant="h6" component="p" sx={{ mb: 1 }}>
                  €{product.price}
                </Typography>
                <Typography>{product.description}</Typography>
              </CardContent>
            </Card>
            {/* After the content, so that someone reading from the heading comes to it */}
            <Link
              {...linkTo(
                page.query
                  ? { type: 'search', query: page.query }
                  : { type: 'category', category: page.category },
              )}
              sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, mt: 2 }}
            >
              <ArrowBackIcon fontSize="small" />
              {page.query ? 'Back to search results' : `Back to ${page.category}`}
            </Link>
          </>
        )}
        {page.type === 'search' && (
          <>
            <Typography sx={{ mb: 1 }}>
              {page.query ? resultCount(results.length) : 'Type a word to search for.'}
            </Typography>
            {results.length > 0 && productList(results)}
          </>
        )}
      </Box>
    </Box>
  )
}

export default DepartmentStore
