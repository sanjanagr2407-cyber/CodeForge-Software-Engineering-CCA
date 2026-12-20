import React, { useMemo, useState } from 'react';
import {
  ArrowUp,
  Bookmark,
  ExternalLink,
  MessageSquare,
  Plus,
  Search,
  Send,
  X,
} from 'lucide-react';
import { ForumCategory, ForumPost, LanguageId } from '../types';
import { LANGUAGE_TRACKS } from '../data/curriculum';

interface CommunityForumProps {
  posts: ForumPost[];
  currentUserName?: string;
  currentUserRole?: string;
  onCreatePost: (post: Omit<ForumPost, 'id' | 'timestamp' | 'upvotes' | 'replies'>) => void;
  onToggleUpvote: (postId: string) => void;
  onToggleBookmark: (postId: string) => void;
  onAddReply: (postId: string, body: string) => void;
}

const CATEGORIES: (ForumCategory | 'All')[] = [
  'All',
  'Study Tips',
  'Resource Share',
  'Bug Clinic',
  'Career Advice',
];

export const CommunityForum: React.FC<CommunityForumProps> = ({
  posts,
  currentUserName,
  currentUserRole,
  onCreatePost,
  onToggleUpvote,
  onToggleBookmark,
  onAddReply,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ForumCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showComposer, setShowComposer] = useState(false);
  const [expandedPostId, setExpandedPostId] = useState<string | null>(posts[0]?.id ?? null);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  // New post form state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<ForumCategory>('Study Tips');
  const [newLanguage, setNewLanguage] = useState<LanguageId | 'general'>('typescript');
  const [newBody, setNewBody] = useState('');
  const [newResourceUrl, setNewResourceUrl] = useState('');

  const filteredPosts = useMemo(() => {
    return posts.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.body.toLowerCase().includes(q) ||
          p.author.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [posts, selectedCategory, searchQuery]);

  const handleSubmitPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newBody.trim()) return;
    onCreatePost({
      category: newCategory,
      language: newLanguage,
      title: newTitle.trim(),
      body: newBody.trim(),
      author: currentUserName || 'You (Student)',
      authorRole: currentUserRole || 'Active Learner',
      resourceUrl: newResourceUrl.trim() || undefined,
    });
    setNewTitle('');
    setNewBody('');
    setNewResourceUrl('');
    setShowComposer(false);
  };

  const handleReplySubmit = (e: React.FormEvent, postId: string) => {
    e.preventDefault();
    const text = (replyDrafts[postId] ?? '').trim();
    if (!text) return;
    onAddReply(postId, text);
    setReplyDrafts((prev) => ({ ...prev, [postId]: '' }));
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            Peer Knowledge Exchange · Study Notes & Guides
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50">
            Student Community Forum
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
            Share debugging takeaways, curated documentation links, study habits, and interview reflections with fellow learners.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowComposer((prev) => !prev)}
          className="inline-flex items-center gap-1.5 self-start whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
        >
          {showComposer ? (
            <>
              <X className="h-4 w-4" aria-hidden="true" />
              Close Composer
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" aria-hidden="true" />
              Share Tip or Resource
            </>
          )}
        </button>
      </div>

      {/* Composer Form */}
      {showComposer && (
        <form
          onSubmit={handleSubmitPost}
          className="mt-6 space-y-4 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
            Publish a Study Tip or Resource
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="post-category"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Category
              </label>
              <select
                id="post-category"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as ForumCategory)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="Study Tips">Study Tips</option>
                <option value="Resource Share">Resource Share</option>
                <option value="Bug Clinic">Bug Clinic</option>
                <option value="Career Advice">Career Advice</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="post-language"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Language Tag
              </label>
              <select
                id="post-language"
                value={newLanguage}
                onChange={(e) => setNewLanguage(e.target.value as LanguageId | 'general')}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="general">General Engineering</option>
                {LANGUAGE_TRACKS.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="post-title"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Title
            </label>
            <input
              id="post-title"
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g. Memory model trick that made Rust slices click"
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div>
            <label
              htmlFor="post-body"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Details & Takeaways
            </label>
            <textarea
              id="post-body"
              required
              rows={3}
              value={newBody}
              onChange={(e) => setNewBody(e.target.value)}
              placeholder="Write a clear explanation or tip for other students..."
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div>
            <label
              htmlFor="post-url"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Optional Resource URL
            </label>
            <input
              id="post-url"
              type="url"
              value={newResourceUrl}
              onChange={(e) => setNewResourceUrl(e.target.value)}
              placeholder="https://..."
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowComposer(false)}
              className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 dark:border-slate-700 dark:text-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              Publish Post
            </button>
          </div>
        </form>
      )}

      {/* Filter & Search Bar */}
      <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search discussions..."
            aria-label="Search community forum"
            className="w-full rounded-lg border border-slate-300 bg-white py-1.5 pl-9 pr-3 text-sm text-slate-900 sm:w-64 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
      </div>

      {/* Posts List */}
      <div className="mt-6 space-y-4">
        {filteredPosts.map((post) => {
          const isExpanded = expandedPostId === post.id;
          return (
            <article
              key={post.id}
              className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  {post.avatarUrl ? (
                    <img
                      src={post.avatarUrl}
                      alt={post.author}
                      referrerPolicy="no-referrer"
                      className="h-9 w-9 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                      {post.author.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                      {post.author}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {post.authorRole} · {post.timestamp}
                    </p>
                  </div>
                </div>

                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {post.category} · {post.language === 'general' ? 'General' : post.language.toUpperCase()}
                </span>
              </div>

              <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-slate-50">
                {post.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {post.body}
              </p>

              {post.resourceUrl && (
                <a
                  href={post.resourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  Reference documentation
                </a>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onToggleUpvote(post.id)}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                      post.upvotedByUser
                        ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/50 dark:text-blue-300'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="font-mono tabular-nums">{post.upvotes}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setExpandedPostId((prev) => (prev === post.id ? null : post.id))
                    }
                    className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                  >
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="font-mono tabular-nums">{post.replies.length} replies</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleBookmark(post.id)}
                  className={`inline-flex items-center gap-1 text-xs font-medium ${
                    post.bookmarked
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{post.bookmarked ? 'Saved' : 'Save note'}</span>
                </button>
              </div>

              {isExpanded && (
                <div className="mt-4 space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                  {post.replies.map((reply) => (
                    <div
                      key={reply.id}
                      className="rounded-lg bg-slate-50 p-3 text-xs dark:bg-slate-950"
                    >
                      <p className="font-semibold text-slate-900 dark:text-slate-100">
                        {reply.author}{' '}
                        <span className="font-normal text-slate-500 dark:text-slate-400">
                          · {reply.role} · {reply.timestamp}
                        </span>
                      </p>
                      <p className="mt-1 text-slate-700 dark:text-slate-300">{reply.body}</p>
                    </div>
                  ))}

                  <form
                    onSubmit={(e) => handleReplySubmit(e, post.id)}
                    className="flex items-center gap-2"
                  >
                    <input
                      type="text"
                      value={replyDrafts[post.id] ?? ''}
                      onChange={(e) =>
                        setReplyDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))
                      }
                      placeholder="Add a helpful tip or follow-up..."
                      aria-label="Reply to post"
                      className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500"
                    >
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      Reply
                    </button>
                  </form>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};
