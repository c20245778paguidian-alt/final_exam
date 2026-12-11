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
		name: "Town Fiesta & Patronal Celebration",
		scope: "Rizal",
		when: "Annual · confirm dates locally",
		location: "Rizal",
		description: "A community celebration centered on local traditions, gatherings and shared food. Check the municipal announcement for this year's program.",
		image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=900&q=85",
		imageAlt: "Colorful outdoor community celebration",
	},
	{
		name: "Barangay Fiesta Season",
		scope: "Community",
		when: "Dates vary by barangay",
		location: "Across Rizal",
		description: "Barangay celebrations bring neighbors together with local customs and activities. Ask residents or organizers about invitations and schedules.",
		image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=85",
		imageAlt: "People celebrating together outdoors",
	},
	{
		name: "Sandugo Festival",
		scope: "Bohol-wide",
		when: "Usually July · verify annual program",
		location: "Bohol province",
		description: "A province-wide celebration of Boholano culture. Events are held in different venues; check the official annual program for locations and travel details.",
		image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85",
		imageAlt: "Festival crowd enjoying a live performance",
	},
	{
		name: "Local Sports & Cultural Meet",
		scope: "Community",
		when: "Annual schedules vary",
		location: "Rizal",
		description: "Community and school gatherings may feature sports, performances and local talent. Confirm event dates and public access with organizers.",
		image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=85",
		imageAlt: "Community gathering in an open hall",
	},
];
