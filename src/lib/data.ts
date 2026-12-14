import { siReact, siGo, siPostgresql, siTailwindcss } from 'simple-icons';

export type Material = { label: string; hex: string; path: string };

export type Project = {
	name: string;
	kind: string;
	attribute: string;
	level: number;
	glyph: string;
	art?: { src: string; alt: string };
	body: string;
	materials: Material[];
	atk: string;
	def: string;
	href?: string;
	faceDown?: boolean;
};

export const profile = {
	name: 'Ahmad Syakiebul Insyirahi',
	handle: 'Kibbweeb',
	role: 'Informatics Engineering',
	tagline:
		'Backend duelist. I build the engine under the hood, then make it look like it was always there.',
	bio: [
		'I am an Informatics Engineering undergraduate at Universitas Negeri Surabaya, currently in my second year and still enjoying the part where everything breaks.',
		'It started with curiosity about how things work and turned into a preference for the backend: schema design, API contracts, and the unglamorous work that keeps the rest of the site standing.',
		'The plan is full-stack. Following a byte from a Postgres row to a pixel is the only way to build something that survives its first real user.',
		'Always open to a conversation about architecture, strange bugs, or the correct way to center a div.'
	],
	links: [
		{ label: 'GitHub', href: 'https://github.com/Kibbweeb' },
		{ label: 'Email', href: 'mailto:syakiebinsyirahi326@gmail.com' }
	]
};

export const experience = [
	{
		log: '01',
		title: 'Universitas Negeri Surabaya',
		tag: 'Education',
		period: '2024 — present',
		detail: "Bachelor's in Informatics Engineering. In progress, still standing."
	},
	{
		log: '02',
		title: 'SMA Negeri 1 Aikmel',
		tag: 'Education',
		period: '2021 — 2024',
		detail: 'Science major. Graduated.'
	},
	{
		log: '03',
		title: 'OSN-K Physics',
		tag: 'Award',
		period: '2023',
		detail: '2nd place at regency level.'
	},
	{
		log: '04',
		title: 'UNRAM Mission Physics',
		tag: 'Award',
		period: '2022',
		detail: '4th place, University of Mataram.'
	}
];

export const projects: Project[] = [
	{
		name: 'FixMyUnesa',
		kind: 'Fusion',
		attribute: 'EARTH',
		level: 8,
		glyph: 'FMU',
		body: 'Campus facility reporting for Unesa. Students file a report, staff triage it, everyone stops emailing screenshots.',
		materials: [
			{ label: 'React', hex: siReact.hex, path: siReact.path },
			{ label: 'Go', hex: siGo.hex, path: siGo.path },
			{ label: 'PostgreSQL', hex: siPostgresql.hex, path: siPostgresql.path },
			{ label: 'Tailwind', hex: siTailwindcss.hex, path: siTailwindcss.path }
		],
		atk: '2400',
		def: '1800',
		href: 'https://github.com/Kibbweeb/fixmyunesa'
	},
	{
		name: 'Set Card',
		kind: 'Normal',
		attribute: '???',
		level: 0,
		glyph: '?',
		body: 'Face down. More projects are being summoned.',
		materials: [],
		atk: '?',
		def: '?',
		faceDown: true
	}
];

export const contacts = [
	{
		label: 'Email',
		value: 'syakiebinsyirahi326@gmail.com',
		href: 'mailto:syakiebinsyirahi326@gmail.com',
		icon: 'mail'
	},
	{
		label: 'GitHub',
		value: '@Kibbweeb',
		href: 'https://github.com/Kibbweeb',
		icon: 'github'
	},
	{
		label: 'Instagram',
		value: '@kibbweeb_',
		href: 'https://instagram.com/kibbweeb_',
		icon: 'instagram'
	}
] as const;
