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

    // The CV file will live in the "public" folder, so this address works once it is added.
    cvUrl: '/Tristen-CV.pdf',
}