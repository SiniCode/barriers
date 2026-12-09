import LanguageFrame from '../examples/LanguageFrame.jsx'

const understandable = {
  path: 'understandable',
  name: 'Understandable',
  summary: 'information and the operation of the interface must be understandable.',
  intro:
    'Information and the operation of the user interface must be understandable. Content should be readable, behave predictably and help users avoid and correct mistakes.',
  failures: [
    {
      id: 'language-of-page',
      sc: '3.1.1',
      title: 'Language of Page',
      level: 'A',
      criterion: 'The default human language of each web page can be programmatically determined.',
      description:
        'The framed page is written in Finnish, but its html element has no lang attribute. Assistive technologies then guess the language, usually using the user\'s default language, so a screen reader set to English reads the Finnish text with English pronunciation. The text retells a Finnish folk tale. In English it says: "Northern lights. According to an old tale, the northern lights are born when a fire fox runs across the fells and its tail sends sparks flying into the sky." The Finnish word for northern lights, revontulet, literally means "fox fires".',
      howToTest:
        'Read the text in the frame with a screen reader whose default language is not Finnish and compare the pronunciation between the two versions. You can also inspect the html element inside the frame with developer tools.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html',
      note:
        'This criterion concerns a whole page, so the example is a separate small page inside a frame. The rest of this page declares its language correctly.',
      Broken: () => <LanguageFrame />,
      Fixed: () => <LanguageFrame lang="fi" />,
    },
  ],
}

export default understandable
