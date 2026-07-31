import type {
  ImagePostData,
  VideoPostData,
  PollPostData,
  TextPostData,
  ProjectPostData,
  PostData,
} from "@/lib/types";
import { creators } from "./creators";
import { projects } from "./projects";
import { sampleComments } from "./comments";

const img = (seed: string, w = 1200, h = 900) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

const imagePosts: ImagePostData[] = [
  {
    id: "post-1",
    type: "image",
    author: creators[0],
    createdAt: "3h ago",
    caption:
      "New illustration series exploring bioluminescent forests 🌿 swipe through the full set.",
    images: [
      "/creators/hilton-yates/1.webp",
      "/creators/hilton-yates/2.webp",
      "/creators/hilton-yates/3.webp",
    ],
    likes: 1284,
    comments: sampleComments.slice(0, 2),
    shares: 42,
    tags: ["illustration", "digitalart"],
  },
  {
    id: "post-4",
    type: "image",
    author: creators[4],
    createdAt: "1d ago",
    caption: "Studio lighting test for the Wildform series. Loving how the shadows fall here.",
    images: ["/creators/aria-chen/2.webp", "/creators/aria-chen/3.webp"],
    likes: 632,
    comments: sampleComments.slice(0, 1),
    shares: 11,
    tags: ["photography"],
  },
  {
    id: "post-8",
    type: "image",
    author: creators[1],
    createdAt: "5h ago",
    caption: "Behind the scenes from this week's brand shoot — a few of my favorite frames.",
    images: [
      "/creators/mike-famuyiwa/2.webp",
      "/creators/mike-famuyiwa/3.webp",
      "/creators/mike-famuyiwa/4.webp",
      "/creators/mike-famuyiwa/5.webp",
      "/creators/mike-famuyiwa/6.webp",
    ],
    likes: 947,
    comments: sampleComments.slice(0, 1),
    shares: 27,
    tags: ["branding", "bts"],
  },
  {
    id: "post-9",
    type: "image",
    author: creators[3],
    createdAt: "9h ago",
    caption: "A few product shots from the Nocturne launch shoot.",
    images: ["/creators/james-bond/2.webp", "/creators/james-bond/3.webp"],
    likes: 511,
    comments: [],
    shares: 9,
    tags: ["productdesign"],
  },
  {
    id: "post-10",
    type: "image",
    author: creators[8],
    createdAt: "12h ago",
    caption: "Progress shots from the Paper Trail poster series 📝",
    images: ["/creators/priya-nair/2.webp", "/creators/priya-nair/3.webp"],
    likes: 388,
    comments: sampleComments.slice(0, 1),
    shares: 14,
    tags: ["typography", "posterdesign"],
  },
  {
    id: "post-11",
    type: "image",
    author: creators[9],
    createdAt: "20h ago",
    caption: "Concept sketches and environment paintings from the Drift world-building pass.",
    images: [
      "/creators/ethan-brooks/2.jpg",
      "/creators/ethan-brooks/3.jpg",
      "/creators/ethan-brooks/4.jpg",
    ],
    likes: 1023,
    comments: sampleComments.slice(0, 2),
    shares: 38,
    tags: ["conceptart", "gameart"],
  },
];

const videoPosts: VideoPostData[] = [
  {
    id: "post-2",
    type: "video",
    author: creators[2],
    createdAt: "6h ago",
    caption: "Loop study #12 — abstract motion piece rendered in Cinema 4D.",
    video: "",
    poster: img("motion-1", 1200, 1500),
    orientation: "vertical",
    likes: 2140,
    comments: sampleComments.slice(1, 3),
    shares: 88,
    tags: ["motiondesign", "c4d"],
  },
];

const pollPosts: PollPostData[] = [
  {
    id: "post-3",
    type: "poll",
    author: creators[6],
    createdAt: "8h ago",
    caption: "Naming the new product — which direction feels stronger?",
    question: "Which brand name resonates more for a climate-tech startup?",
    options: [
      { id: "o1", label: "Aurora", votes: 412 },
      { id: "o2", label: "Verdant", votes: 268 },
      { id: "o3", label: "Northlight", votes: 190 },
      { id: "o4", label: "Terraform", votes: 301 },
    ],
    totalVotes: 1171,
    endsAt: "2 days left",
    likes: 340,
    comments: [],
    shares: 24,
  },
];

const textPosts: TextPostData[] = [
  {
    id: "post-5",
    type: "text",
    author: creators[5],
    createdAt: "2h ago",
    content:
      "Hot take: the best design systems aren't the most comprehensive ones — they're the ones your team actually opens. Ship less, document better. #designsystems #frontend",
    likes: 890,
    comments: sampleComments.slice(0, 1),
    shares: 56,
    tags: ["designsystems", "frontend"],
  },
  {
    id: "post-7",
    type: "text",
    author: creators[9],
    createdAt: "14h ago",
    content:
      "Reminder that your first 100 concept sketches are supposed to be bad. That's the job. Keep going. 🎨",
    likes: 1520,
    comments: sampleComments,
    shares: 103,
  },
];

const projectPosts: ProjectPostData[] = projects.map((project, i) => ({
  id: `post-project-${project.id}`,
  type: "project" as const,
  author: project.creator,
  createdAt: ["10h ago", "1d ago", "2d ago", "3d ago", "5d ago"][i] ?? "1w ago",
  likes: project.appreciations,
  comments: project.comments,
  shares: Math.round(project.appreciations / 40),
  project,
}));

export const feedPosts: PostData[] = [
  imagePosts[0],
  projectPosts[0],
  videoPosts[0],
  pollPosts[0],
  textPosts[0],
  projectPosts[1],
  imagePosts[1],
  imagePosts[2],
  textPosts[1],
  imagePosts[3],
  projectPosts[2],
  imagePosts[4],
  projectPosts[3],
  imagePosts[5],
  projectPosts[4],
].filter(Boolean) as PostData[];
