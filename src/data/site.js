// Site-wide content that more than one component needs.
// Change text here and it updates everywhere.

export const siteData = {
    name: 'Tristen',

    // The links shown in the navigation bar. "id" must match a section's id.
    navLinks: [
        { label: 'Work', id: 'work' },
        { label: 'About', id: 'about' },
        { label: 'Contact', id: 'contact' },
    ],

    // Hero. The headline is a placeholder until we choose the final line together.
    heroLabel: 'Independent creative / developer',
    heroHeadline: 'Creativity is just logic in a costume.',
    heroTitle: 'Software Developer with a Designer\u2019s Eye',
    heroIntro:
        'I bring creativity and logic together to design and develop thoughtful digital experiences.',

    // The small characters that float out of the hero portal.
    // x and y are the centre of each one, as a percentage of the portal (0 to 100).
    // size is its width as a percentage of the portal. src stays null until the artwork exists.
    heroCharacters: [
        { id: 'hand', label: 'Reaching hand', src: null, x: 37, y: 27, size: 15, rotate: -10, delay: 0 },
        { id: 'peeper', label: 'Peeper', src: null, x: 36, y: 70, size: 13, rotate: 6, delay: 1.2 },
        { id: 'inkling', label: 'Inkling', src: null, x: 73, y: 14, size: 14, rotate: 5, delay: 2.4 },
        { id: 'pencil', label: 'Pencil', src: null, x: 80, y: 76, size: 13, rotate: 28, delay: 0.6 },
        { id: 'pointer', label: 'Pointer', src: null, x: 57, y: 86, size: 9, rotate: -8, delay: 1.8 },
    ],

    // The CV file will live in the "public" folder, so this address works once it is added.
    cvUrl: '/Tristen-CV.pdf',
}