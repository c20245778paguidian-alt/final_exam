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
		name: "Dapitan Heritage Zone",
		category: "Historic district",
		description: "The historic center includes heritage structures and places connected with the city's long history and Rizal's exile. Explore respectfully from public areas.",
		area: "Dapitan city center",
		image: "https://images.pexels.com/photos/18888361/pexels-photo-18888361.jpeg",
		imageAlt: "City street lined with high-rise buildings at dusk",
	},
	{
		name: "St. James Church & Mindanao Relief Map",
		category: "Heritage landmark",
		description: "Visit the parish church and the relief map of Mindanao in the historic town center, both associated with Rizal's years teaching and working in Dapitan.",
		area: "Dapitan city center",
		image: "https://images.pexels.com/photos/6529166/pexels-photo-6529166.jpeg",
		imageAlt: "Taj Mahal framed by an ornate carved archway",
	},
	{
		name: "Punta del Desembarco",
		category: "Rizal history",
		description: "A landing-site memorial marking Rizal's arrival in Dapitan in July 1892 at the beginning of his exile.",
		area: "Dapitan waterfront",
		image: "/images/punta-del-desembarco.png",
		imageAlt: "Bronze figures and boat monument at Punta del Desembarco",
	},
];
