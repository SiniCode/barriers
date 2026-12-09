import DisclosureExample from '../examples/DisclosureExample.jsx'

const robust = {
  path: 'robust',
  name: 'Robust',
  summary: 'content must work reliably with browsers and assistive technologies.',
  intro:
    'Content must be robust enough to be interpreted reliably by a wide variety of user agents, including assistive technologies. Custom components must expose their name, role and state in code, not only visually.',
  failures: [
    {
      id: 'name-role-value',
      sc: '4.1.2',
      title: 'Name, Role, Value',
      level: 'A',
      criterion:
        'For all user interface components (including but not limited to: form elements, links and components created by scripts), the name and role can be programmatically determined; states, properties, and values that can be set by the user can be programmatically set; and notification of changes to these items is available to user agents, including assistive technologies.',
      description:
        'The "Answer" button shows and hides the answer to a riddle. Its name and role are available, because it is an MUI Button, but whether the answer is shown is conveyed only visually, with the rotating arrow and the revealed text. The button has no aria-expanded attribute, so a screen reader announces "Answer, button" whether the answer is open or closed.',
      howToTest:
        'Open and close the answer with a screen reader running. In the fixed version the screen reader also announces whether the button is expanded or collapsed.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html',
      note:
        'The first criterion of the Robust principle used to be 4.1.1 Parsing. It is obsolete and was removed in WCAG 2.2, so 4.1.2 is now the first one.',
      Broken: () => <DisclosureExample exposeState={false} />,
      Fixed: () => <DisclosureExample exposeState />,
    },
  ],
}

export default robust
