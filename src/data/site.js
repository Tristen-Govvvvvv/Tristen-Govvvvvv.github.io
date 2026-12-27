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

    // About section. The copy is refined from Tristen's own notes.
    // aboutPortrait stays null until the headshot exists (then import it, like the hero characters).
    aboutLead:
        'I\u2019ve always seen everyday life as systems and workflows. Coding is where that way of thinking turns into something people can actually use.',
    aboutBody: [
        'It shows in how I plan. I don\u2019t stop at the obvious version of an idea. I map the whole system first: the architecture, the flow, the logic and the features that make it worth using, always with a clear view of how it will really be built. I\u2019m comfortable across the full stack, from databases and APIs through to the interface, and that grounding keeps my ideas realistic.',
        'My lean is toward the front end and UI/UX, because a sound system still has to be easy and enjoyable to use. Plenty of products share the same features. People stay with the ones that feel good and have some character they connect with. I design for ordinary users, not just other developers, and I keep the balance honest: great design on weak logic is as bad as the reverse.',
        'That balance matters in the current market. A lot of software and a lot of brands have gone flat and corporate. Think of a brand built on clowns, circuses and childhood wonder that now looks like an accounting firm. Users end up feeling like numbers in a machine, and trust and loyalty fade with it. I believe the developers who can build the logic and still bring colour and a human feel back are the ones the industry needs, and that is who I want to be.',
    ],
    aboutPortrait: null,
    aboutFacts: [
        { label: 'Based in', value: 'Durban, South Africa (open to relocating)' },
        { label: 'Studied', value: 'Bachelor of Computer & Information Sciences, Application Development' },
        { label: 'School', value: 'IIE Emeris, Westville campus' },
        { label: 'Result', value: '86% average, 19 of 24 distinctions' },
        { label: 'Looking for', value: 'Internships, graduate programmes and junior roles' },
        { label: 'In future', value: 'Hoping to learn Blender, Unreal Engine and digital drawing tools' },
    ],
    aboutTools: [
        'C#', 'Java', 'Kotlin', 'SQL Server', 'JavaScript', 'HTML / CSS', 'React',
        'ASP.NET Core', 'Figma', 'Photoshop', 'Canva', 'Git / GitHub', 'Azure', 'Docker (basic)',
    ],

    // The CV file will live in the "public" folder, so this address works once it is added.
    cvUrl: '/Tristen-CV.pdf',
}