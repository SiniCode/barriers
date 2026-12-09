import PasswordField from '../examples/PasswordField.jsx'
import HotTakesPoll from '../examples/HotTakesPoll.jsx'
import ChatExample from '../examples/ChatExample.jsx'
import CookieDecorator from '../examples/CookieDecorator.jsx'

const perceivable = {
  path: 'perceivable',
  name: 'Perceivable',
  summary: 'information must be presented in ways that every user can perceive.',
  intro:
    'Information and user interface components must be presentable to users in ways they can perceive. Content that is only available to one sense, such as sight, excludes people who cannot use that sense.',
  failures: [
    {
      id: 'non-text-content',
      sc: '1.1.1',
      title: 'Non-text Content',
      level: 'A',
      description:
        'The button that shows or hides the password has only an eye icon. MUI IconButton does not add a text alternative by itself, so without aria-label the button has no accessible name and a screen reader announces it only as "button". A screen reader user cannot tell what it does, or whether the password is currently visible.',
      howToTest:
        'Move to the eye button with the Tab key while a screen reader is running, listen to what it announces, and press it. In the fixed version the name changes between "Show password" and "Hide password". You can also inspect the button in the accessibility panel of your browser\'s developer tools. The field is read-only with a sample value, so that nobody types a real password into it and browsers do not offer to fill it.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html',
      note:
        'A button without a name also fails 4.1.2 Name, Role, Value. One defect often fails several success criteria.',
      Broken: () => <PasswordField withLabel={false} />,
      Fixed: () => <PasswordField withLabel />,
    },
    {
      id: 'info-and-relationships',
      sc: '1.3.1',
      title: 'Info and Relationships',
      level: 'A',
      description:
        'Each question is shown as text above its Yes and No radio buttons and its Clear answer button, but it is not linked to them in the code. Sighted users see which question the buttons belong to. A screen reader announces only "Yes, radio button", "No, radio button" and "Clear answer, button", twice, without the question, so a screen reader user cannot tell which hot take they are answering or clearing.',
      howToTest:
        'With a screen reader running, move through the example with the Tab key and listen. Use the arrow keys to move between Yes and No. In the fixed version the screen reader announces the question when focus enters each radio group, and the Clear answer buttons are announced as "Clear answer to: Is a hot dog a sandwich?" and "Clear answer to: Does pineapple belong on pizza?". You can also inspect the radio groups and buttons in the accessibility panel of your browser\'s developer tools: in the failing version the groups have no name. The answers are not saved or sent anywhere.',
      screenReaderModes: true,
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html',
      note:
        'Automated checkers such as axe usually miss this failure, because every radio button and button has a name of its own. They cannot tell that the name makes no sense without the question. The fixed version uses the MUI FormLabel with an id, aria-labelledby on the RadioGroup, and the question as visually hidden text inside the button. Many auditors would also report the identical button names under 2.4.6 Headings and Labels.',
      Broken: () => <HotTakesPoll linked={false} />,
      Fixed: () => <HotTakesPoll linked />,
    },
    {
      id: 'meaningful-sequence',
      sc: '1.3.2',
      title: 'Meaningful Sequence',
      level: 'A',
      description:
        'On screen the chat reads from top to bottom, oldest message first. In the code the messages are stored newest first, and CSS flex-direction: column-reverse flips them on screen. Developers use this trick to keep a chat scrolled to the newest message. Screen readers, text-to-speech tools and copy and paste follow the code order, so they get the conversation backwards.',
      howToTest:
        'With a screen reader in browse mode, read the example from the "Failing example" heading downwards, for example with the down arrow key. Or select the messages, copy them and paste them into a text editor. In the fixed version the messages come in the same order as on screen.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html',
      note:
        'Automated checkers such as axe do not find this failure, because they cannot tell whether the order makes sense. The fixed version keeps the messages oldest first in the code and in a normal column. If a chat needs to stay scrolled to the newest message, scroll it with JavaScript instead of reversing the order. If the messages contained links or buttons, the reversed order would also fail 2.4.3 Focus Order.',
      Broken: () => <ChatExample reversed />,
      Fixed: () => <ChatExample reversed={false} />,
    },
    {
      id: 'sensory-characteristics',
      sc: '1.3.3',
      title: 'Sensory Characteristics',
      level: 'A',
      description:
        'The instruction tells users to use "the buttons on the right", "the round one" and "the square one". Screen readers and speech input give no location or shape, so their users cannot match the instruction to the buttons named New cookie and Sprinkles. The location is not reliable for sighted users either: in a narrow window or when zoomed in, the layout wraps and the buttons move below the cookie.',
      howToTest:
        'With a screen reader running, read the instruction and then try to find "the round button" by listening alone. Then zoom the page to 400% or make the window narrow: the buttons move below the cookie, so "on the right" is wrong for everyone. In the fixed version the instruction names the Decorate heading and the visible button texts, which work in any layout and with any assistive technology.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/sensory-characteristics.html',
      note:
        'Automated checkers such as axe cannot find this failure, because they do not understand the instruction text. Location and shape words are allowed when the instruction also names something everyone can perceive, such as "the Sprinkles button on the right". Instructions that rely on color alone would also fail 1.4.1 Use of Color.',
      Broken: () => <CookieDecorator sensory />,
      Fixed: () => <CookieDecorator sensory={false} />,
    },
  ],
}

export default perceivable
