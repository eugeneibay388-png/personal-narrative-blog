import {FormEvent, useEffect, useMemo, useState} from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  LogIn,
  LogOut,
  Mail,
  MessageSquarePlus,
  Phone,
  Trash2,
} from 'lucide-react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
} from 'firebase/firestore';
import {AUTHOR_INFO, IMAGES} from '../data/narrative';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import {EditorialImage} from './EditorialImage';

interface SharedComment {
  id: string;
  authorUid: string;
  authorName: string;
  message: string;
  status: 'published';
  createdAt: Timestamp | null;
}

interface ReactionVoteDoc {
  id: string;
  topicId: TopicId;
  authorUid: string;
}

const REACTION_TOPICS = [
  {id: 'johnson', label: 'Clutch 4-Man Johnson Crash'},
  {id: 'swap', label: 'Roster Swaps Are Tough'},
  {id: 'memorable', label: 'Unforgettable Intramurals'},
] as const;

type TopicId = (typeof REACTION_TOPICS)[number]['id'];

const MAX_NAME_LENGTH = 60;
const MAX_MESSAGE_LENGTH = 600;
const ADMIN_EMAIL = 'eugeneibay388@gmail.com';

export function AuthorContact() {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [comments, setComments] = useState<SharedComment[]>([]);
  const [loadingComments, setLoadingComments] = useState(true);
  const [votes, setVotes] = useState<ReactionVoteDoc[]>([]);

  const [readerName, setReaderName] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (currentUser?.displayName) {
        setReaderName((prev) =>
          prev.trim()
            ? prev
            : currentUser.displayName!.slice(0, MAX_NAME_LENGTH)
        );
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!authReady) return;

    const commentsQuery = query(
      collection(db, 'comments'),
      where('status', '==', 'published'),
      limit(100)
    );

    const unsubComments = onSnapshot(
      commentsQuery,
      (snapshot) => {
        const items: SharedComment[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            authorUid: String(data.authorUid ?? ''),
            authorName: String(data.authorName ?? 'Reader'),
            message: String(data.message ?? ''),
            status: 'published',
            createdAt:
              data.createdAt instanceof Timestamp ? data.createdAt : null,
          };
        });

        items.sort((a, b) => {
          const timeA = a.createdAt ? a.createdAt.toMillis() : Date.now();
          const timeB = b.createdAt ? b.createdAt.toMillis() : Date.now();
          return timeB - timeA;
        });

        setComments(items);
        setLoadingComments(false);
      },
      (error) => {
        setLoadingComments(false);
        handleFirestoreError(error, OperationType.LIST, 'comments');
      }
    );

    const votesQuery = query(
      collection(db, 'reactionVotes'),
      where('topicId', 'in', ['johnson', 'swap', 'memorable']),
      limit(500)
    );

    const unsubVotes = onSnapshot(
      votesQuery,
      (snapshot) => {
        const voteItems: ReactionVoteDoc[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            topicId: data.topicId as TopicId,
            authorUid: String(data.authorUid ?? ''),
          };
        });
        setVotes(voteItems);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'reactionVotes');
      }
    );

    return () => {
      unsubComments();
      unsubVotes();
    };
  }, [authReady]);

  const reactionCounts = useMemo(() => {
    const counts: Record<TopicId, number> = {
      johnson: 0,
      swap: 0,
      memorable: 0,
    };
    for (const v of votes) {
      if (v.topicId in counts) {
        counts[v.topicId] += 1;
      }
    }
    return counts;
  }, [votes]);

  const userReacted = useMemo(() => {
    const map: Record<TopicId, boolean> = {
      johnson: false,
      swap: false,
      memorable: false,
    };
    if (!user) return map;
    for (const v of votes) {
      if (v.authorUid === user.uid && v.topicId in map) {
        map[v.topicId] = true;
      }
    }
    return map;
  }, [votes, user]);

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

  const handleSignIn = async () => {
    setFormError('');
    setAuthBusy(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const msg =
        error instanceof Error ? error.message : 'Unable to sign in right now.';
      if (!msg.includes('popup-closed-by-user')) {
        setFormError('Google sign-in could not be completed. Please try again.');
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch {
      setFormError('Could not sign out cleanly. Please refresh and try again.');
    }
  };

  const handleToggleReaction = async (topicId: TopicId) => {
    if (!user) {
      await handleSignIn();
      return;
    }

    const voteDocId = `${topicId}_${user.uid}`;
    const votePath = `reactionVotes/${voteDocId}`;
    const alreadyReacted = userReacted[topicId];

    try {
      if (alreadyReacted) {
        await deleteDoc(doc(db, 'reactionVotes', voteDocId));
      } else {
        await setDoc(doc(db, 'reactionVotes', voteDocId), {
          topicId,
          authorUid: user.uid,
          createdAt: serverTimestamp(),
        });
      }
    } catch (error) {
      handleFirestoreError(
        error,
        alreadyReacted ? OperationType.DELETE : OperationType.CREATE,
        votePath
      );
    }
  };

  const handleSubmitNote = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) {
      setFormError('Please sign in with Google first to post a shared note.');
      return;
    }

    const trimmedName = readerName.trim().slice(0, MAX_NAME_LENGTH);
    const trimmedMessage = message.trim().slice(0, MAX_MESSAGE_LENGTH);

    if (!trimmedName || !trimmedMessage) {
      setFormError('Please enter both your name and a short note.');
      return;
    }

    setSubmitting(true);
    setFormError('');
    try {
      await addDoc(collection(db, 'comments'), {
        authorUid: user.uid,
        authorName: trimmedName,
        message: trimmedMessage,
        status: 'published',
        createdAt: serverTimestamp(),
      });
      setMessage('');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'comments');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    try {
      await deleteDoc(doc(db, 'comments', commentId));
    } catch (error) {
      handleFirestoreError(
        error,
        OperationType.DELETE,
        `comments/${commentId}`
      );
    }
  };

  const isAdminUser =
    Boolean(user?.emailVerified) && user?.email === ADMIN_EMAIL;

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
                  <Phone
                    className="h-4 w-4 text-zinc-400 shrink-0"
                    aria-hidden="true"
                  />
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
                      <Check
                        className="h-3.5 w-3.5 text-emerald-700"
                        aria-hidden="true"
                      />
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
                  <Mail
                    className="h-4 w-4 text-zinc-400 shrink-0"
                    aria-hidden="true"
                  />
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
                      <Check
                        className="h-3.5 w-3.5 text-emerald-700"
                        aria-hidden="true"
                      />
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
                  <dt className="text-xs font-medium text-zinc-500">
                    Instagram
                  </dt>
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
                  <dt className="text-xs font-medium text-zinc-500">
                    Facebook
                  </dt>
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

          {/* Shared Reader Reflections */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-medium text-zinc-500">
                  Shared Reader Reflections
                </p>
                {user ? (
                  <div className="flex items-center gap-3 text-xs">
                    <span className="text-zinc-600">
                      Signed in as{' '}
                      <strong className="font-semibold text-zinc-950">
                        {user.displayName || 'Reader'}
                      </strong>
                    </span>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="inline-flex items-center gap-1 font-medium text-zinc-600 hover:text-zinc-950 cursor-pointer"
                    >
                      <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Sign out</span>
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={authBusy}
                    onClick={handleSignIn}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs font-semibold text-zinc-900 whitespace-nowrap shrink-0 transition-colors hover:bg-zinc-100 cursor-pointer disabled:opacity-60"
                  >
                    <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {authBusy ? 'Signing in...' : 'Sign in with Google'}
                    </span>
                  </button>
                )}
              </div>

              <h3 className="mt-2 font-editorial text-2xl font-semibold text-zinc-950">
                Share Your Thoughts on This Run
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                All notes and reaction counts sync in real time so every visitor
                can read and join the conversation.
              </p>

              {/* Quick Interactive Reaction Buttons */}
              <div className="mt-5 flex flex-wrap gap-2">
                {REACTION_TOPICS.map((topic) => {
                  const active = userReacted[topic.id];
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
                        {reactionCounts[topic.id]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {user ? (
                <form onSubmit={handleSubmitNote} className="mt-7 space-y-4">
                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="reader-name"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        Display Name
                      </label>
                      <span className="font-mono text-[11px] tabular-nums text-zinc-400">
                        {readerName.length}/{MAX_NAME_LENGTH}
                      </span>
                    </div>
                    <input
                      id="reader-name"
                      type="text"
                      maxLength={MAX_NAME_LENGTH}
                      value={readerName}
                      onChange={(e) => setReaderName(e.target.value)}
                      placeholder="e.g., Marco, Classmate, Teammate"
                      className="mt-1.5 h-11 w-full rounded-lg border border-zinc-200 bg-white px-3.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-blue-700 focus:outline-none"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="reader-message"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        Note or Memory
                      </label>
                      <span className="font-mono text-[11px] tabular-nums text-zinc-400">
                        {message.length}/{MAX_MESSAGE_LENGTH}
                      </span>
                    </div>
                    <textarea
                      id="reader-message"
                      rows={3}
                      maxLength={MAX_MESSAGE_LENGTH}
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
                    disabled={submitting}
                    className="inline-flex h-11 items-center gap-2 rounded-lg bg-zinc-950 px-5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-700 cursor-pointer disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
                    <span>{submitting ? 'Posting...' : 'Post Shared Note'}</span>
                  </button>
                </form>
              ) : (
                <div className="mt-7 rounded-xl border border-zinc-200 bg-zinc-50 p-5">
                  <p className="text-sm leading-relaxed text-zinc-700">
                    Sign in with Google to post a comment or react to a turning
                    point. Anyone visiting the blog can read the discussion
                    below.
                  </p>
                  {formError && (
                    <p
                      role="alert"
                      className="mt-2 text-xs font-medium text-red-700"
                    >
                      {formError}
                    </p>
                  )}
                  <button
                    type="button"
                    disabled={authBusy}
                    onClick={handleSignIn}
                    className="mt-4 inline-flex h-11 items-center gap-2 rounded-lg bg-zinc-950 px-5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-700 cursor-pointer disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    <LogIn className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {authBusy
                        ? 'Signing in...'
                        : 'Sign in with Google to Comment'}
                    </span>
                  </button>
                </div>
              )}

              <div className="mt-8 border-t border-zinc-200 pt-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-zinc-900">
                    Visitor Notes
                  </span>
                  <span className="font-mono text-xs tabular-nums text-zinc-500">
                    {comments.length}{' '}
                    {comments.length === 1 ? 'note' : 'notes'}
                  </span>
                </div>

                {loadingComments ? (
                  <p className="mt-3 text-sm text-zinc-500">
                    Loading shared comments...
                  </p>
                ) : comments.length === 0 ? (
                  <p className="mt-3 text-sm text-zinc-500">
                    No shared notes yet. Sign in above to be the first reader to
                    leave a reflection.
                  </p>
                ) : (
                  <ul className="mt-4 space-y-4">
                    {comments.map((note) => {
                      const canDelete =
                        Boolean(user) &&
                        (user?.uid === note.authorUid || isAdminUser);
                      const formattedDate = note.createdAt
                        ? note.createdAt.toDate().toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })
                        : 'Just now';

                      return (
                        <li
                          key={note.id}
                          className="rounded-lg border border-zinc-200 bg-zinc-50 p-4"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-semibold text-zinc-900">
                              {note.authorName}
                            </span>
                            <div className="flex items-center gap-3">
                              <span className="text-zinc-500">
                                {formattedDate}
                              </span>
                              {canDelete && (
                                <button
                                  type="button"
                                  onClick={() => handleDeleteComment(note.id)}
                                  aria-label={`Delete note by ${note.authorName}`}
                                  className="inline-flex items-center text-zinc-400 hover:text-red-700 cursor-pointer"
                                >
                                  <Trash2
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                </button>
                              )}
                            </div>
                          </div>
                          <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-zinc-700">
                            {note.message}
                          </p>
                        </li>
                      );
                    })}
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
