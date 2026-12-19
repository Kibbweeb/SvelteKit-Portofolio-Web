import {
	siReact,
	siGo,
	siPostgresql,
	siTailwindcss,
	siTypescript,
	siVite,
	siPython,
	siSupabase,
	siApachespark,
	siApachehadoop,
	siMongodb
} from 'simple-icons';

import profilePhoto from '$lib/assets/profile.jpeg';
import fixmyunesaShot from '$lib/assets/projects/fixmyunesa.png';
import algorithmVisualizerShot from '$lib/assets/projects/algorithm-visualizer.png';
import unesaRentShot from '$lib/assets/projects/unesa-rent.png';
import posyanduDigitalShot from '$lib/assets/projects/posyandu-digital.png';
import churnPredictionShot from '$lib/assets/projects/churn-prediction.png';

export type Material = { label: string; hex: string; path: string };

export type Project = {
	name: string;
	kind: string;
	attribute: string;
	level: number;
	glyph: string;
	art?: { src: string; alt: string; position?: string };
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
	photo: { src: profilePhoto, alt: 'Portrait of Ahmad Syakiebul Insyirahi' },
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
		title: 'IAS2PO 2026',
		tag: 'Award',
		period: '2026',
		detail: 'Gold Medalist, Internet of Things (IoT) field.'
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
		art: {
			src: fixmyunesaShot,
			alt: 'FixMyUnesa repository on GitHub',
			position: 'left center'
		},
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
		name: 'AlgoVisualizers',
		kind: 'Synchro',
		attribute: 'WIND',
		level: 9,
		glyph: 'AV',
		art: {
			src: algorithmVisualizerShot,
			alt: 'Algorithm-Visualizer repository on GitHub',
			position: 'left center'
		},
		body: 'Modular React Flow engine for data structures, from linked lists to BSTs, driven by a strongly-typed generic core and one async animation controller.',
		materials: [
			{ label: 'TypeScript', hex: siTypescript.hex, path: siTypescript.path },
			{ label: 'React', hex: siReact.hex, path: siReact.path },
			{ label: 'Vite', hex: siVite.hex, path: siVite.path },
			{ label: 'Tailwind', hex: siTailwindcss.hex, path: siTailwindcss.path }
		],
		atk: '2800',
		def: '2000',
		href: 'https://github.com/Kibbweeb/Algorithm-Visualizer'
	},
	{
		name: 'UNESA-RENT',
		kind: 'Fusion',
		attribute: 'WATER',
		level: 7,
		glyph: 'UR',
		art: { src: unesaRentShot, alt: 'UNESA-RENT repository on GitHub', position: 'left center' },
		body: 'Campus rental marketplace. React 19 front end over a Go API with JWT auth, bcrypt passwords, and a PostgreSQL schema.',
		materials: [
			{ label: 'React', hex: siReact.hex, path: siReact.path },
			{ label: 'Go', hex: siGo.hex, path: siGo.path },
			{ label: 'PostgreSQL', hex: siPostgresql.hex, path: siPostgresql.path }
		],
		atk: '2100',
		def: '1900',
		href: 'https://github.com/Kibbweeb/UNESA-RENT'
	},
	{
		name: 'Posyandu Digital',
		kind: 'Ritual',
		attribute: 'LIGHT',
		level: 9,
		glyph: 'PD',
		art: {
			src: posyanduDigitalShot,
			alt: 'PosyanduDigital repository on GitHub',
			position: 'left center'
		},
		body: 'Posyandu platform for child growth tracking. Role-based Supabase data, a FastAPI ML service, and a stunting risk score built to prioritise follow-up, not diagnose.',
		materials: [
			{ label: 'React', hex: siReact.hex, path: siReact.path },
			{ label: 'TypeScript', hex: siTypescript.hex, path: siTypescript.path },
			{ label: 'Python', hex: siPython.hex, path: siPython.path },
			{ label: 'Supabase', hex: siSupabase.hex, path: siSupabase.path }
		],
		atk: '2600',
		def: '2300',
		href: 'https://github.com/Kibbweeb/PosyanduDigital'
	},
	{
		name: 'Churn Prediction',
		kind: 'Ritual',
		attribute: 'DARK',
		level: 8,
		glyph: 'CP',
		art: {
			src: churnPredictionShot,
			alt: 'Churn-Prediction repository on GitHub',
			position: 'left center'
		},
		body: 'Big-data churn pipeline on Online Retail II: HDFS for storage, Spark SQL and MLlib for features and models, MongoDB for predictions. GBT versus LinearSVC.',
		materials: [
			{ label: 'Apache Spark', hex: siApachespark.hex, path: siApachespark.path },
			{ label: 'Apache Hadoop', hex: siApachehadoop.hex, path: siApachehadoop.path },
			{ label: 'MongoDB', hex: siMongodb.hex, path: siMongodb.path },
			{ label: 'Python', hex: siPython.hex, path: siPython.path }
		],
		atk: '2700',
		def: '2100',
		href: 'https://github.com/Kibbweeb/Churn-Prediction'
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
