export interface Creator {
  id: string;
  name: string;
  username: string;
  profession: string;
  avatar: string;
  cover?: string;
  location?: string;
  bio?: string;
  followers: number;
  following: number;
  verified?: boolean;
  skills?: string[];
}

export interface Comment {
  id: string;
  author: Creator;
  content: string;
  createdAt: string;
  replies?: Comment[];
}

export type ReactionType =
  | "like"
  | "love"
  | "fire"
  | "idea"
  | "amazing"
  | "support";

export interface PostBase {
  id: string;
  author: Creator;
  createdAt: string;
  caption?: string;
  likes: number;
  comments: Comment[];
  shares: number;
  bookmarked?: boolean;
  liked?: boolean;
  tags?: string[];
}

export interface ImagePostData extends PostBase {
  type: "image";
  images: string[];
}

export interface VideoPostData extends PostBase {
  type: "video";
  video: string;
  poster: string;
  orientation: "vertical" | "horizontal";
}

export interface PollOption {
  id: string;
  label: string;
  votes: number;
}

export interface PollPostData extends PostBase {
  type: "poll";
  question: string;
  options: PollOption[];
  totalVotes: number;
  endsAt?: string;
}

export interface TextPostData extends PostBase {
  type: "text";
  content: string;
}

export interface ProjectSection {
  id: string;
  type: "image" | "video" | "text";
  src?: string;
  content?: string;
  caption?: string;
}

export interface CreativeProject {
  id: string;
  slug: string;
  title: string;
  cover: string;
  creator: Creator;
  collaborators?: Creator[];
  description: string;
  category: string;
  tags: string[];
  tools: string[];
  colorPalette: string[];
  typography: { name: string; sample: string }[];
  sections: ProjectSection[];
  gallery: string[];
  createdAt: string;
  appreciations: number;
  views: number;
  comments: Comment[];
}

export interface ProjectPostData extends PostBase {
  type: "project";
  project: CreativeProject;
}

export type PostData =
  | ImagePostData
  | VideoPostData
  | PollPostData
  | TextPostData
  | ProjectPostData;

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
}
