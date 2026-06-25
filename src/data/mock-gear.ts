export type GearCategory = "Cameras" | "Lenses" | "Lighting" | "Audio" | "Accessories" | "Drones";

export interface Owner {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  reviews: number;
  verified: boolean;
}

export interface GearListing {
  id: string;
  title: string;
  category: GearCategory;
  brand: string;
  model: string;
  description: string;
  dailyPrice: number;
  deposit: number;
  replacementValue: number;
  locationArea: string;
  images: string[];
  owner: Owner;
  accessoriesIncluded: string[];
  rules: string[];
}

export const mockOwners: Record<string, Owner> = {
  "owner-1": {
    id: "owner-1",
    name: "Alex P.",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
    rating: 4.9,
    reviews: 24,
    verified: true,
  },
  "owner-2": {
    id: "owner-2",
    name: "Natcha S.",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    rating: 5.0,
    reviews: 12,
    verified: true,
  },
};

export const mockGearListings: GearListing[] = [
  {
    id: "gear-1",
    title: "Sony A7IV Body",
    category: "Cameras",
    brand: "Sony",
    model: "A7IV",
    description: "Perfect condition Sony A7IV. Great for hybrid shooters. Includes 2 batteries.",
    dailyPrice: 1500,
    deposit: 5000,
    replacementValue: 80000,
    locationArea: "Siam / Chula",
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000&auto=format&fit=crop",
    ],
    owner: mockOwners["owner-1"],
    accessoriesIncluded: ["2x NP-FZ100 Batteries", "Dual Charger", "Camera Strap"],
    rules: ["No water exposure", "Return before 8 PM", "Do not clean sensor"],
  },
  {
    id: "gear-2",
    title: "Sony FE 24-70mm f/2.8 GM II",
    category: "Lenses",
    brand: "Sony",
    model: "SEL2470GM2",
    description: "The ultimate G Master zoom. Extremely sharp, lightweight version II.",
    dailyPrice: 1200,
    deposit: 4000,
    replacementValue: 70000,
    locationArea: "Ari",
    images: [
      "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?q=80&w=1000&auto=format&fit=crop",
    ],
    owner: mockOwners["owner-2"],
    accessoriesIncluded: ["Lens Hood", "Front & Rear Caps", "Padded Pouch"],
    rules: ["Always use UV filter provided", "No sand/beach environments"],
  },
  {
    id: "gear-3",
    title: "DJI RS 3 Pro Gimbal",
    category: "Accessories",
    brand: "DJI",
    model: "RS 3 Pro",
    description: "Professional camera stabilizer. Handles heavy rigs easily.",
    dailyPrice: 800,
    deposit: 2000,
    replacementValue: 30000,
    locationArea: "Thonglor",
    images: [
      "https://images.unsplash.com/photo-1588624131551-7c9bbfce5cd5?q=80&w=1000&auto=format&fit=crop",
    ],
    owner: mockOwners["owner-1"],
    accessoriesIncluded: ["Battery Grip", "Quick Release Plates", "Carrying Case"],
    rules: ["Ensure proper balancing before use"],
  },
  {
    id: "gear-4",
    title: "Aputure 120d II + Light Dome II",
    category: "Lighting",
    brand: "Aputure",
    model: "LS C120D II",
    description: "High quality COB LED light. Comes with a softbox for beautiful soft light.",
    dailyPrice: 600,
    deposit: 1500,
    replacementValue: 25000,
    locationArea: "Siam / Chula",
    images: [
      "https://images.unsplash.com/photo-1596767694389-7f37ccb8eeaa?q=80&w=1000&auto=format&fit=crop",
    ],
    owner: mockOwners["owner-2"],
    accessoriesIncluded: ["Light Stand", "Light Dome II", "Controller Box"],
    rules: ["Do not transport without cases", "Cool down 5 mins before packing"],
  },
];
