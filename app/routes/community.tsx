import type { Route } from "./+types/community";
import { useEffect, useRef, useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Community • One Planet" }];
}

type Discussion = {
  id: string;
  title: string;
  author: string;
  content: string;
  timestamp: string;
  likes: number;
  replies: number;
  tags: string[];
  isPinned?: boolean;
};

type Reply = {
  id: string;
  author: string;
  content: string;
  timestamp: string;
  likes: number;
};

const discussions: Discussion[] = [
  {
    id: "1",
    title: "How to reduce plastic waste in daily life?",
    author: "Aarav Patel",
    content: "I've been trying to minimize my plastic usage. Here are some tips that have worked for me: using reusable water bottles, carrying cloth bags, and choosing products with minimal packaging. What are your strategies?",
    timestamp: "2 hours ago",
    likes: 24,
    replies: 8,
    tags: ["plastic-free", "sustainability", "tips"],
    isPinned: true
  },
  {
    id: "2",
    title: "Community garden project - need volunteers!",
    author: "Zoya Khan",
    content: "Our school is starting a community garden to grow organic vegetables. We need help with planning, planting, and maintenance. Anyone interested in joining?",
    timestamp: "4 hours ago",
    likes: 18,
    replies: 12,
    tags: ["gardening", "volunteer", "organic"]
  },
  {
    id: "3",
    title: "Solar energy solutions for homes",
    author: "Vikram Rao",
    content: "I've been researching solar panel installations for residential use. The technology has become much more affordable. Has anyone here installed solar panels? What was your experience?",
    timestamp: "6 hours ago",
    likes: 15,
    replies: 6,
    tags: ["solar", "renewable-energy", "home"]
  },
  {
    id: "4",
    title: "Climate change awareness in our community",
    author: "Kiara Mehta",
    content: "I think we need to do more to raise awareness about climate change in our local community. Any ideas for organizing awareness campaigns or events?",
    timestamp: "1 day ago",
    likes: 22,
    replies: 10,
    tags: ["climate-change", "awareness", "community"]
  }
];

const replies: Reply[] = [
  {
    id: "r1",
    author: "Priya Sharma",
    content: "Great tips! I also use bamboo toothbrushes and metal straws. Every small change counts!",
    timestamp: "1 hour ago",
    likes: 5
  },
  {
    id: "r2",
    author: "Rohan Singh",
    content: "I'm interested in volunteering! When do you plan to start the garden project?",
    timestamp: "3 hours ago",
    likes: 3
  }
];

export default function Community() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedDiscussion, setSelectedDiscussion] = useState<Discussion | null>(null);
  const [newPost, setNewPost] = useState("");
  const [newReply, setNewReply] = useState("");
  const [activeTab, setActiveTab] = useState<"discussions" | "create">("discussions");

  useEffect(() => {
    import("gsap").then(({ default: gsap }) => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".community-card",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out" }
        );
      }, containerRef);
      return () => ctx.revert();
    });
  }, [activeTab]);

  const handleLike = (discussionId: string) => {
    // In a real app, this would update the backend
    console.log(`Liked discussion ${discussionId}`);
  };

  const handleCreatePost = () => {
    if (newPost.trim()) {
      // In a real app, this would create a new discussion
      console.log("Creating new post:", newPost);
      setNewPost("");
      setActiveTab("discussions");
    }
  };

  const handleReply = () => {
    if (newReply.trim() && selectedDiscussion) {
      // In a real app, this would add a reply
      console.log("Adding reply:", newReply);
      setNewReply("");
    }
  };

  return (
    <main ref={containerRef} className="container mx-auto px-6 py-16">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Environmental Discussion</h1>
          <p className="text-gray-200 mt-2">Share ideas and collaborate with eco-warriors</p>
        </div>
        
        <div className="flex gap-4 mt-4 lg:mt-0">
          <button
            onClick={() => setActiveTab("discussions")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === "discussions"
                ? "bg-cyan-500 text-white"
                : "bg-white/20 text-gray-300 hover:bg-white/30"
            }`}
          >
            Discussions
          </button>
          <button
            onClick={() => setActiveTab("create")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === "create"
                ? "bg-cyan-500 text-white"
                : "bg-white/20 text-gray-300 hover:bg-white/30"
            }`}
          >
            Create Post
          </button>
        </div>
      </div>

      {activeTab === "discussions" && (
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Discussions List */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              {discussions.map((discussion) => (
                <div 
                  key={discussion.id}
                  className={`community-card glass-panel p-6 cursor-pointer hover:bg-white/10 transition-all duration-200 ${
                    discussion.isPinned ? 'ring-2 ring-yellow-400' : ''
                  }`}
                  onClick={() => setSelectedDiscussion(discussion)}
                >
                  {discussion.isPinned && (
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-yellow-400">📌</span>
                      <span className="text-yellow-400 text-sm font-semibold">Pinned</span>
                    </div>
                  )}
                  
                  <h3 className="text-xl font-semibold text-white mb-2">{discussion.title}</h3>
                  <p className="text-gray-200 mb-4 line-clamp-3">{discussion.content}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-gray-300">
                      <span>by {discussion.author}</span>
                      <span>{discussion.timestamp}</span>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleLike(discussion.id);
                        }}
                        className="flex items-center gap-1 text-gray-300 hover:text-red-400 transition-colors"
                      >
                        <span>❤️</span>
                        <span>{discussion.likes}</span>
                      </button>
                      <div className="flex items-center gap-1 text-gray-300">
                        <span>💬</span>
                        <span>{discussion.replies}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mt-4">
                    {discussion.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-cyan-500/20 text-cyan-300 text-xs rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Discussion Detail */}
          <div className="lg:col-span-1">
            {selectedDiscussion ? (
              <div className="community-card glass-panel p-6 sticky top-8">
                <h3 className="text-xl font-semibold text-white mb-4">{selectedDiscussion.title}</h3>
                <p className="text-gray-200 mb-4">{selectedDiscussion.content}</p>
                
                <div className="text-sm text-gray-300 mb-6">
                  <div>by {selectedDiscussion.author}</div>
                  <div>{selectedDiscussion.timestamp}</div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-white">Replies ({replies.length})</h4>
                  {replies.map((reply) => (
                    <div key={reply.id} className="p-3 bg-white/5 rounded-lg">
                      <div className="text-sm text-gray-300 mb-1">
                        {reply.author} • {reply.timestamp}
                      </div>
                      <p className="text-gray-200 text-sm">{reply.content}</p>
                      <div className="flex items-center gap-1 mt-2">
                        <button className="text-gray-400 hover:text-red-400 transition-colors">
                          <span className="text-xs">❤️ {reply.likes}</span>
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  <div className="mt-4">
                    <textarea
                      value={newReply}
                      onChange={(e) => setNewReply(e.target.value)}
                      placeholder="Write a reply..."
                      className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 resize-none"
                      rows={3}
                    />
                    <button
                      onClick={handleReply}
                      className="mt-2 px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-white rounded-lg transition-colors"
                    >
                      Reply
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="community-card glass-panel p-6 text-center">
                <div className="text-4xl mb-4">💬</div>
                <h3 className="text-lg font-semibold text-white mb-2">Select a Discussion</h3>
                <p className="text-gray-300">Click on any discussion to view details and replies</p>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === "create" && (
        <div className="community-card glass-panel p-8 max-w-2xl mx-auto">
          <h2 className="text-2xl font-semibold text-white mb-6">Create New Discussion</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-white font-medium mb-2">Title</label>
              <input
                type="text"
                placeholder="Enter discussion title..."
                className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
              />
            </div>
            
            <div>
              <label className="block text-white font-medium mb-2">Content</label>
              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="Share your thoughts, questions, or ideas..."
                className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 resize-none"
                rows={6}
              />
            </div>
            
            <div>
              <label className="block text-white font-medium mb-2">Tags (optional)</label>
              <input
                type="text"
                placeholder="e.g., sustainability, tips, community"
                className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
              />
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={handleCreatePost}
                className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-white font-semibold rounded-lg transition-colors"
              >
                Post Discussion
              </button>
              <button
                onClick={() => setActiveTab("discussions")}
                className="px-6 py-3 bg-white/20 hover:bg-white/30 text-white font-semibold rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}