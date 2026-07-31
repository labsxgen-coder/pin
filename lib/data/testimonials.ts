import type { Testimonial } from "@/lib/types";
import { creators } from "./creators";

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: creators[0].name,
    role: creators[0].profession,
    avatar: creators[0].avatar,
    quote:
      "Picend replaced four different tabs I used to keep open. My portfolio, my network, and the projects I'm collaborating on all live in one place now.",
  },
  {
    id: "t2",
    name: creators[3].name,
    role: creators[3].profession,
    avatar: creators[3].avatar,
    quote:
      "I landed two freelance contracts through people who found my work on Picend's Discover page. The algorithm actually understands design quality.",
  },
  {
    id: "t3",
    name: creators[8].name,
    role: creators[8].profession,
    avatar: creators[8].avatar,
    quote:
      "As a student, visibility is everything. Picend gave my thesis project more views in a week than my old portfolio site got in a year.",
  },
  {
    id: "t4",
    name: creators[7].name,
    role: creators[7].profession,
    avatar: creators[7].avatar,
    quote:
      "The project pages feel like Behance but the network feels like it actually wants you to talk to people, not just scroll past them.",
  },
];
