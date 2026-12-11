export interface Festival {
	name: string;
	scope: string;
	when: string;
	location: string;
	description: string;
	image: string;
	imageAlt: string;
}

export const festivals: Festival[] = [
	{
		name: "Kinabayo Festival",
		scope: "Dapitan",
		when: "July · confirm annual program",
		location: "Dapitan City",
		description: "Dapitan's signature festival blends equestrian pageantry, street performances, and a dramatic tradition linked to St. James and the Battle of Covadonga.",
		image: "https://images.pexels.com/photos/19958097/pexels-photo-19958097.jpeg",
		imageAlt: "Crowd at a nighttime live music performance",
	},
	{
		name: "Feast of St. James the Greater",
		scope: "Patronal feast",
		when: "July 25 · verify local program",
		location: "Dapitan City",
		description: "A religious and civic observance associated with the city's parish and the Kinabayo season. Follow church guidance and check the current city program.",
		image: "https://images.pexels.com/photos/38274931/pexels-photo-38274931.jpeg",
		imageAlt: "Taj Mahal framed by an ornate sandstone archway",
	},
	{
		name: "Rizal's Arrival Anniversary",
		scope: "Heritage commemoration",
		when: "July 17 · confirm annual program",
		location: "Punta del Desembarco & Talisay",
		description: "The annual commemoration recalls Rizal's arrival in Dapitan on July 17, 1892. Programs may include wreath-laying or historical presentations.",
		image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85",
		imageAlt: "Coastal landscape near a historic town",
	},
	{
		name: "Rizal Day Commemoration",
		scope: "National observance",
		when: "December 30 · confirm local activities",
		location: "Rizal Shrine, Talisay",
		description: "Join the country's annual remembrance of José Rizal with a visit to the Dapitan shrine. Check for local ceremonies and visitor arrangements.",
		image: "https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?auto=format&fit=crop&w=900&q=85",
		imageAlt: "Sunrise over a peaceful heritage landscape",
	},
];
