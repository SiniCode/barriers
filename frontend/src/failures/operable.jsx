import RollDieExample from '../examples/RollDieExample.jsx'

const operable = {
  path: 'operable',
  name: 'Operable',
  summary: 'every user must be able to operate the interface and navigate.',
  intro:
    'User interface components and navigation must be operable. Many people use a keyboard, switch device or voice control instead of a mouse, so everything must work without one.',
  failures: [
    {
      id: 'keyboard',
      sc: '2.1.1',
      title: 'Keyboard',
      level: 'A',
      criterion:
        "All functionality of the content is operable through a keyboard interface without requiring specific timings for individual keystrokes, except where the underlying function requires input that depends on the path of the user's movement and not just the endpoints.",
      description:
        'The "Roll a die" button looks like an MUI Button, but it is a Box (a div) with an onClick handler. It cannot receive keyboard focus and does not react to the Enter or Space keys, so it only works with a mouse or touch.',
      howToTest:
        'Put your mouse aside and try to roll the die using only the Tab, Enter and Space keys. In the failing version focus skips the button, so no result appears.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html',
      note:
        'The element has no button role, so it also fails 4.1.2 Name, Role, Value. The MUI Button renders a native button element, which handles focus, keyboard and role automatically.',
      Broken: () => <RollDieExample broken />,
      Fixed: () => <RollDieExample broken={false} />,
    },
  ],
}

export default operable
