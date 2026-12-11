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
		name: "Town Plaza & Civic Grounds",
		category: "Community",
		description: "Begin in the town center, a natural place to orient yourself and experience the everyday rhythm of the community.",
		area: "Town center",
		image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=85",
		imageAlt: "Open public square in a town",
	},
	{
		name: "Parish & Heritage Stories",
		category: "Heritage",
		description: "Discover local history through the parish and stories shared by residents. Be respectful during services and community gatherings.",
		area: "Town center",
		image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=85",
		imageAlt: "Historic church architecture",
	},
	{
		name: "Bohol Countryside",
		category: "Landscape",
		description: "Take in the rural scenery along local roads, with changing views of fields, hills and barangay life.",
		area: "Around Rizal",
		image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85",
		imageAlt: "Green countryside and hills",
	},
	{
		name: "Community Rivers & Waterways",
		category: "Nature",
		description: "Ask locally about accessible riverside areas and current conditions before visiting; follow any safety or conservation guidance.",
		area: "Check locally",
		image: "https://images.unsplash.com/photo-1439853949127-fa647821eba0?auto=format&fit=crop&w=900&q=85",
		imageAlt: "Clear water flowing through a green landscape",
	},
	{
		name: "Local Market & Food",
		category: "Local life",
		description: "Look for seasonal produce and familiar Boholano flavors at local stalls. Opening times and availability can vary.",
		area: "Town center",
		image: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=900&q=85",
		imageAlt: "Fresh produce displayed at a market",
	},
	{
		name: "Barangay Gathering Places",
		category: "Culture",
		description: "Community grounds are often where local events bring neighbors together. Check with residents before attending or taking photographs.",
		area: "Across barangays",
		image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=85",
		imageAlt: "People gathered outdoors at a community event",
	},
];
