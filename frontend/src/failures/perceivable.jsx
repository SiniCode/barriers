import PasswordField from '../examples/PasswordField.jsx'
import HotTakesPoll from '../examples/HotTakesPoll.jsx'
import ChatExample from '../examples/ChatExample.jsx'
import CookieDecorator from '../examples/CookieDecorator.jsx'
import OctopusBook from '../examples/OctopusBook.jsx'
import PetTag from '../examples/PetTag.jsx'
import RobotNamer from '../examples/RobotNamer.jsx'
import RainRetreat from '../examples/RainRetreat.jsx'
import ExerciseCards from '../examples/ExerciseCards.jsx'
import HedgehogCafe from '../examples/HedgehogCafe.jsx'
import WisdomMachine from '../examples/WisdomMachine.jsx'
import VillageFair from '../examples/VillageFair.jsx'
import HamsterDay from '../examples/HamsterDay.jsx'
import RecipeFinder from '../examples/RecipeFinder.jsx'
import DragonCare from '../examples/DragonCare.jsx'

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
      criterion:
        'All non-text content that is presented to the user has a text alternative that serves the equivalent purpose, except for the situations listed below.',
      criterionList: [
        {
          term: 'Controls, Input',
          text: 'If non-text content is a control or accepts user input, then it has a name that describes its purpose. (Refer to Success Criterion 4.1.2 for additional requirements for controls and content that accepts user input.)',
        },
        {
          term: 'Time-Based Media',
          text: 'If non-text content is time-based media, then text alternatives at least provide descriptive identification of the non-text content. (Refer to Guideline 1.2 for additional requirements for media.)',
        },
        {
          term: 'Test',
          text: 'If non-text content is a test or exercise that would be invalid if presented in text, then text alternatives at least provide descriptive identification of the non-text content.',
        },
        {
          term: 'Sensory',
          text: 'If non-text content is primarily intended to create a specific sensory experience, then text alternatives at least provide descriptive identification of the non-text content.',
        },
        {
          term: 'CAPTCHA',
          text: 'If the purpose of non-text content is to confirm that content is being accessed by a person rather than a computer, then text alternatives that identify and describe the purpose of the non-text content are provided, and alternative forms of CAPTCHA using output modes for different types of sensory perception are provided to accommodate different disabilities.',
        },
        {
          term: 'Decoration, Formatting, Invisible',
          text: 'If non-text content is pure decoration, is used only for visual formatting, or is not presented to users, then it is implemented in a way that it can be ignored by assistive technology.',
        },
      ],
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
      criterion:
        'Information, structure, and relationships conveyed through presentation can be programmatically determined or are available in text.',
      description:
        'Each question is shown as text above its Yes and No radio buttons and its Clear answer button, but it is not linked to them in the code. Sighted users see which question the buttons belong to. A screen reader announces only "Yes, radio button", "No, radio button" and "Clear answer, button", twice, without the question, so a screen reader user cannot tell which hot take they are answering or clearing.',
      howToTest:
        'With a screen reader running, move through the example with the Tab key and listen. Use the arrow keys to move between Yes and No. In the fixed version the screen reader announces the question when focus enters each radio group, and the Clear answer buttons are announced as "Clear answer to: Is a hot dog a sandwich?" and "Clear answer to: Does pineapple belong on pizza?". You can also inspect the radio groups and buttons in the accessibility panel of your browser\'s developer tools: in the failing version the groups have no name. The answers are not saved or sent anywhere. If the arrow keys read single letters instead of operating the control, the screen reader is in browse mode.',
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
      criterion:
        'When the sequence in which content is presented affects its meaning, a correct reading sequence can be programmatically determined.',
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
      criterion:
        'Instructions provided for understanding and operating content do not rely solely on sensory characteristics of components such as shape, color, size, visual location, orientation, or sound.',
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
    {
      id: 'orientation',
      sc: '1.3.4',
      title: 'Orientation',
      level: 'AA',
      criterion:
        'Content does not restrict its view and operation to a single display orientation, such as portrait or landscape, unless a specific display orientation is essential.',
      description:
        'The book shows two pages side by side, like an open book, so the developer decided that it needs a screen held sideways. In portrait the book content is not shown, and the user sees a message that asks them to rotate the device. Nothing in the book needs landscape: the pages could just as well be shown one at a time. Some people cannot rotate their device. For example, a tablet may be mounted on a wheelchair or a bed in portrait, or holding a phone sideways may be hard. They cannot read the book at all.',
      howToTest:
        'On a phone or tablet, hold it upright and then turn it sideways. On a desktop, make the browser window narrower than it is tall, or use the device toolbar in your browser\'s developer tools and its rotate button. The example shows which orientation your screen is in. In the fixed version the book works in both orientations: in portrait it shows one page at a time. With a screen reader, the new pages are read when you turn a page.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/orientation.html',
      note:
        'Axe has a rule (css-orientation-lock) for orientation locks done with a CSS transform, but automated checkers do not find a "rotate your device" message that hides the content. The failure is the same if the content is rotated with a CSS transform so that it always appears in one orientation, or if a web app manifest or JavaScript (screen.orientation.lock) locks the orientation. The fixed version uses the orientation the right way: to choose between two pages and one page, not to hide the book. A different layout for each orientation is fine, as long as the content and functions are available in both. Both versions also show one page at a time in a narrow window, for 1.4.10 Reflow.',
      Broken: () => <OctopusBook lockedToLandscape />,
      Fixed: () => <OctopusBook lockedToLandscape={false} />,
    },
    {
      id: 'identify-input-purpose',
      sc: '1.3.5',
      title: 'Identify Input Purpose',
      level: 'AA',
      criterion:
        'The purpose of each input field collecting information about the user can be programmatically determined when:',
      criterionList: [
        {
          text: 'The input field serves a purpose identified in the Input Purposes for User Interface Components section; and',
        },
        {
          text: 'The content is implemented using technologies with support for identifying the expected meaning for form input data.',
        },
      ],
      criterionLinks: [
        {
          text: 'Input Purposes for User Interface Components (WCAG 2.2)',
          href: 'https://www.w3.org/TR/WCAG22/#input-purposes',
        },
      ],
      description:
        'The form asks for the user\'s first name and phone number, but the first name field has no autocomplete attribute, and the phone field has the wrong autocomplete value, copied by mistake from another form. Browsers, password managers and tools that make forms easier to use cannot tell what the fields are for, or they get it wrong. Filling in personal details again and again is hard for many people, for example people with motor, memory or cognitive disabilities.',
      howToTest:
        'If your browser has saved contact details, click or Tab into the phone field. In the failing version the browser offers your email addresses, and in the fixed version your phone numbers. Autofill alone is not a reliable test, because browsers also guess from the labels. To check properly, inspect each field in your browser\'s developer tools and look at its autocomplete attribute. In the fixed version your name has "given-name" and your phone number has "tel", and the pet\'s fields have none. Nothing you type is saved or sent anywhere.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html',
      note:
        'The failing version also makes the opposite mistake: the pet\'s name field has autocomplete="given-name", which means the user\'s first name. 1.3.5 applies only to information about the user, so this does not fail it, but it is a bug, because tools that use the value treat the pet\'s name as the user\'s name. The name attribute and the input type do not identify the purpose: type="tel" asks for a phone keypad, but does not say whose number it is. Axe reports the phone field, because "email" does not fit type="tel", but it does not find the missing value on the name field.',
      Broken: () => <PetTag broken />,
      Fixed: () => <PetTag broken={false} />,
    },
    {
      id: 'use-of-color',
      sc: '1.4.1',
      title: 'Use of Color',
      level: 'A',
      criterion:
        'Color is not used as the only visual means of conveying information, indicating an action, prompting a response, or distinguishing a visual element.',
      description:
        'Two things in the form are shown only by color. The link to the naming rules has no underline, and its purple is hard to tell apart from the near-black text around it. When a name breaks a rule, the field only turns red, with no message. People who see colors differently or not at all, people with low vision and people using forced colors mode may not notice the link or the error. A robot name like "Robo2" seems to do nothing, and the user cannot easily find the rules that would explain why.',
      howToTest:
        'Type a name with a number, such as Robo2, and press Name it. Then look at the example in grayscale, for example with the color vision deficiency emulation in the Rendering panel of Chrome\'s developer tools, or with your operating system\'s grayscale color filter. The red field and the purple link are hard to tell apart from the rest. In forced colors mode, such as Windows contrast themes, the red goes away completely. In the fixed version the link is underlined and the error is a message with an icon under the field, which screen readers also read when focus returns to the field.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html',
      note:
        'Color alone is allowed for links if the link color has a contrast ratio of at least 3:1 with the text around it and the link gets another cue, such as an underline, on hover and focus. Here the contrast is about 1.2:1. Axe reports the link (link-in-text-block) but not the red-only error. The error also fails 3.3.1 Error Identification, because it is not described in text. Screen readers might say "invalid", because MUI sets aria-invalid on a field with the error prop, but they do not say what is wrong.',
      Broken: () => <RobotNamer colorOnly />,
      Fixed: () => <RobotNamer colorOnly={false} />,
    },
    {
      id: 'audio-control',
      sc: '1.4.2',
      title: 'Audio Control',
      level: 'A',
      criterion:
        'If any audio on a Web page plays automatically for more than 3 seconds, either a mechanism is available to pause or stop the audio, or a mechanism is available to control audio volume independently from the overall system volume level.',
      description:
        'The relaxation page opens in a dialog, as if the user had just arrived on a new site. It starts playing rain sounds at once, and it has no button to pause, stop or turn down the sound. Screen reader users hear the page through speech, and the rain plays over it, so they have trouble hearing the page and finding their way around it. Turning down the system volume does not help, because it turns down the screen reader too. The sound also distracts people who have trouble concentrating, and people who use hearing aids. Here, closing the page stands in for leaving the site: on a real site, leaving is the only way to stop the sound.',
      howToTest:
        'Turn on your speakers or headphones and press Open the page. With a screen reader running, listen as it reads the dialog, and try to read the page text while the rain plays. In the failing version the rain starts at once, grows louder over 4 seconds, and the page has nothing to stop it. In the fixed version nothing plays until you press Play rain sounds, which is the first control on the page, and the same button pauses the rain. In both versions the rain stops after 60 seconds, and when you close the dialog with the Close the page button or the Escape key.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html',
      note:
        'The sound is made in the browser with the Web Audio API, so the page has no audio element. Axe has a rule (no-autoplay-audio) for audio and video elements with the autoplay attribute, but it cannot find sound made with the Web Audio API. A separate accessible version of the page does not fix this: 1.4.2 must be met on every page, because the sound can keep screen reader users from finding the link to the other version. The fixed version waits for the user to start the sound. If sound must start by itself, put a pause or mute button at the very beginning of the page, or keep the sound to 3 seconds or less.',
      Broken: () => <RainRetreat autoplay />,
      Fixed: () => <RainRetreat autoplay={false} />,
    },
    {
      id: 'contrast-minimum',
      sc: '1.4.3',
      title: 'Contrast (Minimum)',
      level: 'AA',
      criterion:
        'The visual presentation of text and images of text has a contrast ratio of at least 4.5:1, except for the following:',
      criterionList: [
        {
          term: 'Large Text',
          text: 'Large-scale text and images of large-scale text have a contrast ratio of at least 3:1;',
        },
        {
          term: 'Incidental',
          text: 'Text or images of text that are part of an inactive user interface component, that are pure decoration, that are not visible to anyone, or that are part of a picture that contains significant other visual content, have no contrast requirement.',
        },
        {
          term: 'Logotypes',
          text: 'Text that is part of a logo or brand name has no contrast requirement.',
        },
      ],
      description:
        'The exercise card has white text on a sunset gradient that goes from deep indigo at the top to pale gold at the bottom. The heading sits on the dark part and passes, but the instructions sit on the light part, where the contrast drops as low as 1.25:1. The buttons under the card take their orange from the sunset and have white text, at 2.17:1 (2.70:1 on hover). People with low vision, people who see contrast less well as they get older, and anyone reading a screen in bright light may not be able to read the instructions or the buttons.',
      howToTest:
        'Read the instructions and the button texts, and compare them with the fixed version. To measure, open your browser\'s developer tools, inspect the button text and look at the contrast ratio in the color picker. For text on a gradient, use a color picker tool, such as the Colour Contrast Analyser, to pick the lightest background color behind the text, and compare it with the text color. In the fixed version a dark layer over the lower part of the sunset gives the white text at least 5.81:1 everywhere, and the buttons are deep indigo from the top of the sunset, with white text at 16.05:1.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html',
      note:
        'Axe reports the button texts (color-contrast), but not the instructions: it cannot calculate contrast on a gradient or an image, so it lists the text as "needs review". Check text against the lightest point of the background behind it. A gradient can also move under the text when the text wraps, for example in a narrow window or with larger text spacing. The disabled button at each end has MUI\'s light gray text, which passes because text in an inactive control has no contrast requirement. The heading is large text, so 3:1 would be enough for it. The icons are decorative, so they have no contrast requirement either. If they carried information, they would need 3:1 under 1.4.11 Non-text Contrast.',
      Broken: () => <ExerciseCards lowContrast />,
      Fixed: () => <ExerciseCards lowContrast={false} />,
    },
    {
      id: 'resize-text',
      sc: '1.4.4',
      title: 'Resize Text',
      level: 'AA',
      criterion:
        'Except for captions and images of text, text can be resized without assistive technology up to 200 percent without loss of content or functionality.',
      description:
        'The café menu sizes its text in viewport units (vw), so that the text grows and shrinks with the window and always seems to fit the board. But browser zoom makes the viewport narrower in CSS pixels, so text in vw does not grow when the user zooms in: at 200% it is exactly as small as before. People with low vision rely on zoom to read, and here it does nothing. In a narrow window the text also gets tiny, and zooming does not help with that either.',
      howToTest:
        'Zoom in to 200% with Ctrl and + (Command and + on a Mac) and compare the menu with the text around the example. The page text doubles, but the menu text stays the same size on screen. Firefox\'s Zoom Text Only and the font size setting in Chrome do not change it either. Make the window narrower and the menu text shrinks. In the fixed version the text is sized in rem, as MUI\'s Typography does, so it grows with every kind of zoom and text resizing. In a 1600px wide window, both versions look the same at 100%.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html',
      note:
        'Axe has no rule for text sized in viewport units, so automated tools do not find this failure. Pinch zoom on a phone or a touchpad does make the text bigger, because it magnifies the whole screen, but then users have to scroll in two directions to read each line. Text that follows the window size is fine if it also grows with zoom, for example a size that adds rem and vw together. Text sized in px also passes, because browser zoom enlarges px too. But px ignores the font size that users can set in their browser settings, so rem, which MUI uses, is the better choice.',
      Broken: () => <HedgehogCafe viewportText />,
      Fixed: () => <HedgehogCafe viewportText={false} />,
    },
    {
      id: 'images-of-text',
      sc: '1.4.5',
      title: 'Images of Text',
      level: 'AA',
      criterion:
        'If the technologies being used can achieve the visual presentation, text is used to convey information rather than images of text except for the following:',
      criterionList: [
        {
          term: 'Customizable',
          text: 'The image of text can be visually customized to the user\'s requirements;',
        },
        {
          term: 'Essential',
          text: 'A particular presentation of text is essential to the information being conveyed.',
        },
      ],
      description:
        'A retro pixel-font button pokes a sage, who answers with a proverb on a handwritten paper slip. To get the look exactly right, the failing version draws the button label and the slips on a canvas and shows them as images. The browser could show the same fonts, colors and paper effect as real text, so the images are not needed. Text in an image cannot be adapted: people with low vision, dyslexia or light sensitivity cannot change its size, font, spacing or colors, it does not wrap, and it gets blurry when zoomed in. The label image has alt text, and each slip image is followed by the same proverb as visually hidden text, so screen readers read the same thing in both versions.',
      howToTest:
        'Press Poke the sage button. Try to select the text of a proverb: in the failing version you can only drag the image. Turn on forced colors (a Contrast theme in Windows, or forced-colors emulation in the Rendering tab of Chrome\'s developer tools): the fixed version takes the system colors, but the images keep their navy, gold and cream. Set a larger font size in the browser settings, or use Zoom Text Only in Firefox: the fixed text grows, the images do not. Apply a text spacing bookmarklet: the images do not change. In a 320px wide window the slip image shrinks, and its text with it. In the fixed version the text is real text with web fonts (Press Start 2P and Caveat), and the paper look comes from CSS: a background color, a border, a shadow and a slight rotation.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/images-of-text.html',
      note:
        'Axe cannot tell whether an image contains text, so automated tools do not find this failure. Text alternatives keep the images from failing 1.1.1 Non-text Content, but they do not help people who see the images. They are also a second copy of the text, which gets out of sync when someone updates the image and forgets the text alternative, or the other way round. Text drawn on a canvas, a PNG exported from a design tool and an SVG with text converted to outlines are all images of text. Logos and brand names are examples of allowed exceptions, because their look is essential. Text that is part of a picture with significant other visual content, such as a sign in a photo, does not count as an image of text.',
      Broken: () => <WisdomMachine imagesOfText />,
      Fixed: () => <WisdomMachine imagesOfText={false} />,
    },
    {
      id: 'reflow',
      sc: '1.4.10',
      title: 'Reflow',
      level: 'AA',
      criterion:
        'Content can be presented without loss of information or functionality, and without requiring scrolling in two dimensions for:',
      criterionList: [
        { text: 'Vertical scrolling content at a width equivalent to 320 CSS pixels;' },
        { text: 'Horizontal scrolling content at a height equivalent to 256 CSS pixels;' },
      ],
      criterionAfter:
        'Except for parts of the content which require two-dimensional layout for usage or meaning.',
      description:
        'The Village Fair card shows the programme next to a welcome text. In the failing version the two columns stay side by side at every width: the welcome text has a fixed width in pixels, and the event names are kept on one line with Typography\'s noWrap, which cuts off what does not fit with an ellipsis. In a wide window this looks tidy. But people with low vision zoom in, and at 400% zoom the page is only 320 CSS pixels wide. Then every line of the welcome text has to be scrolled sideways to read it, while the page itself scrolls down, and the end of each event name is lost. Scrolling sideways does not bring the names back. Screen readers still read the full names, so the lost text affects only people who see the screen.',
      howToTest:
        'In a window about 1280px wide, zoom in to 400% with Ctrl and + (Command and + on a Mac), or make the window 320px wide (in Chrome\'s developer tools, use the device toolbar). The welcome text runs past the edge of the card: scroll it sideways with Shift and the mouse wheel, or press Tab to focus the programme and use the arrow keys. The event names end in "…" and cannot be read in full. In the fixed version the columns are stacked below each other on narrow screens, with MUI\'s responsive Stack direction, and the event names wrap onto more lines. At 100% zoom in a wide window, both versions look the same.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/reflow.html',
      note:
        'Axe does not test reflow, so automated tools do not find this failure. To keep the failure inside the example, the failing version scrolls in its own box instead of making the whole page scroll sideways. A page that is wider than the screen fails in the same way. Content whose meaning depends on a two-dimensional layout, such as data tables, maps and diagrams, may scroll in two directions. Another common way to fail is to hide content on small screens, for example a side panel with display: { xs: \'none\', md: \'block\' }: the layout reflows, but the content is lost. The page around the example reflows, because MUI\'s Container is fluid and long words wrap.',
      Broken: () => <VillageFair fixedWidth />,
      Fixed: () => <VillageFair fixedWidth={false} />,
    },
    {
      id: 'non-text-contrast',
      sc: '1.4.11',
      title: 'Non-text Contrast',
      level: 'AA',
      criterion:
        'The visual presentation of the following have a contrast ratio of at least 3:1 against adjacent color(s):',
      criterionList: [
        {
          term: 'User Interface Components',
          text: 'Visual information required to identify user interface components and states, except for inactive components or where the appearance of the component is determined by the user agent and not modified by the author;',
        },
        {
          term: 'Graphical Objects',
          text: 'Parts of graphics required to understand the content, except when a particular presentation of graphics is essential to the information being conveyed.',
        },
      ],
      description:
        'Pip the hamster is looked after with three round icon buttons in soft pastel green, pink and blue, with white icons. The icon is the only thing that shows what each button does, and that it is a button at all, so it needs at least 3:1 against the color next to it, which is the button\'s background. White on these pastels is only 1.54–1.81:1, and 1.34–1.86:1 on hover. The pastel shapes are no help either, because they have the same low contrast against the white page. People with low vision, people who see contrast less well as they get older, and anyone using a phone in sunlight may see three pale blobs, or nothing at all. The buttons have names for screen readers in both versions, so only the visual presentation fails.',
      howToTest:
        'Look at the buttons and try to tell what each one does, then compare them with the fixed version. To measure, use a color picker tool, such as the Colour Contrast Analyser, to pick the icon color and the button color, or read the colors from the button\'s styles in your browser\'s developer tools. In the fixed version each button keeps its pastel color, and its icon is a dark shade of the same color, with at least 4.14:1 against the button and 4.02:1 against its hover color. The button shapes still have only 1.54–1.81:1 against the page, and that is allowed: a control with a visible icon or text does not need a visible boundary.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html',
      note:
        'Axe does not check the contrast of icons or other non-text content, so automated tools do not find this failure. Icons count as non-text content even when they are drawn with a font. The same 3:1 applies to everything that shows a control or its state, such as checkbox outlines, the track of a switch, the selected state of a toggle button, and the border of a text field when that border is the only thing that shows where the field is.',
      Broken: () => <HamsterDay lowContrast />,
      Fixed: () => <HamsterDay lowContrast={false} />,
    },
    {
      id: 'text-spacing',
      sc: '1.4.12',
      title: 'Text Spacing',
      level: 'AA',
      criterion:
        'In content implemented using markup languages that support the following text style properties, no loss of content or functionality occurs by setting all of the following and by changing no other style property:',
      criterionList: [
        { text: 'Line height (line spacing) to at least 1.5 times the font size;' },
        { text: 'Spacing following paragraphs to at least 2 times the font size;' },
        { text: 'Letter spacing (tracking) to at least 0.12 times the font size;' },
        { text: 'Word spacing to at least 0.16 times the font size.' },
      ],
      criterionAfter:
        'Exception: Human languages and scripts that do not make use of one or more of these text style properties in written text can conform using only the properties that exist for that combination of language and script.',
      description:
        'The recipe finder has filter chips next to recipe cards. With the default spacing everything fits. But people with dyslexia or low vision often read more easily with more space between lines, letters and words, and set it with a browser extension or their own style sheet. In the failing version two common habits then lose text. The chips have a fixed width and keep MUI\'s default label, which stays on one line and ends in an ellipsis when it does not fit: "Without peanuts" becomes "Without pea…", which reads like a filter for peas. The cards have a fixed height so that they line up, and MUI\'s Card hides whatever does not fit, so the last line of every card disappears. That line lists the allergens. Screen readers still read all the text, so the loss affects only people who see the screen.',
      howToTest:
        'Compare the filter chips and the recipe cards with the switch "Apply WCAG text spacing to this example" on and off. It sets the four values of the criterion inside the example, in the same way as the text spacing bookmarklets and browser extensions used for testing, which you can also use on the whole page. With the switch on, the cards lose their "Contains" line and some filter labels are cut off. In the fixed version the chip labels wrap onto two lines and the cards grow to fit their text. The switch stays on when you switch between the versions.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html',
      note:
        'Axe does not change text spacing, so automated tools do not find this failure. Axe does flag inline styles that set letter-spacing, word-spacing or line-height with !important, because they could stop users from changing the spacing, but stylesheets that do the same are not checked. Other common ways to fail are text in a box with a fixed height in pixels, buttons and tabs with a fixed width and no wrapping, and text positioned absolutely on top of other content. The criterion does not require content to have this spacing by default: it requires that nothing is lost when a user sets it.',
      Broken: () => <RecipeFinder fixedSize />,
      Fixed: () => <RecipeFinder fixedSize={false} />,
    },
    {
      id: 'content-on-hover-or-focus',
      sc: '1.4.13',
      title: 'Content on Hover or Focus',
      level: 'AA',
      criterion:
        'Where receiving and then removing pointer hover or keyboard focus triggers additional content to become visible and then hidden, the following are true:',
      criterionList: [
        {
          term: 'Dismissible',
          text: 'A mechanism is available to dismiss the additional content without moving pointer hover or keyboard focus, unless the additional content communicates an input error or does not obscure or replace other content;',
        },
        {
          term: 'Hoverable',
          text: 'If pointer hover can trigger the additional content, then the pointer can be moved over the additional content without the additional content disappearing;',
        },
        {
          term: 'Persistent',
          text: 'The additional content remains visible until the hover or focus trigger is removed, the user dismisses it, or its information is no longer valid.',
        },
      ],
      criterionAfter:
        'Exception: The visual presentation of the additional content is controlled by the user agent and is not modified by the author.',
      description:
        'The dragon care finder fails two of the three conditions of this criterion. First, the search field shows search tips when it gets focus, and the tips cover the top of the results. In the failing version only leaving the field closes them, so the results that update as you type stay hidden while you type. This matters most to people who zoom in, because the tips then cover a large part of what they can see. Second, each care card has words to know as chips, and hovering over a chip shows its definition in a tooltip. In the failing version the tooltips have MUI\'s disableInteractive prop, so a tooltip closes as soon as the pointer leaves the chip. People who use screen magnifiers see only part of the screen and have to move the pointer to pan the view, so they cannot read a long definition that does not fit in their view.',
      howToTest:
        'Start typing into the Dragon type field: the tips cover the result count and the top of the first card. Press Escape. In the failing version nothing happens, and in the fixed version the tips close and focus stays in the field. Then point at the "Hoard rotation" chip in the Ember dragon card and move the pointer up onto its tooltip. In the failing version the tooltip disappears, and in the fixed version it stays open while the pointer is on it. Pressing a chip shows its illustration in the card in both versions.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html',
      note:
        'Automated tools cannot test hover and focus behavior, so they do not find these failures. MUI\'s Tooltip meets all three conditions by default: it closes with Escape, the pointer can be moved onto it, and it stays open until the pointer or focus leaves. The third condition, persistent, fails when content disappears by itself after a timeout. The browser\'s own tooltip for the title attribute is an exception, because the browser controls it. The search tips are also connected to the field with aria-describedby, so screen readers read them in both versions.',
      Broken: () => <DragonCare broken />,
      Fixed: () => <DragonCare broken={false} />,
    },
  ],
}

export default perceivable
