import { Briefcase, Compass, Layers, Lightbulb, Rocket, Zap } from 'lucide-react';
import { CLIENT_STARTINNO } from '@/lib/assets';

export const PILLARS = [
    {
        n: '01',
        title: 'Practical Support',
        body: "We don't just deliver decks; we roll up our sleeves and build alongside you.",
    },
    { n: '02', title: 'Strategic Clarity', body: 'Distilling complex chaos into actionable, focused roadmaps.' },
    { n: '03', title: 'Trusted Sounding Board', body: 'An objective, experienced perspective when you need it most.' },
    { n: '04', title: 'Commercial Thinking', body: 'Connecting brilliant innovation to real-world market demands.' },
    { n: '05', title: 'IP Commercialisation', body: 'Turning patents and inventions into licensed or market-ready products that generate real returns.' },
    { n: '06', title: 'Venture Building', body: 'Assembling the right human team around an idea — from concept through to market entry and beyond.' },
];

export const SERVICES = [
    {
        icon: Compass,
        title: 'Business Strategy',
        body: 'Clear, actionable roadmaps that align your vision with market realities.',
        tags: ['Planning', 'Positioning', 'Growth'],
    },
    {
        icon: Briefcase,
        title: 'Business Development',
        body: 'Opening doors and structuring deals that accelerate your commercial traction.',
        tags: ['Partnerships', 'Sales', 'Negotiation'],
    },
    {
        icon: Lightbulb,
        title: 'Founder Advisory',
        body: '1-on-1 strategic sounding board for leaders navigating complex decisions.',
        tags: ['Mentorship', 'Clarity', 'Support'],
    },
    {
        icon: Rocket,
        title: 'Go-To-Market Support',
        body: 'Executing precise launch strategies to put your product in the right hands.',
        tags: ['Launch', 'Marketing', 'Distribution'],
    },
    {
        icon: Layers,
        title: 'Creative Development',
        body: 'Crafting compelling narratives and brand foundations that resonate.',
        tags: ['Brand', 'Storytelling', 'Design'],
    },
    {
        icon: Zap,
        title: 'Innovation & IP',
        body: 'Protecting and commercializing your novel inventions effectively.',
        tags: ['Commercialisation', 'Structuring', 'Strategy'],
    },
];

export const CONSUMER_VENTURES = [
    {
        name: 'Patent Machine',
        tag: 'AI · IP',
        active: true,
        status: 'Active',
        serviceTag: 'Innovation & IP',
        body: 'Tools, products & services supporting the full lifecycle of a patent — from invention planning and provisional-patent preparation through to promotion, licensing & commercialisation.',
        foot: 'See current services',
        link: { label: 'patentmachine.com.au', href: 'https://patentmachine.com.au/' },
    },
    {
        name: 'TripWyre',
        tag: 'Security · SaaS',
        active: true,
        status: 'Active',
        serviceTag: 'Go-To-Market Support',
        body: 'Behaviour-based cybersecurity technology designed to detect unusual file-access and collection activity using metadata rather than file contents. Enterprise demonstrations, scoped pilots & technology partnerships.',
        foot: 'Enterprise pilot enquiries',
        link: { label: 'gettripwyre.com', href: 'https://gettripwyre.com/' },
    },
    {
        name: 'Privileged AI',
        tag: 'AI · Enterprise',
        active: false,
        status: 'In Development',
        serviceTag: 'Innovation & IP',
        body: 'Secure, governed AI access for enterprises and high-trust environments. Privileged AI ensures that sensitive workflows get the benefits of modern AI without sacrificing control, compliance, or confidentiality.',
        foot: 'In development',
        link: null,
    },
];

export const LICENSING_VENTURES = [
    {
        name: 'GridCortex',
        tag: 'AI · Energy',
        active: true,
        status: 'Active',
        serviceTag: 'Business Development',
        body: 'Patent-pending digital energy record infrastructure that turns verified energy events into audit-ready digital records. Designed for licensing & integration into existing energy-sector platforms.',
        foot: 'Licensing & pilot enquiries',
        link: { label: 'gridcortex.tech', href: 'https://gridcortex.tech/' },
    },
    {
        name: 'WaterMint',
        tag: 'Water Rights · IP',
        active: false,
        status: 'In Development',
        serviceTag: 'Innovation & IP',
        body: 'Credential-bound infrastructure for water rights. WaterMint turns water entitlements, allocations, transfers, and usage events into verifiable lifecycle records for authorities, irrigators, market operators, and regulators.',
        foot: 'Patent-pending · Licensing stage',
        link: null,
    },
    {
        name: 'ThoroughProof',
        tag: 'Web3 · Racing',
        active: false,
        status: 'In Development',
        serviceTag: 'Business Development',
        body: 'The immutable standard for wagering integrity. Every bet becomes a unique, credential-bound token with a complete lifecycle — issuance, validation, recording, settlement, and retirement — delivering uncompromising transparency for regulators, investors, and operators.',
        foot: 'Pilot stage',
        link: null,
    },
];

export const PAST_VENTURES = [
    {
        name: 'Project Alpha',
        status: 'Completed',
        period: '2022–2024',
        serviceTag: 'Innovation & IP',
        body: 'IP commercialisation project. Taken from concept through to market entry and successful exit.',
        link: null,
    },
    {
        name: 'Project Beta',
        status: 'Completed',
        period: '2021–2023',
        serviceTag: 'Go-To-Market Support',
        body: 'Go-to-market execution for an early-stage technology venture. Taken from seed stage through to successful market entry.',
        link: null,
    },
    {
        name: 'Project Omega',
        status: 'Completed',
        period: '2020–2022',
        serviceTag: 'Business Development',
        body: 'Founder advisory and business development engagement. Supported commercialisation strategy and partner acquisition.',
        link: null,
    },
];

export const CLIENTS = [
    { name: 'StartInno', logo: CLIENT_STARTINNO },
    { name: 'Motion Films' },
    { name: 'Sense DMC' },
    { name: 'Tiger Wolf' },
    { name: 'Electric Owl' },
    { name: 'Green Building Centre' },
    { name: 'ESS' },
    { name: 'Ecoce' },
    { name: 'Liberate Style' },
    { name: 'Boss Birdy' },
    { name: 'Blackbird' },
    { name: 'Drive + Deliver' },
    { name: 'Drop Bird' },
    { name: 'Mountain Air Projects' },
    { name: 'Jali' },
];

export const INSIGHTS = [
    {
        tag: 'Strategy',
        slug: 'why-most-startup-strategies-fail-before-they-begin',
        title: 'Why most startup strategies fail before they begin',
        body: 'The difference between a plan and a strategy, and why founders often confuse the two when building their roadmap.',
    },
    {
        tag: 'Marketing',
        slug: 'the-art-of-commercial-storytelling',
        title: 'The art of commercial storytelling',
        body: 'How to translate technical brilliance into a narrative that investors, partners, and customers actually care about.',
    },
    {
        tag: 'Commercialisation',
        slug: 'from-invention-to-market-a-practical-guide',
        title: 'From invention to market: a practical guide',
        body: 'Having a patent is not a business. Navigating the crucial gap between securing IP and generating revenue.',
    },
];
