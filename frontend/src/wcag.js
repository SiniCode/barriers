// Attribution for the success criterion texts quoted from WCAG 2.2, as the W3C document
// license requires on every copy: a link to the original document, its copyright notice and
// its status. The full license is in THIRD_PARTY_LICENSES.md.
export const wcag = {
  title: 'Web Content Accessibility Guidelines (WCAG) 2.2',
  url: 'https://www.w3.org/TR/WCAG22/',
  status: 'W3C Recommendation',
  // The notice as it appears at the top of the WCAG 2.2 document
  copyright: 'Copyright © 2020-2024 World Wide Web Consortium.',
  licenseUrl: 'https://www.w3.org/copyright/document-license-2023/',
}

// The criterion's anchor in WCAG 2.2 is the same as the last part of its Understanding URL,
// e.g. .../Understanding/keyboard.html -> https://www.w3.org/TR/WCAG22/#keyboard
export const criterionUrl = (understandingUrl) =>
  `${wcag.url}#${understandingUrl.split('/').pop().replace('.html', '')}`
