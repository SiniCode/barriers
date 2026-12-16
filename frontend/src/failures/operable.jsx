import CatEditor from '../examples/CatEditor.jsx'
import RollDieExample from '../examples/RollDieExample.jsx'
import WitchInbox from '../examples/WitchInbox.jsx'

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
    {
      id: 'no-keyboard-trap',
      sc: '2.1.2',
      title: 'No Keyboard Trap',
      level: 'A',
      criterion:
        'If keyboard focus can be moved to a component of the page using a keyboard interface, then focus can be moved away from that component using only a keyboard interface, and, if it requires more than unmodified arrow or tab keys or other standard exit methods, the user is advised of the method for moving focus away.',
      description:
        'In this text art editor the Tab key indents the line and Shift+Tab moves it back, as in many code editors. That is handy for editing, but the failing version captures both keys every time, so they never move focus out of the editor. Mouse users can click somewhere else. People who use only a keyboard, or a device that works like one, are stuck, and cannot reach anything else on the page.',
      howToTest:
        'Put your mouse aside, move to the editor with the Tab key and try to leave it with Tab, Shift+Tab or Escape. In the failing version you stay in the editor until the trap opens by itself, 60 seconds after your first Tab or Shift+Tab press there. A message then tells you that the keys work again. In the fixed version, press Escape and then Tab or Shift+Tab, as the text under the editor says. If you use a screen reader, test in focus mode.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html',
      note:
        'Changing what Tab does is allowed if there is another way out with the keyboard and users are told about it. If the editor did not need Tab for indenting, leaving the key alone would be simpler still. The automatic release is only a safety feature of this website: real keyboard traps do not open by themselves. Automated tools such as axe do not find this failure. Other common traps are dialogs that keep focus inside but can be closed only with a mouse, and embedded content such as maps and media players.',
      Broken: () => <CatEditor trap />,
      Fixed: () => <CatEditor trap={false} />,
    },
    {
      id: 'character-key-shortcuts',
      sc: '2.1.4',
      title: 'Character Key Shortcuts',
      level: 'A',
      criterion:
        'If a keyboard shortcut is implemented in content using only letter (including upper- and lower-case letters), punctuation, number, or symbol characters, then at least one of the following is true:',
      criterionList: [
        {
          term: 'Turn off',
          text: 'A mechanism is available to turn the shortcut off;',
        },
        {
          term: 'Remap',
          text: 'A mechanism is available to remap the shortcut to include one or more non-printable keyboard keys (e.g., Ctrl, Alt);',
        },
        {
          term: 'Active only on focus',
          text: 'The keyboard shortcut for a user interface component is only active when that component has focus.',
        },
      ],
      description:
        'This inbox has single-letter shortcuts, as many email apps do. They work wherever focus is in the inbox, except in the search field, and the failing version has no way to turn them off or change them. Speech input software can send spoken words to the page as key presses, so one word or a conversation in the background can set off several actions at once. The same happens to people who press keys by accident, for example because of a tremor.',
      howToTest:
        'Imagine that you use speech input and want to search for "wands", but focus is still on the Next button. Move to the Next button with the Tab key and press Enter. Then type "wands" without moving focus, to imitate what the speech software would send. In the failing version, one message is archived, another is deleted and a third gets a star. In the fixed version, turn off the Single-key shortcuts switch and repeat the test: nothing happens. Restore all messages resets the inbox. If you use a screen reader, test in focus mode, because in browse mode the screen reader uses single letters for its own commands. Switch to focus mode after you have moved to the Next button, because the screen reader may return to browse mode when focus moves to a button. When you type quickly, you may hear only the last status message, because each key press interrupts speech. The line below the messages shows how many messages were archived and deleted.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html',
      note:
        'In real web apps, shortcuts like these usually work on the whole page. Here they work only inside the example, so that they do not disturb the rest of this page. This is still a failure: the inbox is not a single component but a group of them, and a shortcut such as D for Delete works even when focus is on another button. Shortcuts that include a key such as Ctrl or Alt are not covered by this criterion. Automated tools such as axe do not find this failure.',
      screenReaderModes: true,
      Broken: () => <WitchInbox canTurnOff={false} />,
      Fixed: () => <WitchInbox canTurnOff />,
    },
  ],
}

export default operable
