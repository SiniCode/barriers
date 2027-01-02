import CatEditor from '../examples/CatEditor.jsx'
import DepartmentStore from '../examples/DepartmentStore.jsx'
import DinosaurMuseum from '../examples/DinosaurMuseum.jsx'
import FestivalTrailer from '../examples/FestivalTrailer.jsx'
import FlowerMemory from '../examples/FlowerMemory.jsx'
import ForestView from '../examples/ForestView.jsx'
import FrogHoliday from '../examples/FrogHoliday.jsx'
import GiraffePuzzle from '../examples/GiraffePuzzle.jsx'
import GhostTest from '../examples/GhostTest.jsx'
import LlamaSalon from '../examples/LlamaSalon.jsx'
import MonsterDating from '../examples/MonsterDating.jsx'
import PenguinStation from '../examples/PenguinStation.jsx'
import PetRockEmporium from '../examples/PetRockEmporium.jsx'
import RollDieExample from '../examples/RollDieExample.jsx'
import SandwichBuilder from '../examples/SandwichBuilder.jsx'
import SnowmanDresser from '../examples/SnowmanDresser.jsx'
import WitchInbox from '../examples/WitchInbox.jsx'
import WizardTabs from '../examples/WizardTabs.jsx'
import WormLineUp from '../examples/WormLineUp.jsx'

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
    {
      id: 'timing-adjustable',
      sc: '2.2.1',
      title: 'Timing Adjustable',
      level: 'A',
      criterion:
        'For each time limit that is set by the content, at least one of the following is true:',
      criterionList: [
        {
          term: 'Turn off',
          text: 'The user is allowed to turn off the time limit before encountering it; or',
        },
        {
          term: 'Adjust',
          text: 'The user is allowed to adjust the time limit before encountering it over a wide range that is at least ten times the length of the default setting; or',
        },
        {
          term: 'Extend',
          text: 'The user is warned before time expires and given at least 20 seconds to extend the time limit with a simple action (for example, "press the space bar"), and the user is allowed to extend the time limit at least ten times; or',
        },
        {
          term: 'Real-time Exception',
          text: 'The time limit is a required part of a real-time event (for example, an auction), and no alternative to the time limit is possible; or',
        },
        {
          term: 'Essential Exception',
          text: 'The time limit is essential and extending it would invalidate the activity; or',
        },
        {
          term: '20 Hour Exception',
          text: 'The time limit is longer than 20 hours.',
        },
      ],
      description:
        'After you discard your answers, a message with a Restore discarded answers button appears below the buttons. In the failing version the message closes after 8 seconds, and your answers are lost for good. Many people need more time than that to notice the message and reach the button, such as people who read slowly or who use a screen reader, screen magnifier, switch device or voice control.',
      howToTest:
        'Answer some questions and press Discard answers. Then take some time to read the appearing message or to listen to it announced by a screen reader without moving focus to the message or hovering it. In the failing version the message is gone after 8 seconds. In the fixed version it stays until you restore your answers, close the message or press See your verdict. The answers are not saved or sent anywhere.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html',
      note:
        'The most familiar failures of this criterion are session timeouts that log users out or throw away what they have typed without warning them and letting them ask for more time, and pages that reload or move to another page by themselves after a delay. A message that closes by itself is a less obvious case, but the Understanding document counts "the expiration of a window of opportunity for a user to react" as a time limit. This time limit is not needed at all, so the fixed version simply leaves it out. The MUI Snackbar pauses its timer while the mouse pointer or keyboard focus is on it, but that helps only those who reach it in time. Automated tools such as axe do not find this failure.',
      Broken: () => <GhostTest timeLimit />,
      Fixed: () => <GhostTest timeLimit={false} />,
    },
    {
      id: 'pause-stop-hide',
      sc: '2.2.2',
      title: 'Pause, Stop, Hide',
      level: 'A',
      criterion:
        'For moving, blinking, scrolling, or auto-updating information, all of the following are true:',
      criterionList: [
        {
          term: 'Moving, blinking, scrolling',
          text: 'For any moving, blinking or scrolling information that (1) starts automatically, (2) lasts more than five seconds, and (3) is presented in parallel with other content, there is a mechanism for the user to pause, stop, or hide it unless the movement, blinking, or scrolling is part of an activity where it is essential; and',
        },
        {
          term: 'Auto-updating',
          text: 'For any auto-updating information that (1) starts automatically and (2) is presented in parallel with other content, there is a mechanism for the user to pause, stop, or hide it or to control the frequency of the update unless the auto-updating is part of an activity where it is essential.',
        },
      ],
      description:
        "Above the station news, the front page of a penguin weather station shows the day's forecast one time of day at a time and moves on to the next every 6 seconds. The failing version has Previous and Next buttons, but nothing to pause the forecast, and pressing Previous or Next only restarts the 6-second timer. People who read slowly or use a screen magnifier cannot finish reading one forecast before it changes, and people with attention-related disabilities cannot concentrate on the news while the forecast keeps changing. Screen reader users find the text changed under their reading position.",
      howToTest:
        'Press Open the station page and try to read both the forecast and the news under it. In the failing version the forecast keeps changing until it stops by itself after 100 seconds. Press Previous to go back to a time of day you missed: the forecast changes again 6 seconds later. In the fixed version, press Pause forecast. Moving keyboard focus into the forecast or pressing Previous or Next also pauses it until you press Play forecast, and the mouse pointer over it pauses it while the pointer is there. If you use a screen reader, read the forecast in browse mode. In the fixed version, press Next: the forecast pauses and the next time of day is announced while focus stays on the button.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html',
      note:
        'Previous and Next buttons are not a way to pause, stop or hide the forecast. Pausing only while the mouse pointer or keyboard focus is in the forecast would not be enough either, because screen reader users reading in browse mode do not move focus. With reduced motion the forecast changes without fading, but it still changes, so the failing version still fails. Real carousels usually go on forever: this one stops after 100 seconds only to keep this page usable. Automated tools such as axe do not find this failure.',
      screenReaderModes: true,
      Broken: () => <PenguinStation noPause />,
      Fixed: () => <PenguinStation noPause={false} />,
    },
    {
      id: 'three-flashes-or-below-threshold',
      sc: '2.3.1',
      title: 'Three Flashes or Below Threshold',
      level: 'A',
      criterion:
        'Web pages do not contain anything that flashes more than three times in any one second period, or the flash is below the general flash and red flash thresholds.',
      description:
        'A flash is a pair of opposite changes in brightness. Brightness is measured as relative luminance, from 0% for black to 100% for white. It measures the amount of light, but our eyes notice changes in dark tones much more than in light ones, so a change does not have to be very big to count as a flash. A rise and a fall of 10 percentage points each are enough, as long as the darker state is below 80%. Content that flashes more than three times in one second can cause seizures in people with photosensitive epilepsy, even if it is on screen for only a moment. Flashes that are small or change the brightness only a little can stay below the flash thresholds, but flashes that fill a large part of the screen do not. This festival trailer opens with a fast montage of night shots, cut to the beat. The graph and the table show its brightness during the first second. In the failing version, each cut is a white flash transition, a ready-made effect in many video editors: the whole picture turns almost white for a moment between two dark shots, 5 times within that second. In the fixed version, the flash transitions are replaced with plain cuts. One flash is left, where a brightly lit stage comes between two darker shots, and that is within the limit.',
      howToTest:
        'This page shows no real flashing on purpose. Never create flashing content for any purpose, not even to test or demonstrate it: a single viewing can cause a seizure, and this criterion applies to all content on a page, even content that is there only as an example or behind a toggle. Instead, read the graph or the table and count the flashes within any one-second period. The failing version has 5 flashes, the fixed version 1. To check real video and animation, use a photosensitive epilepsy analysis tool, which measures the flashes and their size frame by frame.',
      understandingUrl:
        'https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html',
      note:
        'A warning such as "Contains flashing lights" before a video does not make it conform. The criterion has no exception for content with a warning, a warning is easy to miss, and many people do not know that they are photosensitive until they have a seizure. The content itself must stay within the limits. Reduced motion settings do not help either, because many people at risk have never turned them on. Automated tools such as axe do not find this failure.',
      Broken: () => <FestivalTrailer flashTransitions />,
      Fixed: () => <FestivalTrailer flashTransitions={false} />,
    },
    {
      id: 'bypass-blocks',
      sc: '2.4.1',
      title: 'Bypass Blocks',
      level: 'A',
      criterion:
        'A mechanism is available to bypass blocks of content that are repeated on multiple Web pages.',
      description:
        'Like many online shops, the Pet Rock Emporium shows a long filter panel before the results, with 25 tab stops. Imagine that the same panel appears on every category and results page of the shop, even though this example shows only one. In the failing version there is no way past it: no skip link, and "Results" and the rock names only look like headings, so screen reader users cannot jump to them with heading navigation either. Keyboard users have to tab through every filter on every page before they reach the first rock. That is slow and tiring, and for people who use a switch device, each extra step can take several seconds and a lot of effort.',
      howToTest:
        'Put your mouse aside, move focus to the Failing version button above the example and count how many key presses it takes to reach the first Favorite button. Repeat the same process for the Fixed version. In the failing version it takes 26 presses. In the fixed version, the first Tab press shows a Skip to results link. Press Enter, then Tab once more to reach the first Favorite button. If you use a screen reader, also try jumping to the results by heading in browse mode (the H key in NVDA, JAWS and Orca).',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html',
      note:
        'Strictly, this example alone does not fail 2.4.1 because the criterion covers only blocks that are repeated on multiple pages. On a real shop site with the same panel on every page, it would fail. Any one of these is enough to pass, as long as it leads past the repeated block: a skip link to the content after it, a heading at the start of that content, or landmarks around the block and the content. Automated tools such as axe check only that a page has at least one of these somewhere, for example a single heading or a main landmark. They cannot tell whether any of them leads past the repeated block, so they miss this failure. Headings and landmarks help mainly screen reader users, so a skip link is still worth having for sighted keyboard users. Repeated blocks are often the site navigation, which this website skips with its own Skip to main content link: press Tab once at the top of the page to see it. Text styled to look like a heading but marked up as a paragraph is a very common mistake, and it also fails 1.3.1 Info and Relationships.',
      screenReaderModes: true,
      Broken: () => <PetRockEmporium noBypass />,
      Fixed: () => <PetRockEmporium noBypass={false} />,
    },
    {
      id: 'page-titled',
      sc: '2.4.2',
      title: 'Page Titled',
      level: 'A',
      criterion: 'Web pages have titles that describe topic or purpose.',
      description:
        'None of the four page titles says what the page is about. One is "Vite + React", the default of a new project, and one is "Untitled document", the default of an editor. Two pages are titled with only the name of the site, "The Bristle Workshop". The title is what browser tabs, the history, bookmarks and search results show, and it is the first thing a screen reader announces when a page opens. With titles like these, nobody can find the right page without opening them one by one. That costs extra effort especially for screen reader users, who have to start reading a page to learn what it is, and for people with memory or attention difficulties, who have to remember which tab was which.',
      howToTest:
        'Try to find the broom repair page from the tab names alone. In the failing version no tab name tells you which page is which, and two tabs sound the same. In the fixed version, the tab names describe the content of each page.With a screen reader, move through the tabs with the arrow keys and select one with Enter. You can also open the pages in new tabs to see how they look in the browser.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html',
      note:
        'This criterion concerns the whole page, so each page is a separate small document, shown here in a frame below mock browser tabs. Strictly, a framed document is part of the page around it, so this website does not fail 2.4.2. A page opened in a new tab is a real page with a failing title. Good titles start with what is specific to the page and end with the site name, so that they can still be told apart when a narrow tab cuts them off. In single-page applications, the title also has to be updated when the view changes.',
      screenReaderModes: false,
      Broken: () => <WizardTabs broken />,
      Fixed: () => <WizardTabs broken={false} />,
    },
    {
      id: 'focus-order',
      sc: '2.4.3',
      title: 'Focus Order',
      level: 'A',
      criterion:
        'If a Web page can be navigated sequentially and the navigation sequences affect meaning or operation, focusable components receive focus in an order that preserves meaning and operability.',
      description:
        'The "Choose a hat" button opens a list of hats below it. In the failing version the list is an MUI Popper, which only places content on the screen. It is added at the end of the page in the code, and focus stays on the button. The next press of Tab leaves the example and goes to the success criterion button below it, and the hats come only after everything else on the page. Keyboard and screen reader users cannot find the hats where they expect them. When a hat is chosen, the list closes and focus is lost instead of returning to the button. Mouse users notice nothing wrong.',
      howToTest:
        'Using only the keyboard, move to "Choose a hat", press Enter, and try to reach the hats. In the failing version Tab moves past the hats, out of the example. In the fixed version focus moves to the selected hat: move between the hats with the arrow keys and choose one with Enter, or close the list with Escape, and focus returns to the button.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html',
      note:
        'MUI Popover, Menu and Dialog move focus into the content that opens and return it when the content closes. Popper does neither, so with Popper the developer has to manage focus. Another common way to fail this criterion is a positive tabIndex. Elements with a positive tabIndex come first in the focus order of the whole page, before everything without one, so numbering a few fields to fix their order usually breaks the order of everything else. Usually the best approach is to put the elements in the right order in the code instead, and use only tabIndex 0 or -1.',
      Broken: () => <SnowmanDresser broken />,
      Fixed: () => <SnowmanDresser broken={false} />,
    },
    {
      id: 'link-purpose-in-context',
      sc: '2.4.4',
      title: 'Link Purpose (In Context)',
      level: 'A',
      criterion:
        'The purpose of each link can be determined from the link text alone or from the link text together with its programmatically determined link context, except where the purpose of the link would be ambiguous to users in general.',
      description:
        'Each monster on this dating app has a card with an introduction and a "Read more" link to the profile details. On screen it is clear which card a link belongs to, but in the failing version nothing in the code says so: the link is not in the same paragraph, list item or table cell as the monster\'s name, and no heading before it names the monster. Screen reader users who move from link to link, or open a list of all links, hear "Read more" three times and cannot tell which is which. They have to go back and read the text around each link, and so do people who cannot see much of the card at once, for example when using a screen magnifier.',
      howToTest:
        'Move through the example with the Tab key while using a screen reader, or check the names of the links in the accessibility tree of the browser\'s developer tools. In the failing version the three profile links are all called "Read more". In the fixed version each one also names the monster.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html',
      note:
        'For level AA, context is enough: "Read more" would pass with a heading that names the monster before each link, or with a list item holding both the name and the link. The fixed version goes further and follows best practice: the link text makes sense on its own, which level AAA asks for in 2.4.9 Link Purpose (Link Only). In the failing version only the layout shows which parts belong to the same card, which can also be seen as a failure of 1.3.1 Info and Relationships. The fixed version marks up the cards as a list.',
      Broken: () => <MonsterDating vague />,
      Fixed: () => <MonsterDating vague={false} />,
    },
    {
      id: 'multiple-ways',
      sc: '2.4.5',
      title: 'Multiple Ways',
      level: 'AA',
      criterion:
        'More than one way is available to locate a Web page within a set of Web pages except where the Web Page is the result of, or a step in, a process.',
      description:
        'This department store has a page for each product. In the failing version the only way to reach one is to choose a category and then the product. If you guess a different category from the one the store chose, you have to try them one by one and read through their products. That is slow and tiring for keyboard and switch device users and for people who use a screen reader or screen magnifier, and it can be too much for people with memory or attention difficulties. Another way to find pages, such as a search, lets each person use the one that suits them.',
      howToTest:
        'Find a ball in the store. In the failing version you have to guess its category. In the fixed version you can also type "ball" in the search field and press Enter.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/multiple-ways.html',
      note:
        'The ball is under Pets, although Toys and Outdoors are just as good guesses. Better category names would not fix the failure: any grouping will surprise someone. A search is only one option for the second way. Pages that are steps in a process, such as a checkout, are exempt. This criterion concerns a set of web pages, and the pages here are only views inside the example, so strictly this does not fail 2.4.5, but a real website built like this would fail. Automated tools such as axe do not find this failure.',
      Broken: () => <DepartmentStore search={false} />,
      Fixed: () => <DepartmentStore search />,
    },
    {
      id: 'headings-and-labels',
      sc: '2.4.6',
      title: 'Headings and Labels',
      level: 'AA',
      criterion: 'Headings and labels describe topic or purpose.',
      description:
        'This museum page has playful headings and a ticket price calculator. In the failing version the headings do not say what their sections are about, and both fields of the calculator ask "How many?" next to a big or a small dinosaur, without saying that they mean adults and children. Everyone has to read or guess their way through. It is hardest for screen reader users who jump from heading to heading or from field to field, and for people with cognitive or learning disabilities.',
      howToTest:
        'Using only the headings, try to find out when the museum is open and where you can eat. Then calculate the price for two adults and one child. With a screen reader, list the headings or move through them, and move to the fields with the Tab key.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html',
      note:
        'The headings are real headings and the fields are properly labelled in both versions: only the wording fails. In the failing version the dinosaurs carry information, so they have text alternatives. In the fixed version the label text says it all, so they are decorative and hidden from screen readers. Missing headings or labels would be failures of other criteria, such as 1.3.1 Info and Relationships or 3.3.2 Labels or Instructions. Automated tools cannot judge whether a heading or label is descriptive.',
      Broken: () => <DinosaurMuseum vague />,
      Fixed: () => <DinosaurMuseum vague={false} />,
    },
    {
      id: 'focus-visible',
      sc: '2.4.7',
      title: 'Focus Visible',
      level: 'AA',
      criterion:
        'Any keyboard operable user interface has a mode of operation where the keyboard focus indicator is visible.',
      description:
        "This memory game can be played with a keyboard, but in the failing version you cannot see where you are. The cards have no focus indicator, because their outline was removed with CSS, often done when a designer dislikes the ring. The 12 cards switch relies on MUI's default indicator, a soft ripple in the color of the switch's knob: when the switch is off, that is white on a white page. Sighted people who use a keyboard or a switch device cannot tell which card or control Enter or Space will act on, so they have to guess.",
      howToTest:
        'Put your mouse aside. Move with Tab and Shift+Tab, turn cards with Enter or Space, and toggle the switch with Space. Try to turn over a particular card, such as the second one in the bottom row. In the failing version you cannot see which card has focus, and the focus almost disappears on the switch. The New game button keeps its focus ring in both versions for comparison.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html',
      note:
        "The ripple of a switch that is on is a faint purple, which may be enough for this criterion, because level AA does not say how strong the indicator has to be. It is still hard to see, and with reduced motion this website hides ripples altogether. MUI components do not all have a clear focus indicator by default, so each one needs to be checked with a keyboard. Browsers draw a focus indicator of their own on plain HTML links, buttons and form fields, but most MUI controls remove or hide it and rely on their own styles. A correctly styled indicator can also be hidden by something around it: a container with overflow: hidden, often used to round the corners of a card, cuts off an outline drawn outside an element that fills it. The fixed version uses the focus ring of this website's theme. Automated tools such as axe do not find this failure.",
      Broken: () => <FlowerMemory broken />,
      Fixed: () => <FlowerMemory broken={false} />,
    },
    {
      id: 'focus-not-obscured-minimum',
      sc: '2.4.11',
      title: 'Focus Not Obscured (Minimum)',
      level: 'AA',
      criterion:
        'When a user interface component receives keyboard focus, the component is not entirely hidden due to author-created content.',
      description:
        'In this sandwich builder the two slices of bread stay in place at the top and bottom while the fillings scroll between them. In the failing version, keyboard focus moves behind the bread: the browser sees that the focused checkbox is inside the scrolling area and does not scroll, although the checkbox is completely covered. Sighted people who use a keyboard or a switch device cannot see where they are or what Space will tick. Sticky headers, footers and cookie banners cause the same problem on many websites.',
      howToTest:
        'Put your mouse aside. Move into the sandwich with Tab, keep pressing Tab down the fillings and then go back up with Shift+Tab. In the failing version focus keeps disappearing behind the bread in both directions. In the fixed version the list scrolls so that the focused filling is always between the slices.',
      understandingUrl:
        'https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html',
      note:
        'The fix is the CSS property scroll-padding on the scrolling element, here as tall as the slices. When the whole page scrolls under a sticky header, set it on the html element. Level AA asks only that the focused component is not entirely hidden, so a checkbox that is partly behind the bread would pass. Level AAA asks that no part of it is hidden, in 2.4.12 Focus Not Obscured (Enhanced). Automated tools such as axe do not find this failure.',
      Broken: () => <SandwichBuilder obscured />,
      Fixed: () => <SandwichBuilder obscured={false} />,
    },
    {
      id: 'pointer-gestures',
      sc: '2.5.1',
      title: 'Pointer Gestures',
      level: 'A',
      criterion:
        'All functionality that uses multipoint or path-based gestures for operation can be operated with a single pointer without a path-based gesture, unless a multipoint or path-based gesture is essential.',
      description:
        'In the failing version of this frog photo carousel, a mouse or touch screen user can change the photo only by swiping. There is nothing to click or tap. A swipe is a path-based gesture: the direction of the movement matters, not only where it starts and ends. That can be difficult or impossible for people who use a head pointer, eye gaze or a mouth stick, or who have tremor or other limits in hand movement. The photos can also be changed with the arrow keys to meet criterion 2.1.1 Keyboard, but that does not help someone who only has a pointer.',
      howToTest:
        'Use a mouse or a touch screen. Try to see all the photos by only clicking or tapping, without dragging or swiping. In the failing version you cannot get past the first photo without swiping the photo sideways (with a mouse, hold the button down and drag). In the fixed version the Previous photo and Next photo buttons do the same with a single click or tap.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html',
      note:
        'A gesture in which only the start and end points matter, such as dragging an item to a new place, belongs to 2.5.7 Dragging Movements instead. Gestures that the browser provides itself, such as scrolling the page or pinching to zoom it, are not covered. Automated tools such as axe do not find this failure.',
      screenReaderModes: false,
      Broken: () => <FrogHoliday swipeOnly />,
      Fixed: () => <FrogHoliday swipeOnly={false} />,
    },
    {
      id: 'pointer-cancellation',
      sc: '2.5.2',
      title: 'Pointer Cancellation',
      level: 'A',
      criterion:
        'For functionality that can be operated using a single pointer, at least one of the following is true:',
      criterionList: [
        {
          term: 'No Down-Event',
          text: 'The down-event of the pointer is not used to execute any part of the function;',
        },
        {
          term: 'Abort or Undo',
          text: 'Completion of the function is on the up-event, and a mechanism is available to abort the function before completion or to undo the function after completion;',
        },
        {
          term: 'Up Reversal',
          text: 'The up-event reverses any outcome of the preceding down-event;',
        },
        { term: 'Essential', text: 'Completing the function on the down-event is essential.' },
      ],
      description:
        'In the failing version of this llama hair salon, a tuft of wool is cut off as soon as a mouse button or a finger goes down on it. You cannot slide away to call it off, and a snip cannot be undone because hair does not grow back. The "Peek at hint" button has the same kind of problem: pressing it shows the hint, but releasing it does not hide it again, so an accidental press spoils the puzzle. This affects people who often touch the wrong thing, for example because of tremor, limited dexterity or low vision, and anyone who starts to scroll a touch screen with a finger on a tuft.',
      howToTest:
        'Use a mouse or a touch screen. Press on a tuft, slide off it while still holding, and release. Then do the same with "Peek at hint". In the failing version the tuft is gone and the hint stays visible. In the fixed version the tuft stays and the hint is hidden. On a touch screen, also try scrolling the page with your finger starting on a tuft. On a touchpad, press the pad down until it clicks. A tap sends the press and release together.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation.html',
      note:
        'The two fixes meet different conditions. A tuft is cut by the click event, which happens only when the press is released on the same tuft (No Down-Event). The hint still appears on the press, but the release takes it away (Up Reversal). The criterion is about pointers only: in both versions a keyboard press works as usual. Automated tools such as axe do not find this failure.',
      Broken: () => <LlamaSalon onPress />,
      Fixed: () => <LlamaSalon onPress={false} />,
    },
    {
      id: 'label-in-name',
      sc: '2.5.3',
      title: 'Label in Name',
      level: 'A',
      criterion:
        'For user interface components with labels that include text or images of text, the name contains the text that is presented visually.',
      description:
        'In the failing version of this gummy worm puzzle, the buttons show "Move up" and "Move down", but their accessible names are like "Move Alfie up" and "Move Alfie down". The worm\'s name splits the visible text in two. People who use voice control say what they see, such as "click Move up", so the software may not find the button. People who both see the screen and use a screen reader also hear something different from what they read.',
      howToTest:
        'Use the pretend voice control below the worms: finish the command to read "Click Move down" and press Enter. In the failing version nothing matches. In the fixed version the matching buttons get numbers, and "Click 1" presses the first of them. With voice control software, try saying "click Move up". With a screen reader, move to a button and compare what you hear with what you see.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html',
      note:
        'Having the visible label at the start of the name is best practice, but it is not strictly required: the criterion only asks that the name contains the text. Some voice control programs are more forgiving than the pretend one here, but you cannot count on it.',
      Broken: () => <WormLineUp broken />,
      Fixed: () => <WormLineUp broken={false} />,
    },
    {
      id: 'motion-actuation',
      sc: '2.5.4',
      title: 'Motion Actuation',
      level: 'A',
      criterion:
        'Functionality that can be operated by device motion or user motion can also be operated by user interface components and responding to the motion can be disabled to prevent accidental actuation, except when:',
      criterionList: [
        {
          term: 'Supported Interface',
          text: 'The motion is used to operate functionality through an accessibility supported interface;',
        },
        {
          term: 'Essential',
          text: 'The motion is essential for the function and doing so would invalidate the activity.',
        },
      ],
      description:
        'This forest is wider than the picture, and you look around it by turning your phone, as if the screen were a window. In the failing version turning the device is the only way to look around, and it cannot be turned off. People whose phone is mounted on a wheelchair, or who cannot move it in a controlled way, never see the animals. People who turn around while holding the phone, or ride in a bus that turns a corner, may change the view by accident, and so may people with involuntary movements.',
      howToTest:
        'Open this page on a phone, hold it upright and turn it to the left and right. On a computer, you can use Chrome DevTools: Press the three dots (Customize and control DevTools), select More tools and then Sensors under it. For orientation, select Custom orientation, keep beta at 90 and change gamma to 30 (left), 0 and -30 (right). In the failing version there is no other way to change the view. In the fixed version use the buttons, and turn "Motion controls" off to keep the view still.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/motion-actuation.html',
      note:
        'Without sensors, as on most desktop computers, nothing happens in the failing version. It also fails 2.1.1 Keyboard, because there is nothing to operate with a keyboard. Sensors work only on pages loaded over HTTPS or from localhost, and the site has to have permission to use them.',
      Broken: () => <ForestView broken />,
      Fixed: () => <ForestView broken={false} />,
    },
    {
      id: 'dragging-movements',
      sc: '2.5.7',
      title: 'Dragging Movements',
      level: 'AA',
      criterion:
        'All functionality that uses a dragging movement for operation can be achieved by a single pointer without dragging, unless dragging is essential or the functionality is determined by the user agent and not modified by the author.',
      description:
        'In the failing version of this picture puzzle, a mouse or touch screen user can move a strip only by dragging it. Dragging means pressing down, holding while moving to the right place, and then releasing. That can be difficult or impossible for people who use a head pointer, eye gaze or a trackball, or who have tremor or other limits in hand movement. The strips can also be moved with the arrow keys to meet criterion 2.1.1 Keyboard, but that does not help someone who only has a pointer.',
      howToTest:
        'Use a mouse or a touch screen. Try to finish the picture by only clicking or tapping, without dragging. In the failing version nothing moves. In the fixed version the up and down buttons next to each strip move it with a single click or tap. With a screen reader, read the description of each strip and solve the puzzle from the clues.',
      understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html',
      note:
        'Keyboard support is not enough for this criterion, because not every pointer user can use a keyboard. The buttons do not replace dragging, which still works in the fixed version.',
      screenReaderModes: true,
      Broken: () => <GiraffePuzzle broken />,
      Fixed: () => <GiraffePuzzle broken={false} />,
    },
  ],
}

export default operable
