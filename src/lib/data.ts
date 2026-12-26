import profilePhoto from '$lib/assets/profile.jpeg';
import fixmyunesaShot from '$lib/assets/projects/fixmyunesa.png';
import algorithmVisualizerShot from '$lib/assets/projects/algorithm-visualizer.png';
import unesaRentShot from '$lib/assets/projects/unesa-rent.png';
import posyanduDigitalShot from '$lib/assets/projects/posyandu-digital.png';
import churnPredictionShot from '$lib/assets/projects/churn-prediction.png';

export const seals = {
	EARTH: '地',
	WIND: '風',
	WATER: '水',
	LIGHT: '光',
	DARK: '闇',
	FIRE: '炎'
};

export type Attribute = keyof typeof seals;

export type Project = {
	name: string;
	kind: string;
	attribute: Attribute;
	level: number;
	art: { src: string; alt: string };
	body: string;
	materials: string[];
	atk: string;
	def: string;
	href: string;
};

export const profile = {
	name: 'Ahmad Syakiebul Insyirahi',
	handle: 'Kibbweeb',
	role: 'Informatics Engineering',
	tagline:
		'Backend duelist. I build the engine under the hood, then make it look like it was always there.',
	effect:
		'If this card is Normal Summoned: You can add 1 schema and 1 API contract to the field. Once per turn (Quick Effect): You can target 1 Postgres row; follow it until it becomes a pixel.',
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
		title: 'Universitas Negeri Surabaya',
		tag: 'Education',
		period: '2024 — present',
		detail: "Bachelor's in Informatics Engineering. In progress, still standing."
	},
	{
		title: 'IAS2PO 2026',
		tag: 'Award',
		period: '2026',
		detail: 'Gold Medalist, Internet of Things (IoT) field.'
	},
	{
		title: 'OSN-K Physics',
		tag: 'Award',
		period: '2023',
		detail: '2nd place at regency level.'
	},
	{
		title: 'UNRAM Mission Physics',
		tag: 'Award',
		period: '2022',
		detail: '4th place, University of Mataram.'
	}
];

// one project per Attribute, the way each Invoked monster owns one
export const projects: Project[] = [
	{
		name: 'FixMyUnesa',
		kind: 'Web App/Fusion/Effect',
		attribute: 'EARTH',
		level: 8,
		art: { src: fixmyunesaShot, alt: 'FixMyUnesa repository on GitHub' },
		body: 'Campus facility reporting for Unesa. Students file a report, staff triage it, everyone stops emailing screenshots.',
		materials: ['React', 'Go', 'PostgreSQL', 'Tailwind'],
		atk: '2400',
		def: '1800',
		href: 'https://github.com/Kibbweeb/fixmyunesa'
	},
	{
		name: 'AlgoVisualizers',
		kind: 'Visualizer/Fusion/Effect',
		attribute: 'WIND',
		level: 9,
		art: { src: algorithmVisualizerShot, alt: 'Algorithm-Visualizer repository on GitHub' },
		body: 'Modular React Flow engine for data structures, from linked lists to BSTs, driven by a strongly-typed generic core and one async animation controller.',
		materials: ['TypeScript', 'React', 'Vite', 'Tailwind'],
		atk: '2800',
		def: '2000',
		href: 'https://github.com/Kibbweeb/Algorithm-Visualizer'
	},
	{
		name: 'UNESA-RENT',
		kind: 'Marketplace/Fusion/Effect',
		attribute: 'WATER',
		level: 7,
		art: { src: unesaRentShot, alt: 'UNESA-RENT repository on GitHub' },
		body: 'Campus rental marketplace. React 19 front end over a Go API with JWT auth, bcrypt passwords, and a PostgreSQL schema.',
		materials: ['React', 'Go', 'PostgreSQL'],
		atk: '2100',
		def: '1900',
		href: 'https://github.com/Kibbweeb/UNESA-RENT'
	},
	{
		name: 'Posyandu Digital',
		kind: 'Health Platform/Fusion/Effect',
		attribute: 'LIGHT',
		level: 9,
		art: { src: posyanduDigitalShot, alt: 'PosyanduDigital repository on GitHub' },
		body: 'Posyandu platform for child growth tracking. Role-based Supabase data, a FastAPI ML service, and a stunting risk score built to prioritise follow-up, not diagnose.',
		materials: ['React', 'TypeScript', 'Python', 'Supabase'],
		atk: '2600',
		def: '2300',
		href: 'https://github.com/Kibbweeb/PosyanduDigital'
	},
	{
		name: 'Churn Prediction',
		kind: 'Data Pipeline/Fusion/Effect',
		attribute: 'DARK',
		level: 8,
		art: { src: churnPredictionShot, alt: 'Churn-Prediction repository on GitHub' },
		body: 'Big-data churn pipeline on Online Retail II: HDFS for storage, Spark SQL and MLlib for features and models, MongoDB for predictions. GBT versus LinearSVC.',
		materials: ['Apache Spark', 'Apache Hadoop', 'MongoDB', 'Python'],
		atk: '2700',
		def: '2100',
		href: 'https://github.com/Kibbweeb/Churn-Prediction'
	}
];

export const setCard = {
	name: 'Set Card',
	attribute: 'FIRE' as Attribute,
	body: 'Face down. More projects are being summoned.'
};

// at most three: each contact is printed under one of the Link card's bottom arrows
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
