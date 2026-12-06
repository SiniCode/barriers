import PasswordField from '../examples/PasswordField.jsx'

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
  ],
}

export default perceivable
