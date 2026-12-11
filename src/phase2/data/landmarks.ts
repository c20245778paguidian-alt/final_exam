export interface Landmark {
	name: string;
	category: string;
	description: string;
	area: string;
	image: string;
	imageAlt: string;
}

export const landmarks: Landmark[] = [
	{
		name: "José Rizal Memorial Protected Landscape",
		category: "Protected landscape",
		description: "The Talisay landscape preserves the site where Rizal lived in exile from 1892 to 1896, with a shrine, reconstructed structures, and grounds overlooking Dapitan Bay.",
		area: "Talisay, Dapitan",
		image: "https://images.pexels.com/photos/36945743/pexels-photo-36945743.jpeg",
		imageAlt: "Road through a red-rock protected landscape",
	},
	{
		name: "Casa Residencia",
		category: "Rizal Shrine",
		description: "The reconstructed main house at the Talisay estate, where Rizal lived and where his family stayed during visits.",
		area: "Rizal Shrine, Talisay",
		image: "https://images.pexels.com/photos/29928498/pexels-photo-29928498.jpeg",
		imageAlt: "Glass high-rise buildings viewed from below",
	},
	{
		name: "Casa Redonda",
		category: "Rizal Shrine",
		description: "The octagonal stilt house served as quarters for Rizal's students and as a clinic during his years in Dapitan.",
		area: "Rizal Shrine, Talisay",
		image: "https://images.pexels.com/photos/33801471/pexels-photo-33801471.jpeg",
		imageAlt: "Wooden cabin beside a snowy lake",
	},
	{
		name: "Casa Cuadrada",
		category: "Rizal Shrine",
		description: "This reconstructed square house at the base of the hill served as a workshop and secondary dormitory for Rizal's students.",
		area: "Rizal Shrine, Talisay",
		image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=900&q=85",
		imageAlt: "Heritage architecture framed by tropical plants",
	},
	{
		name: "Mi Retiro Rock",
		category: "Literary heritage",
		description: "This landmark rock is associated with Rizal's poems Mi Retiro and Himno a Talisay, written during his exile in Dapitan.",
		area: "Rizal Shrine, Talisay",
		image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=85",
		imageAlt: "Rocky shoreline beside calm coastal water",
	},
	{
		name: "Rizal's Dam & Aqueduct",
		category: "Engineering heritage",
		description: "Rizal designed waterworks for the Talisay estate, including a dam and aqueduct. Follow shrine guidance while viewing the preserved features.",
		area: "Rizal Shrine, Talisay",
		image: "https://images.unsplash.com/photo-1439853949127-fa647821eba0?auto=format&fit=crop&w=900&q=85",
		imageAlt: "Water flowing through a green landscape",
	},
	{
		name: "Dapitan Heritage Zone",
		category: "Historic district",
		description: "The historic center includes heritage structures and places connected with the city's long history and Rizal's exile. Explore respectfully from public areas.",
		area: "Dapitan city center",
		image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=85",
		imageAlt: "Historic town center with public streets",
	},
	{
		name: "St. James Church & Mindanao Relief Map",
		category: "Heritage landmark",
		description: "Visit the parish church and the relief map of Mindanao in the historic town center, both associated with Rizal's years teaching and working in Dapitan.",
		area: "Dapitan city center",
		image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=85",
		imageAlt: "Historic church architecture",
	},
	{
		name: "Punta del Desembarco",
		category: "Rizal history",
		description: "A landing-site memorial marking Rizal's arrival in Dapitan in July 1892 at the beginning of his exile.",
		area: "Dapitan waterfront",
		image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=85",
		imageAlt: "Coastal landing place by the sea",
	},
];
