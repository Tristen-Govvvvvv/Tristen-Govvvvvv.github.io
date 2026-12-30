// The channels on the TV. One entry per project.
// To add a project later, add one more object to this list. Nothing else needs changing.
//
//   kind:      'solo' or 'group'. Group projects show a "My role" block and a
//              "Group collaboration" stamp. Solo projects show a "Solo production" stamp.
//   platform:  'web' or 'desktop' show one wide screenshot (1600 x 1000).
//              'mobile' shows up to three phone screenshots side by side (portrait, unframed).
//   screens:   a list of { src, alt }. src: null shows a placeholder box until the
//              real screenshot exists. Real ones are imported from src/assets/projects/.
//   highlights: a list of { title, text }. Lead with what the app DOES, not how it is built.
//   draft:     true hides a channel from the TV. Placeholders are drafts, so empty slots never show.
//              To add a project, replace a placeholder with a real entry (no draft line), or add a new one.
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
    draft: true,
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

const allProjects = [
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
        tech: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Firebase', 'Room', 'Node.js', 'Figma'],
        links: {},
        screens: phoneShots('FitHub'),
    },
    {
        id: 'techmove',
        channel: 4,
        title: 'TechMove GLMS',
        kind: 'solo',
        platform: 'web',
        year: '2026',
        client: null,
        pitch: 'A logistics system with live currency conversion and rules that enforce themselves.',
        synopsis:
            'A Global Logistics Management System built to replace a legacy system that caused duplicate data, missing invoices and slow workflows. It manages clients, contracts and service requests, with live currency conversion for the finances. It started as one ASP.NET Core MVC app, then was split into an API and a front end, containerised with Docker and tested automatically. It was my first experience working with APIs and with Firebase Authentication.',
        role: null,
        highlights: [
            {
                title: 'Contracts from signing to termination.',
                text: 'Create, track and end contracts, attach the signed PDF agreement and download it again whenever it is needed, and search by date range and status. Clients who still have contracts cannot be deleted.',
            },
            {
                title: 'Service requests that check themselves.',
                text: 'Before anything is saved, a request must pass four checks: the contract exists, is active, has not expired and is not on hold. If one fails, you are told exactly why. This is the Chain of Responsibility pattern.',
            },
            {
                title: 'Live currency conversion.',
                text: 'Type a dollar amount and watch the rand equivalent update as you type. It uses a live exchange rate, falls back to the last good rate if the service is down, and stores both amounts and the exact rate used, so there is always an audit trail. This is the Strategy pattern.',
            },
            {
                title: 'Changes that ripple on their own.',
                text: 'When a contract changes status, the change is logged and every pending service request on that contract is blocked automatically. This is the Observer pattern.',
            },
            {
                title: 'Split, containerised and tested.',
                text: 'An API and a separate front end talk through secured requests. Docker Compose starts the whole system with one command, 38 automated tests run on every push, and a pipeline builds the images and checks they start.',
            },
        ],
        tech: [
            'ASP.NET Core MVC',
            'ASP.NET Core Web API',
            'Entity Framework Core',
            'SQL Server',
            'Firebase Authentication',
            'JWT',
            'Docker',
            'GitHub Actions',
            'xUnit',
        ],
        links: {},
        screens: webShots('TechMove GLMS'),
    },
    {
        id: 'abc-retail',
        channel: 5,
        title: 'ABC Retail',
        kind: 'solo',
        platform: 'web',
        year: '2025',
        client: null,
        pitch: 'An online store rebuilt around Azure\u2019s cloud services.',
        synopsis:
            'A cloud-based retail platform that pairs a customer shopping experience with admin management, built to show how each Azure service suits a different kind of data. It answers a brief about a retailer struggling with peak-season load, slow product images and unreliable messaging. Built in C# on ASP.NET Core MVC.',
        role: null,
        highlights: [
            {
                title: 'A complete shopping experience.',
                text: 'Customers register, sign in, browse products with their images, fill a cart, change quantities, check out and track their orders.',
            },
            {
                title: 'Admin tools behind a role.',
                text: 'Administrators manage customers, products and orders, and move orders through their statuses. Access is controlled by roles on cookie-based sessions.',
            },
            {
                title: 'The right Azure service for each job.',
                text: 'Customers, products and orders sit in Table Storage. Product images go to Blob Storage and are linked to their products. Transaction messages go through Queue Storage, business documents live in Azure Files, and accounts and roles are held in Azure SQL.',
            },
            {
                title: 'Serverless in the middle.',
                text: 'Four HTTP-triggered Azure Functions handle the work against tables, blobs, queues and files. The web app calls them over HTTP, so the storage work stays outside the main application.',
            },
            {
                title: 'Cloud-ready, not cloud-dependent.',
                text: 'I deployed it to Azure App Service during the module and know the process end to end. It now runs locally against the Azurite storage emulator, and pointing it back at real Azure is a configuration change.',
            },
        ],
        tech: [
            'C#',
            'ASP.NET Core MVC',
            'Azure Functions',
            'Table Storage',
            'Blob Storage',
            'Queue Storage',
            'Azure Files',
            'Azure SQL',
            'Azure App Service',
            'Azurite',
            'Bootstrap',
        ],
        links: {},
        screens: webShots('ABC Retail'),
    },
    {
        id: 'budgie',
        channel: 6,
        title: 'Budgie',
        kind: 'group',
        platform: 'mobile',
        year: '2026',
        client: null,
        pitch: 'A budgeting app you actually want to open.',
        synopsis:
            'A mobile budgeting app that turns tracking your money into a habit you want to keep. Live dashboards, a chatbot that logs spending from plain sentences, automated bills and a rewards system sit together in one app, with everything in rand and synced through the cloud across your devices.',
        role: 'I designed the UI/UX of every page myself. I also mapped the architecture, logic and flow, so Budgie became a thought-out system and not a set of requirements and business rules. I went beyond the brief and designed it around what would make a budgeting app worth using, from the way you log spending to the way it rewards you for sticking with it.',
        highlights: [
            {
                title: 'Two ways to log spending.',
                text: 'Fill in a form with the amount, date, category and an optional receipt photo, or just tell the chatbot \u201cI spent R500 on groceries.\u201d Everything updates live across the app.',
            },
            {
                title: 'Budgets that warn you in time.',
                text: 'Set a monthly total and a limit for each category. Progress bars turn from green to orange to red as you approach and pass a limit, with the balance left and the days remaining in the period.',
            },
            {
                title: 'See where the money goes.',
                text: 'A donut chart of spending by category that switches to a list, across periods from this month to this year. Create your own categories with their own icons and colours, and search or filter every transaction by keyword, category, date or amount.',
            },
            {
                title: 'A chatbot that knows your budget.',
                text: 'It shows where you stand the moment you open it, gives advice based on your real spending, offers quick-pick category chips with usage percentages and takes receipt photos. It follows a clear conversation flow, and you can cancel at any point.',
            },
            {
                title: 'Bills on autopilot.',
                text: 'Schedule rent, subscriptions and other recurring payments at the interval you choose, with a reminder before each one is due and a daily nudge to keep logging.',
            },
            {
                title: 'Rewards for good habits.',
                text: 'Earn Particles for login streaks, creating a budget, staying inside it, uploading receipts and tracking daily. Every 1,000 levels you up, badges mark your milestones, and Particles can be redeemed for partner vouchers.',
            },
            {
                title: 'Yours, on any device.',
                text: 'Your data syncs through the cloud, with light and dark themes and your own profile picture.',
            },
        ],
        tech: ['Kotlin', 'Android', 'MVVM', 'Firebase Firestore', 'Firebase Authentication', 'MPAndroidChart', 'Figma'],
        links: {},
        screens: phoneShots('Budgie'),
    },
    {
        id: 'claimit',
        channel: 7,
        title: 'ClaimIt',
        kind: 'solo',
        platform: 'web',
        year: '2025',
        client: null,
        pitch: 'Monthly claims for contract lecturers, from submission to approval.',
        synopsis:
            'A web system that digitises how lecturers submit their monthly remuneration claims and how those claims are checked, verified and approved. A four-role workflow carries each claim from the lecturer to a coordinator to a manager, while HR manages the employees and their rates. Calculations are automatic, supporting documents are encrypted, and the business logic is covered by automated tests. Built in C# on ASP.NET Core MVC.',
        role: null,
        highlights: [
            {
                title: 'Claims that calculate themselves.',
                text: 'A lecturer picks the month, enters their hours and adds notes. The pay is worked out from the hourly rate held on their HR record, so the rate cannot be changed at submission.',
            },
            {
                title: 'Automatic checks before anyone reviews.',
                text: 'Each claim is checked against the maximum monthly hours, the lecturer\u2019s rate and whether supporting documents are attached. A claim that fails cannot move on to verification, and coordinators see the warnings.',
            },
            {
                title: 'Two-stage approval.',
                text: 'New claims go to a coordinator to verify or reject. Only verified claims reach a manager for the final decision, and the logic will not let a manager approve a claim that has not been verified.',
            },
            {
                title: 'Evidence that stays private.',
                text: 'Supporting documents are checked for type and size, encrypted with AES-256-GCM and stored apart from the claim itself. They are decrypted only when an authorised reviewer needs them.',
            },
            {
                title: 'Four roles, four dashboards.',
                text: 'Lecturers, coordinators, managers and HR each get their own screens, and a custom authorisation filter keeps every role in its lane. HR manages employee records, including roles and hourly rates.',
            },
            {
                title: 'Reports and exports.',
                text: 'HR can download approved claims as a CSV for payment, and export the application\u2019s data into SQL Server tables for structured storage and reporting.',
            },
        ],
        tech: ['C#', '.NET 9', 'ASP.NET Core MVC', 'Razor', 'SQL Server', 'AES-256-GCM', 'MSTest', 'Moq'],
        links: {},
        screens: webShots('ClaimIt'),
    },
    placeholder(8, 'Project Eight', 'group', 'web'),
    placeholder(9, 'Project Nine', 'solo', 'web'),
    placeholder(10, 'Project Ten', 'solo', 'desktop'),
]

// Only finished channels reach the TV. Up to 10 are supported by the layout.
export const projects = allProjects.filter((project) => !project.draft)