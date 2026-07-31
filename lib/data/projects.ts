import type { CreativeProject } from "@/lib/types";
import { creators } from "./creators";
import { sampleComments } from "./comments";

const img = (seed: string, w = 1600, h = 1000) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const projects: CreativeProject[] = [
  {
    id: "p1",
    slug: "aurora-identity-system",
    title: "Aurora — Brand Identity System",
    cover: img("aurora-cover", 1800, 1200),
    creator: creators[1],
    collaborators: [creators[6]],
    description:
      "A complete identity system for Aurora, a climate-tech startup building next-generation carbon capture infrastructure. The brief called for something that felt scientific yet warm — precise systems paired with organic gradients inspired by the aurora borealis itself.",
    category: "Branding",
    tags: ["Branding", "Identity", "Climate Tech", "Logo Design"],
    tools: ["Figma", "Illustrator", "After Effects", "Cinema 4D"],
    colorPalette: ["#0B1120", "#5B6EF5", "#8B7BFF", "#2DD4BF", "#F5F5F7"],
    typography: [
      { name: "Display — Söhne Breit", sample: "Aurora" },
      { name: "Body — Inter", sample: "Building the future of carbon capture" },
    ],
    sections: [
      {
        id: "s1",
        type: "text",
        content:
          "The mark itself is built from two overlapping arcs — representing the meeting point of atmosphere and technology. It flexes across a generative gradient system driven by real air-quality data.",
      },
      { id: "s2", type: "image", src: img("aurora-1"), caption: "Primary logo lockups" },
      { id: "s3", type: "image", src: img("aurora-2"), caption: "Generative gradient system" },
      { id: "s4", type: "image", src: img("aurora-3"), caption: "Stationery suite" },
      { id: "s5", type: "image", src: img("aurora-4"), caption: "Environmental application" },
    ],
    gallery: [img("aurora-g1"), img("aurora-g2"), img("aurora-g3"), img("aurora-g4"), img("aurora-g5"), img("aurora-g6")],
    createdAt: "2026-05-14",
    appreciations: 4820,
    views: 68200,
    comments: sampleComments,
  },
  {
    id: "p2",
    slug: "nocturne-mobile-banking",
    title: "Nocturne — Mobile Banking App",
    cover: img("nocturne-cover", 1800, 1200),
    creator: creators[3],
    description:
      "Nocturne is a dark-first banking app designed for night-shift workers and digital nomads. Every screen was designed against a true-black canvas to reduce eye strain, with a single confident accent color guiding every action.",
    category: "UI/UX Design",
    tags: ["Mobile App", "Fintech", "Dark UI", "Product Design"],
    tools: ["Figma", "Principle", "Lottie"],
    colorPalette: ["#050505", "#141414", "#4F6EF7", "#B9C0FF", "#FFFFFF"],
    typography: [
      { name: "Display — General Sans", sample: "Nocturne" },
      { name: "Body — Geist", sample: "Your money, wherever the night takes you" },
    ],
    sections: [
      { id: "s1", type: "image", src: img("noc-1"), caption: "Onboarding flow" },
      { id: "s2", type: "image", src: img("noc-2"), caption: "Home dashboard" },
      { id: "s3", type: "text", content: "Micro-interactions were prototyped frame-by-frame to feel tactile — every transfer confirmation uses a subtle haptic-timed animation." },
      { id: "s4", type: "image", src: img("noc-3"), caption: "Card management" },
      { id: "s5", type: "image", src: img("noc-4"), caption: "Analytics & insights" },
    ],
    gallery: [img("noc-g1"), img("noc-g2"), img("noc-g3"), img("noc-g4")],
    createdAt: "2026-06-02",
    appreciations: 3210,
    views: 41800,
    comments: sampleComments,
  },
  {
    id: "p3",
    slug: "wildform-editorial-photography",
    title: "Wildform — Editorial Photography Series",
    cover: img("wildform-cover", 1800, 1200),
    creator: creators[4],
    description:
      "A 40-image editorial series exploring the relationship between industrial design objects and natural light, shot over three weeks across three studios.",
    category: "Photography",
    tags: ["Photography", "Editorial", "Product"],
    tools: ["Canon R5", "Profoto", "Capture One"],
    colorPalette: ["#1A1A1A", "#D9C7B8", "#8A9A5B", "#F2EDE4"],
    typography: [{ name: "Caption — Geist Mono", sample: "SHOT ON FILM — SERIES 04" }],
    sections: [
      { id: "s1", type: "image", src: img("wild-1"), caption: "Study 01" },
      { id: "s2", type: "image", src: img("wild-2"), caption: "Study 02" },
      { id: "s3", type: "image", src: img("wild-3"), caption: "Study 03" },
    ],
    gallery: [img("wild-g1"), img("wild-g2"), img("wild-g3"), img("wild-g4"), img("wild-g5")],
    createdAt: "2026-04-22",
    appreciations: 2150,
    views: 30500,
    comments: sampleComments,
  },
  {
    id: "p4",
    slug: "drift-game-world-concepts",
    title: "Drift — Game World Concept Art",
    cover: img("drift-cover", 1800, 1200),
    creator: creators[9],
    description:
      "Environment and creature concept art for Drift, an unannounced open-world exploration game set on a flooded Earth centuries after a climate collapse.",
    category: "Concept Art",
    tags: ["Game Art", "Concept Art", "Environment Design"],
    tools: ["Photoshop", "Blender", "Substance Painter"],
    colorPalette: ["#0E2A3B", "#1F6F78", "#E9B44C", "#F4F1E8"],
    typography: [{ name: "Title — Druk Wide", sample: "DRIFT" }],
    sections: [
      { id: "s1", type: "image", src: img("drift-1"), caption: "Flooded skyline — key art" },
      { id: "s2", type: "image", src: img("drift-2"), caption: "Creature study — Leviathan" },
      { id: "s3", type: "text", content: "Every biome was designed around a single dominant color temperature to keep long play sessions visually coherent." },
      { id: "s4", type: "image", src: img("drift-3"), caption: "Settlement architecture" },
    ],
    gallery: [img("drift-g1"), img("drift-g2"), img("drift-g3"), img("drift-g4"), img("drift-g5"), img("drift-g6")],
    createdAt: "2026-06-20",
    appreciations: 6410,
    views: 92300,
    comments: sampleComments,
  },
  {
    id: "p5",
    slug: "paper-trail-poster-series",
    title: "Paper Trail — Type-Driven Poster Series",
    cover: img("paper-cover", 1800, 1200),
    creator: creators[8],
    description:
      "A student thesis project — twelve posters exploring how typography alone can carry narrative weight, each built from a single found phrase.",
    category: "Graphic Design",
    tags: ["Typography", "Poster Design", "Student Work"],
    tools: ["Illustrator", "InDesign"],
    colorPalette: ["#F4F1EC", "#111111", "#C1272D"],
    typography: [{ name: "Display — Founders Grotesk", sample: "PAPER TRAIL" }],
    sections: [
      { id: "s1", type: "image", src: img("paper-1"), caption: "Poster 01 — 03" },
      { id: "s2", type: "image", src: img("paper-2"), caption: "Poster 04 — 06" },
    ],
    gallery: [img("paper-g1"), img("paper-g2"), img("paper-g3")],
    createdAt: "2026-03-11",
    appreciations: 980,
    views: 14200,
    comments: sampleComments,
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getRelatedProjects(slug: string, count = 3) {
  return projects.filter((p) => p.slug !== slug).slice(0, count);
}
