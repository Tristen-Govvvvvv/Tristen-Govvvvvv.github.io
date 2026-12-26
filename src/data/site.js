// Site-wide content that more than one component needs.
// Change text here and it updates everywhere.

import ghostUrl from '../assets/hero/ghost.webp'
import moonUrl from '../assets/hero/moon.webp'
import skeletonUrl from '../assets/hero/skeleton.webp'
import catUrl from '../assets/hero/cat.webp'
import heartUrl from '../assets/hero/heart.webp'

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
    // size is its width as a percentage of the portal.
    // delay staggers the gentle floating so they never move in sync.
    heroCharacters: [
        { id: 'ghost', label: 'Ghost', src: ghostUrl, x: 37, y: 30, size: 19, rotate: 0, delay: 0 },
        { id: 'moon', label: 'Moon', src: moonUrl, x: 42, y: 56, size: 17, rotate: 0, delay: 1.6 },
        { id: 'skeleton', label: 'Skeleton', src: skeletonUrl, x: 35, y: 75, size: 16, rotate: 0, delay: 2.8 },
        { id: 'cat', label: 'Cat', src: catUrl, x: 76, y: 28, size: 18, rotate: 0, delay: 0.8 },
        { id: 'heart', label: 'Heart', src: heartUrl, x: 76, y: 73, size: 17, rotate: 0, delay: 2.1 },
    ],

    // The CV file will live in the "public" folder, so this address works once it is added.
    cvUrl: '/Tristen-CV.pdf',
}