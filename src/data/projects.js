// The channels on the TV. One entry per project.
// To add a project later, add one more object to this list. Nothing else needs changing.
//
//   kind:      'solo' or 'group'. Group projects show a "My role" block and a
//              "Group collaboration" stamp. Solo projects show a "Solo production" stamp.
//   platform:  'web' shows one wide screenshot (1600 x 1000).
//              'mobile' shows up to three phone screenshots side by side (portrait, unframed).
//   screens:   a list of { src, alt }. src: null shows a placeholder box until the
//              real screenshot exists. Real ones are imported from src/assets/projects/.
//   highlights: a list of { title, text }. Lead with what the app DOES, not how it is built.
//   links:     any of github, live, caseStudy. Missing links simply do not appear.

export const pad = (number) => String(number).padStart(2, '0')

const webShots = (title) => [
    { src: null, alt: `${title}: screenshot one` },
    { src: null, alt: `${title}: screenshot two` },
    { src: null, alt: `${title}: screenshot three` },
]

const phoneShots = (title) => [
    { src: null, alt: `${title}: phone screenshot one` },
    { src: null, alt: `${title}: phone screenshot two` },
    { src: null, alt: `${title}: phone screenshot three` },
]

const placeholder = (channel, title, kind, platform) => ({
    id: `channel-${pad(channel)}`,
    channel,
    title,
    kind,
    platform,
    year: '20XX',
    client: null,
    pitch: 'One line about this project goes here.',
    synopsis:
        'A short paragraph about what this project is, who it is for and what problem it solves will go here once we lock this channel.',
    role: kind === 'group' ? 'What I personally built in this team project will go here.' : null,
    highlights: [
        { title: 'First highlight.', text: 'A sentence about a feature goes here.' },
        { title: 'Second highlight.', text: 'A sentence about a feature goes here.' },
        { title: 'Third highlight.', text: 'A sentence about a feature goes here.' },
    ],
    tech: ['Tech', 'Tags', 'Here'],
    links: {},
    screens: platform === 'mobile' ? phoneShots(title) : webShots(title),
})

export const projects = [
    {
        id: 'apollo',
        channel: 1,
        title: 'Apollo Secondary Digital Platform',
        kind: 'group',
        platform: 'web',
        year: '2026',
        client: 'Apollo Secondary School',
        pitch: 'A digital home for a school that ran on paper.',
        synopsis:
            'A real-client platform for a community school that shared notices, timetables and past papers on printed sheets. A public, mobile-first Student Portal lets learners and parents find everything without an account, while a secure Staff Portal lets nominated staff publish and manage it.',
        // DRAFT: wording taken from Tristen's own contributions note. To be confirmed.
        role: 'I built the Staff Portal end to end: the views and navigation, the controller workflows and the database work on Azure. That covers managing users, assigning roles, controlling account status and handling educational resources. I also designed the UI/UX of the Student Portal and helped shape the features the system needed.',
        highlights: [
            {
                title: 'Two portals, one system.',
                text: 'A public, mobile-first Student Portal for learners and parents, and a secure Staff Portal for the people who run the school.',
            },
            {
                title: 'No account for learners.',
                text: 'Notices, timetables, past papers, courses, the gallery, the map and contact details are open to everyone. Only staff sign in.',
            },
            {
                title: 'Notifications that find the right grade.',
                text: 'The site installs like an app, and push messages go only to the grades they are meant for.',
            },
            {
                title: 'Tools for staff and administrators.',
                text: 'Administrators manage users, roles and account status. Staff publish notices and resources, and every item is attributed and dated.',
            },
        ],
        tech: [
            'ASP.NET Core MVC',
            'Entity Framework Core',
            'SQL Server',
            'ASP.NET Core Identity',
            'Azure',
            'Firebase Cloud Messaging',
            'Bootstrap 5',
            'GitHub Actions',
        ],
        links: {},
        screens: webShots('Apollo Secondary Digital Platform'),
    },
    {
        id: 'hustlehub',
        channel: 2,
        title: 'HustleHub+',
        kind: 'group',
        platform: 'web',
        year: '2026',
        client: null,
        pitch: 'A freelance marketplace that handles bookings, deposits and payouts end to end.',
        synopsis:
            'A full-stack freelance marketplace where clients book gigs, freelancers deliver them and an administrator keeps watch over it all. Deposits, final payments and cancellations are tracked as a booking moves through its life. Built by a team on the MERN stack, with security and testing as core requirements from the start.',
        role: 'I planned and designed the system. I turned the business requirements into an architecture, mapped the logic and flow of each role, and worked out what the app needed and how its parts fit together. I designed most of the UI/UX pages, then built the marketplace logic: gigs, bookings and transactions, including the deposit, completion and cancellation rules and the ownership rules that decide who may change what, and how each request travels from a user\u2019s role through the controller and service layers to the database and back.',
        highlights: [
            {
                title: 'Three roles, three journeys.',
                text: 'Clients browse and book, freelancers list gigs and manage the work, and an administrator oversees the platform. Each role can only touch what belongs to it, so a freelancer can only change their own gigs.',
            },
            {
                title: 'Bookings that handle the money.',
                text: 'A booking records its deposit straight away. Completing it on or after the service date releases the remainder, and cancelling keeps the deposit. Amounts always come from the gig, never from the request.',
            },
            {
                title: 'A clear life for every booking.',
                text: 'Each one moves from confirmed to completed or cancelled, with status filters and a progress timeline so clients and freelancers always know where things stand.',
            },
            {
                title: 'Gigs you can retire safely.',
                text: 'Freelancers can create, edit and remove gigs. A removed gig leaves the marketplace, but the bookings already made on it are untouched.',
            },
            {
                title: 'One place for every rule.',
                text: 'Requests pass from routes to controllers to services to the database, so the marketplace rules live in one layer instead of being scattered across screens.',
            },
        ],
        tech: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'REST API', 'Docker'],
        links: {},
        screens: webShots('HustleHub+'),
    },
    {
        id: 'fithub',
        channel: 3,
        title: 'FitHub',
        kind: 'group',
        platform: 'mobile',
        year: '2026',
        client: null,
        pitch: 'A simple calorie counter, reimagined as a companion that guides you to your goal.',
        synopsis:
            'An Android app that began as a calorie-counter brief and became a full health companion. You set a goal, and FitHub works out your daily targets, tracks your food and your workouts, shows how you are progressing and rewards you for staying consistent.',
        role: 'The brief was a simple calorie counter. I decided it should be far more, and I owned the system design that made it happen. I mapped every feature, flow and gap, so the app became a thought-out system and not a list of requirements, and I set the architecture the team built on. I wireframed it in Figma and designed the UI/UX for every screen, along with the app\u2019s identity and branding, and I built some of the screens myself. I also helped write the guidance my teammates used to turn the system into code.',
        highlights: [
            {
                title: 'Targets built around you.',
                text: 'Set a goal and the app calculates your daily calories and macros with the Mifflin-St Jeor equation, then divides your energy between breakfast, lunch and the other meals, along with how much you should burn. Every target can be customised.',
            },
            {
                title: 'Food logging that keeps up.',
                text: 'Search or browse foods, or scan a barcode with the camera. Adjust the portion, and see your totals by meal and by day. Foods you have looked up stay available even when you are offline.',
            },
            {
                title: 'Workouts as a second pillar.',
                text: 'Set workout goals, then pick a plan from the app or build your own, choosing the exercises and the reps. Run live sessions with pause and resume, and review your history in an overview of its own, just like nutrition.',
            },
            {
                title: 'Your progress in one place.',
                text: 'Weight checkpoints and a weight goal, charts for nutrition and workouts, a progress photo gallery and reminders for your next check-in, all tied back to the targets you set.',
            },
            {
                title: 'Built to keep you coming back.',
                text: 'Daily streaks, weekly challenges, achievements to unlock and a reward balance to claim from.',
            },
            {
                title: 'Made for real life.',
                text: 'Changes are saved on the device and sync when the connection returns. The app speaks English, isiZulu and Afrikaans.',
            },
        ],
        tech: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Firebase', 'RoomDB', 'Node.js', 'Figma'],
        links: {},
        screens: phoneShots('FitHub'),
    },
    placeholder(4, 'Project Four', 'solo', 'web'),
    placeholder(5, 'Project Five', 'solo', 'mobile'),
    placeholder(6, 'Project Six', 'group', 'web'),
    placeholder(7, 'Project Seven', 'solo', 'web'),
]