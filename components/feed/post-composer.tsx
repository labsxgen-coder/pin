"use client";

import * as React from "react";
import Image from "next/image";
import { toast } from "sonner";
import {
  ImagePlus,
  Video,
  BarChart3,
  Type,
  Layers,
  X,
  Loader2,
  UploadCloud,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAppData } from "@/lib/app-data";
import { useSession } from "@/lib/session";
import type {
  CreativeProject,
  Creator,
  ImagePostData,
  PollPostData,
  ProjectPostData,
  TextPostData,
  VideoPostData,
} from "@/lib/types";

const categories = [
  "Branding",
  "UI/UX Design",
  "Photography",
  "Concept Art",
  "Illustration",
  "Graphic Design",
  "Motion Design",
];

function captureVideoFrame(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const video = document.createElement("video");
    video.preload = "metadata";
    video.muted = true;
    video.src = URL.createObjectURL(file);

    video.onloadeddata = () => {
      video.currentTime = Math.min(0.5, (video.duration || 1) / 2);
    };
    video.onseeked = () => {
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Canvas not supported"));
        return;
      }
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/jpeg", 0.85));
      URL.revokeObjectURL(video.src);
    };
    video.onerror = () => reject(new Error("Could not read video file"));
  });
}

function readVideoDimensions(
  file: File
): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const video = document.createElement("video");
    video.preload = "metadata";
    video.src = URL.createObjectURL(file);
    video.onloadedmetadata = () => {
      resolve({ width: video.videoWidth, height: video.videoHeight });
      URL.revokeObjectURL(video.src);
    };
    video.onerror = () => reject(new Error("Could not read video file"));
  });
}

function slugify(title: string) {
  return (
    title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") || `project-${Date.now()}`
  );
}

export function PostComposer({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { addPost, addProject } = useAppData();
  const { user } = useSession();
  const [tab, setTab] = React.useState("text");

  function close() {
    onOpenChange(false);
  }

  function handlePublishPost(post: TextPostData | ImagePostData | VideoPostData | PollPostData) {
    addPost(post);
    toast.success("Post published to your feed.");
    close();
  }

  function handlePublishProject(project: CreativeProject) {
    if (!user) return;
    const postData: ProjectPostData = {
      id: `post-${project.id}`,
      type: "project",
      author: user,
      createdAt: "just now",
      likes: 0,
      comments: [],
      shares: 0,
      project,
    };
    addProject(project);
    addPost(postData);
    toast.success("Project published! Opening its page...", {
      description: project.title,
    });
    close();
  }

  function handleDraft() {
    toast("Saved to drafts.");
    close();
  }

  if (!user) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Create a post</DialogTitle>
        </DialogHeader>

        <Tabs value={tab} onValueChange={setTab} className="mt-2">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="text">
              <Type className="size-4" />
              <span className="hidden sm:inline">Text</span>
            </TabsTrigger>
            <TabsTrigger value="image">
              <ImagePlus className="size-4" />
              <span className="hidden sm:inline">Image</span>
            </TabsTrigger>
            <TabsTrigger value="video">
              <Video className="size-4" />
              <span className="hidden sm:inline">Video</span>
            </TabsTrigger>
            <TabsTrigger value="poll">
              <BarChart3 className="size-4" />
              <span className="hidden sm:inline">Poll</span>
            </TabsTrigger>
            <TabsTrigger value="project">
              <Layers className="size-4" />
              <span className="hidden sm:inline">Project</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="text" className="mt-4">
            <TextComposer currentUser={user} onPublish={handlePublishPost} onDraft={handleDraft} />
          </TabsContent>
          <TabsContent value="image" className="mt-4">
            <ImageComposer currentUser={user} onPublish={handlePublishPost} onDraft={handleDraft} />
          </TabsContent>
          <TabsContent value="video" className="mt-4">
            <VideoComposer currentUser={user} onPublish={handlePublishPost} onDraft={handleDraft} />
          </TabsContent>
          <TabsContent value="poll" className="mt-4">
            <PollComposer currentUser={user} onPublish={handlePublishPost} onDraft={handleDraft} />
          </TabsContent>
          <TabsContent value="project" className="mt-4">
            <ProjectComposer currentUser={user} onPublish={handlePublishProject} onDraft={handleDraft} />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}

function ComposerFooter({
  onDraft,
  publishLabel = "Publish",
  disabled,
}: {
  onDraft: () => void;
  publishLabel?: string;
  disabled?: boolean;
}) {
  return (
    <div className="mt-5 flex items-center justify-end gap-2">
      <Button type="button" variant="outline" onClick={onDraft}>
        Save Draft
      </Button>
      <Button type="submit" disabled={disabled} className="rounded-full">
        {publishLabel}
      </Button>
    </div>
  );
}

function TextComposer({
  currentUser,
  onPublish,
  onDraft,
}: {
  currentUser: Creator;
  onPublish: (post: TextPostData) => void;
  onDraft: () => void;
}) {
  const [content, setContent] = React.useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim()) return;
    onPublish({
      id: `post-${Date.now()}`,
      type: "text",
      author: currentUser,
      createdAt: "just now",
      content: content.trim(),
      likes: 0,
      comments: [],
      shares: 0,
    });
  }

  return (
    <form onSubmit={submit}>
      <Textarea
        autoFocus
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Share an update, a thought, or a hot take... use #hashtags and @mentions"
        className="min-h-32 resize-none"
      />
      <ComposerFooter onDraft={onDraft} disabled={!content.trim()} />
    </form>
  );
}

function ImageComposer({
  currentUser,
  onPublish,
  onDraft,
}: {
  currentUser: Creator;
  onPublish: (post: ImagePostData) => void;
  onDraft: () => void;
}) {
  const [caption, setCaption] = React.useState("");
  const [images, setImages] = React.useState<string[]>([]);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const imagesRef = React.useRef(images);
  React.useEffect(() => {
    imagesRef.current = images;
  }, [images]);

  function handleFilesSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    const urls = files.map((file) => URL.createObjectURL(file));
    setImages((imgs) => [...imgs, ...urls]);
    e.target.value = "";
  }

  function removeImage(index: number) {
    setImages((imgs) => {
      URL.revokeObjectURL(imgs[index]);
      return imgs.filter((_, idx) => idx !== index);
    });
  }

  React.useEffect(() => {
    return () => {
      imagesRef.current.forEach((src) => URL.revokeObjectURL(src));
    };
  }, []);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (images.length === 0) return;
    onPublish({
      id: `post-${Date.now()}`,
      type: "image",
      author: currentUser,
      createdAt: "just now",
      caption: caption.trim() || undefined,
      images,
      likes: 0,
      comments: [],
      shares: 0,
    });
  }

  return (
    <form onSubmit={submit}>
      <div className="grid grid-cols-3 gap-2">
        {images.map((src, i) => (
          <div key={src} className="relative aspect-square overflow-hidden rounded-lg">
            <Image src={src} alt="" fill unoptimized className="object-cover" />
            <button
              type="button"
              onClick={() => removeImage(i)}
              className="absolute right-1 top-1 flex size-6 items-center justify-center rounded-full bg-black/60 text-white"
            >
              <X className="size-3.5" />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-dashed border-border text-muted-foreground transition-colors hover:border-brand hover:text-brand"
        >
          <UploadCloud className="size-5" />
          <span className="text-xs font-medium">Add Photo</span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={handleFilesSelected}
        />
      </div>

      <Textarea
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        placeholder="Write a caption..."
        className="mt-3 min-h-20 resize-none"
      />
      <ComposerFooter onDraft={onDraft} disabled={images.length === 0} />
    </form>
  );
}

function VideoComposer({
  currentUser,
  onPublish,
  onDraft,
}: {
  currentUser: Creator;
  onPublish: (post: VideoPostData) => void;
  onDraft: () => void;
}) {
  const [caption, setCaption] = React.useState("");
  const [videoSrc, setVideoSrc] = React.useState("");
  const [poster, setPoster] = React.useState("");
  const [orientation, setOrientation] = React.useState<"vertical" | "horizontal">(
    "horizontal"
  );
  const [uploading, setUploading] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const videoSrcRef = React.useRef(videoSrc);
  React.useEffect(() => {
    videoSrcRef.current = videoSrc;
  }, [videoSrc]);

  async function handleFileSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setUploading(true);
    try {
      const [frame, dimensions] = await Promise.all([
        captureVideoFrame(file),
        readVideoDimensions(file),
      ]);
      setVideoSrc(URL.createObjectURL(file));
      setPoster(frame);
      setOrientation(dimensions.height > dimensions.width ? "vertical" : "horizontal");
    } catch {
      toast.error("Couldn't read that video file.");
    } finally {
      setUploading(false);
    }
  }

  function clearVideo() {
    if (videoSrc) URL.revokeObjectURL(videoSrc);
    setVideoSrc("");
    setPoster("");
  }

  React.useEffect(() => {
    return () => {
      if (videoSrcRef.current) URL.revokeObjectURL(videoSrcRef.current);
    };
  }, []);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!poster || !videoSrc) return;
    onPublish({
      id: `post-${Date.now()}`,
      type: "video",
      author: currentUser,
      createdAt: "just now",
      caption: caption.trim() || undefined,
      video: videoSrc,
      poster,
      orientation,
      likes: 0,
      comments: [],
      shares: 0,
    });
  }

  return (
    <form onSubmit={submit}>
      <div className="flex items-center gap-2">
        <Label className="text-sm text-muted-foreground">Orientation</Label>
        <Select value={orientation} onValueChange={(v) => setOrientation(v as typeof orientation)}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="horizontal">Horizontal</SelectItem>
            <SelectItem value="vertical">Vertical</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {poster ? (
        <div
          className={
            "relative mt-3 w-full overflow-hidden rounded-lg " +
            (orientation === "vertical" ? "aspect-9/16 max-h-72" : "aspect-video")
          }
        >
          <Image src={poster} alt="" fill unoptimized className="object-cover" />
          <button
            type="button"
            onClick={clearVideo}
            className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-full bg-black/60 text-white"
          >
            <X className="size-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="mt-3 flex aspect-video w-full flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-dashed border-border text-muted-foreground transition-colors hover:border-brand hover:text-brand"
        >
          {uploading ? (
            <Loader2 className="size-6 animate-spin" />
          ) : (
            <UploadCloud className="size-6" />
          )}
          <span className="text-sm font-medium">
            {uploading ? "Reading video..." : "Upload Video"}
          </span>
        </button>
      )}
      <input
        ref={fileInputRef}
        type="file"
        accept="video/*"
        className="hidden"
        onChange={handleFileSelected}
      />

      <Textarea
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        placeholder="Write a caption..."
        className="mt-3 min-h-20 resize-none"
      />
      <ComposerFooter onDraft={onDraft} disabled={!poster} />
    </form>
  );
}

function PollComposer({
  currentUser,
  onPublish,
  onDraft,
}: {
  currentUser: Creator;
  onPublish: (post: PollPostData) => void;
  onDraft: () => void;
}) {
  const [question, setQuestion] = React.useState("");
  const [options, setOptions] = React.useState(["", "", "", ""]);

  function updateOption(i: number, value: string) {
    setOptions((opts) => opts.map((o, idx) => (idx === i ? value : o)));
  }

  const filledOptions = options.map((o) => o.trim()).filter(Boolean);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!question.trim() || filledOptions.length < 2) return;
    onPublish({
      id: `post-${Date.now()}`,
      type: "poll",
      author: currentUser,
      createdAt: "just now",
      question: question.trim(),
      options: filledOptions.map((label, i) => ({
        id: `o${i}-${Date.now()}`,
        label,
        votes: 0,
      })),
      totalVotes: 0,
      endsAt: "3 days left",
      likes: 0,
      comments: [],
      shares: 0,
    });
  }

  return (
    <form onSubmit={submit}>
      <div className="space-y-2">
        <Label htmlFor="poll-question">Question</Label>
        <Input
          id="poll-question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask your network something..."
        />
      </div>

      <div className="mt-3 space-y-2">
        <Label>Options</Label>
        {options.map((option, i) => (
          <Input
            key={i}
            value={option}
            onChange={(e) => updateOption(i, e.target.value)}
            placeholder={`Option ${i + 1}${i >= 2 ? " (optional)" : ""}`}
          />
        ))}
      </div>

      <ComposerFooter
        onDraft={onDraft}
        disabled={!question.trim() || filledOptions.length < 2}
      />
    </form>
  );
}

function ProjectComposer({
  currentUser,
  onPublish,
  onDraft,
}: {
  currentUser: Creator;
  onPublish: (project: CreativeProject) => void;
  onDraft: () => void;
}) {
  const [title, setTitle] = React.useState("");
  const [cover, setCover] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [category, setCategory] = React.useState("");
  const [tags, setTags] = React.useState("");
  const [tools, setTools] = React.useState("");
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const coverRef = React.useRef(cover);
  React.useEffect(() => {
    coverRef.current = cover;
  }, [cover]);

  function handleCoverSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setCover(URL.createObjectURL(file));
  }

  function clearCover() {
    if (cover) URL.revokeObjectURL(cover);
    setCover("");
  }

  React.useEffect(() => {
    return () => {
      if (coverRef.current) URL.revokeObjectURL(coverRef.current);
    };
  }, []);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !cover || !description.trim() || !category) return;

    const project: CreativeProject = {
      id: `proj-${Date.now()}`,
      slug: slugify(title),
      title: title.trim(),
      cover,
      creator: currentUser,
      description: description.trim(),
      category,
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      tools: tools
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      colorPalette: ["#111111", "#4F6EF7", "#8B7BFF", "#F5F5F7"],
      typography: [{ name: "Body — Geist", sample: title.trim() }],
      sections: [
        { id: "s1", type: "image", src: cover, caption: "Cover" },
      ],
      gallery: [cover],
      createdAt: new Date().toISOString().slice(0, 10),
      appreciations: 0,
      views: 0,
      comments: [],
    };

    onPublish(project);
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="space-y-2">
        <Label htmlFor="project-title">Title</Label>
        <Input
          id="project-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Aurora — Brand Identity System"
        />
      </div>

      <div className="space-y-2">
        <Label>Cover</Label>
        {cover ? (
          <div className="relative aspect-video w-full overflow-hidden rounded-lg">
            <Image src={cover} alt="" fill unoptimized className="object-cover" />
            <button
              type="button"
              onClick={clearCover}
              className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-full bg-black/60 text-white"
            >
              <X className="size-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex aspect-video w-full flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-dashed border-border text-muted-foreground transition-colors hover:border-brand hover:text-brand"
          >
            <UploadCloud className="size-6" />
            <span className="text-sm font-medium">Upload Cover Image</span>
          </button>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleCoverSelected}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="project-description">Description</Label>
        <Textarea
          id="project-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Tell the story behind this project..."
          className="min-h-24 resize-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <Label>Category</Label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="project-tools">Software Used</Label>
          <Input
            id="project-tools"
            value={tools}
            onChange={(e) => setTools(e.target.value)}
            placeholder="Figma, Illustrator"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="project-tags">Tags</Label>
        <Input
          id="project-tags"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="branding, identity, logo design"
        />
      </div>

      <ComposerFooter
        onDraft={onDraft}
        disabled={!title.trim() || !cover || !description.trim() || !category}
      />
    </form>
  );
}
