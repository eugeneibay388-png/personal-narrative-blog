import {FormEvent, useEffect, useState} from 'react';
import {Check, Copy, Mail, Phone, ExternalLink, MessageSquarePlus} from 'lucide-react';
import {AUTHOR_INFO, IMAGES} from '../data/narrative';
import {EditorialImage} from './EditorialImage';

interface ReaderNote {
  id: string;
  readerName: string;
  message: string;
  createdAt: string;
}

const STORAGE_KEY_NOTES = 'eugene_blog_reader_notes_v1';
const STORAGE_KEY_REACTIONS = 'eugene_blog_reactions_v1';

const REACTION_TOPICS = [
  {id: 'johnson', label: 'Clutch 4-Man Johnson Crash'},
  {id: 'swap', label: 'Roster Swaps Are Tough'},
  {id: 'memorable', label: 'Unforgettable Intramurals'},
] as const;

type ReactionCounts = Record<(typeof REACTION_TOPICS)[number]['id'], number>;

export function AuthorContact() {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);
  const [notes, setNotes] = useState<ReaderNote[]>([]);
  const [readerName, setReaderName] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [reactions, setReactions] = useState<ReactionCounts>({
    johnson: 0,
    swap: 0,
    memorable: 0,
  });
  const [userReacted, setUserReacted] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const savedNotes = localStorage.getItem(STORAGE_KEY_NOTES);
      if (savedNotes) {
        setNotes(JSON.parse(savedNotes));
      }
      const savedReactions = localStorage.getItem(STORAGE_KEY_REACTIONS);
      if (savedReactions) {
        const parsed = JSON.parse(savedReactions);
        if (parsed.counts) setReactions(parsed.counts);
        if (parsed.userReacted) setUserReacted(parsed.userReacted);
      }
    } catch {
      // Ignore storage parsing errors
    }
  }, []);

  const handleCopy = async (value: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleToggleReaction = (id: (typeof REACTION_TOPICS)[number]['id']) => {
    const alreadyReacted = Boolean(userReacted[id]);
    const nextReacted = {...userReacted, [id]: !alreadyReacted};
    const nextCounts: ReactionCounts = {
      ...reactions,
      [id]: Math.max(0, reactions[id] + (alreadyReacted ? -1 : 1)),
    };
    setUserReacted(nextReacted);
    setReactions(nextCounts);
    try {
      localStorage.setItem(
        STORAGE_KEY_REACTIONS,
        JSON.stringify({counts: nextCounts, userReacted: nextReacted})
      );
    } catch {
      // Ignore storage errors
    }
  };

  const handleSubmitNote = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = readerName.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedMessage) {
      setFormError('Please enter both your name and a short note.');
      return;
    }

    const newNote: ReaderNote = {
      id: `${Date.now()}`,
      readerName: trimmedName,
      message: trimmedMessage,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    const updated = [newNote, ...notes];
    setNotes(updated);
    setReaderName('');
    setMessage('');
    setFormError('');

    try {
      localStorage.setItem(STORAGE_KEY_NOTES, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section id="author" className="bg-zinc-50 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Author Bio & Contact Details */}
          <div id="contact" className="lg:col-span-6 scroll-mt-24">
            <p className="text-xs font-medium text-zinc-500">
              About the Author &amp; Contact
            </p>
            <div className="mt-5 flex flex-col gap-6 sm:flex-row sm:items-center">
              <EditorialImage
                src={IMAGES.authorPortrait}
                alt="Profile photo of author Eugene D. Ibay"
                className="w-24 shrink-0 sm:w-28"
                imgClassName="aspect-square object-cover object-center"
              />
              <div>
                <h2 className="font-editorial text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
                  {AUTHOR_INFO.name}
                </h2>
                <p className="mt-1 text-sm font-medium text-zinc-600">
                  {AUTHOR_INFO.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                  Thank you for reading this personal narrative from our school
                  intramurals. If you&apos;ve ever been part of a tournament run
                  that ended far too abruptly, I&apos;d love to hear your story
                  too.
                </p>
              </div>
            </div>

            <dl className="mt-8 divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white">
              {/* Phone */}
              <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
                <div className="flex items-center gap-3 min-w-0">
                  <Phone className="h-4 w-4 text-zinc-400 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-xs font-medium text-zinc-500">Phone</dt>
                    <dd className="mt-0.5 font-mono text-sm font-medium tabular-nums text-zinc-950">
                      <a
                        href={`tel:${AUTHOR_INFO.phone}`}
                        className="hover:text-blue-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                      >
                        {AUTHOR_INFO.phone}
                      </a>
                    </dd>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(AUTHOR_INFO.phone, 'phone')}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs font-medium text-zinc-700 whitespace-nowrap shrink-0 transition-colors hover:bg-zinc-100 hover:text-zinc-950 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Gmail */}
              <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="h-4 w-4 text-zinc-400 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-xs font-medium text-zinc-500">Gmail</dt>
                    <dd className="mt-0.5 truncate text-sm font-medium text-zinc-950">
                      <a
                        href={`mailto:${AUTHOR_INFO.email}`}
                        className="hover:text-blue-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                      >
                        {AUTHOR_INFO.email}
                      </a>
                    </dd>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(AUTHOR_INFO.email, 'email')}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs font-medium text-zinc-700 whitespace-nowrap shrink-0 transition-colors hover:bg-zinc-100 hover:text-zinc-950 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Instagram */}
              <div className="flex items-center justify-between gap-4 px-5 py-4">
                <div className="min-w-0">
                  <dt className="text-xs font-medium text-zinc-500">Instagram</dt>
                  <dd className="mt-0.5 text-sm font-medium text-zinc-950">
                    {AUTHOR_INFO.instagramHandle}
                  </dd>
                </div>
                <a
                  href={AUTHOR_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs font-medium text-zinc-700 whitespace-nowrap shrink-0 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <span>Visit Profile</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Facebook */}
              <div className="flex items-center justify-between gap-4 px-5 py-4">
                <div className="min-w-0">
                  <dt className="text-xs font-medium text-zinc-500">Facebook</dt>
                  <dd className="mt-0.5 text-sm font-medium text-zinc-950">
                    {AUTHOR_INFO.facebookLabel}
                  </dd>
                </div>
                <a
                  href={AUTHOR_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs font-medium text-zinc-700 whitespace-nowrap shrink-0 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <span>Visit Profile</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </dl>
          </div>

          {/* Interactive Reader Reflections */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-8">
              <p className="text-xs font-medium text-zinc-500">
                Reader Reflections
              </p>
              <h3 className="mt-2 font-editorial text-2xl font-semibold text-zinc-950">
                Share Your Thoughts on This Run
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                React to a turning point or leave a personal note for Eugene
                saved locally in your browser.
              </p>

              {/* Quick Interactive Reaction Buttons */}
              <div className="mt-5 flex flex-wrap gap-2">
                {REACTION_TOPICS.map((topic) => {
                  const active = Boolean(userReacted[topic.id]);
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => handleToggleReaction(topic.id)}
                      aria-pressed={active}
                      className={`inline-flex h-10 items-center gap-2 rounded-lg border px-3.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                        active
                          ? 'border-blue-700 bg-blue-50 text-blue-800'
                          : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100'
                      }`}
                    >
                      <span>{topic.label}</span>
                      <span className="font-mono tabular-nums text-zinc-500">
                        {reactions[topic.id]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleSubmitNote} className="mt-7 space-y-4">
                <div>
                  <label
                    htmlFor="reader-name"
                    className="block text-xs font-medium text-zinc-700"
                  >
                    Your Name
                  </label>
                  <input
                    id="reader-name"
                    type="text"
                    value={readerName}
                    onChange={(e) => setReaderName(e.target.value)}
                    placeholder="e.g., Marco, Classmate, Teammate"
                    className="mt-1.5 h-11 w-full rounded-lg border border-zinc-200 bg-white px-3.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-blue-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reader-message"
                    className="block text-xs font-medium text-zinc-700"
                  >
                    Note or Memory
                  </label>
                  <textarea
                    id="reader-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write a reflection about the Game 1 comeback or your own intramurals memory..."
                    className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-blue-700 focus:outline-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-zinc-950 px-5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-700 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
                  <span>Post Note</span>
                </button>
              </form>

              <div className="mt-8 border-t border-zinc-200 pt-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-zinc-900">
                    Visitor Notes
                  </span>
                  <span className="font-mono text-xs tabular-nums text-zinc-500">
                    {notes.length} {notes.length === 1 ? 'note' : 'notes'}
                  </span>
                </div>

                {notes.length === 0 ? (
                  <p className="mt-3 text-sm text-zinc-500">
                    No notes posted yet. Be the first reader to leave a memory
                    above.
                  </p>
                ) : (
                  <ul className="mt-4 space-y-4">
                    {notes.map((note) => (
                      <li
                        key={note.id}
                        className="rounded-lg border border-zinc-200 bg-zinc-50 p-4"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-zinc-900">
                            {note.readerName}
                          </span>
                          <span className="text-zinc-500">{note.createdAt}</span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-zinc-700">
                          {note.message}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
