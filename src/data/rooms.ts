export interface Room {
  id: string;
  name: string;
  subtitle?: string;
  description: string;
  image: string;
  category: "private" | "dorm";
}

export const rooms: Room[] = [
  {
    id: "4-bed-private-ensuite",
    name: "4 Bed Private Ensuite",
    description:
      "Spacious private room for group of 4 with own bathroom. Whether the group of friends or family, the room is perfect. One double queen size and 1 bunk bed with personal lighting and use wall plate charger. It features spacious bathroom as well.",
    image: "/images/rooms/4-bed-private-ensuite.jpg",
    category: "private",
  },
  {
    id: "double-ensuite",
    name: "Double Ensuite",
    description:
      "Cozy private room with Vintage charm and refined touch offers brick wall décor, the spacious private bathroom, queen size bed, Safety cabinet provided. Designed for restful nights and relaxed morning.",
    image: "/images/rooms/double-ensuite.jpg",
    category: "private",
  },
  {
    id: "twin-room-ensuite",
    name: "Twin Room Ensuite",
    description:
      "The vintage-industrial room features timeless style blending effortlessly with contemporary comfort – warm brick wall, private bathroom with vintage decor, two single beds. Safety cabinet provided.",
    image: "/images/rooms/twin-room-ensuite.jpg",
    category: "private",
  },
  {
    id: "superior-double-shared",
    name: "Superior Double Private",
    subtitle: "with Shared Bathroom",
    description:
      "Vintage Retreat Design perfectly combines with nostalgic charm and modern comfort, it offers a spacious wardrobe, working table and bedside reading nook – perfect for travelers who appreciate design and unique old town vibe.",
    image: "/images/rooms/superior-double-shared.jpg",
    category: "private",
  },
  {
    id: "triple-private-shared",
    name: "Triple Private",
    subtitle: "with Shared Bathroom",
    description:
      "The perfect stay for three travelers, step into a compact room where old-world charm meets modern simplicity. Triple Space, the triple the comfort. One Double bed and one single bed.",
    image: "/images/rooms/triple-private-shared.jpg",
    category: "private",
  },
  {
    id: "double-budget-shared",
    name: "Double Private Budget",
    subtitle: "Shared Bathroom",
    description:
      "A little bit stylish but a Baht saving stay. The budget-friendly windowless room is with half clear roof over some part of the room and queen size bed. Full of own facilities: Tailor made decor and safety cabinet. Ideal for travelers who need a calm space to unwind at an affordable price.",
    image: "/images/rooms/double-budget-shared.jpg",
    category: "private",
  },
  {
    id: "deluxe-double-shared",
    name: "Deluxe Double Private",
    subtitle: "with Shared Bathroom",
    description:
      "Compact Vintage Apartment Style offers calm space, essential comfort and stylishly simplicity. Perfect for solo traveler and couple.",
    image: "/images/rooms/deluxe-double-shared.jpg",
    category: "private",
  },
  {
    id: "8-bed-mixed-dorm",
    name: "8 Bed Mixed Dorm",
    subtitle: "Niras Orient Express Private Cabin",
    description:
      "Inspired by old fashioned train, the unique private cabin is ideal for total relaxation and seclusion in your own space and curtains with private facilities such as clean linen, power point, reading lamp, shelf, socket, massive locker.",
    image: "/images/rooms/8-bed-mixed-dorm.jpg",
    category: "dorm",
  },
  {
    id: "6-bed-dorm",
    name: "6 Bed Dorm (Mixed / Female)",
    description:
      "Backpacking doesn't mean without no style or comfort. Even in the shared bed room, feel comfortable with a limited numbers of guests and custom made and thoughtful facilities: 3 1/2ft large bunk beds, blankets & linen, reading lamp, socket and massive lockers.",
    image: "/images/rooms/6-bed-dorm.jpg",
    category: "dorm",
  },
];
