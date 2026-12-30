"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  ImagePlus,
  Menu,
  Search,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import {
  categories,
  photos,
  templates,
  vibes,
  words,
  samplePhotos,
  slots,
  type Photo,
  type Template,
} from "./data";
import { clearLocal, getLocal, readPhoto, saveLocal } from "./storage";
const Editor = dynamic(() => import("./editor"), {
  ssr: false,
  loading: () => <div className="loading">Opening your studio…</div>,
});
type Stage = "home" | "quiz" | "gallery" | "layout" | "editor";
type Draft = {
  stage: Stage;
  question: number;
  focus: string[];
  goals: Record<string, string[]>;
  custom: Record<string, string>;
  vibe: string;
  word: string;
  selected: string[];
  uploads: Photo[];
  template: string;
  orientation: "portrait" | "landscape";
  revision: number;
};
const fresh: Draft = {
  stage: "home",
  question: 0,
  focus: [],
  goals: {},
  custom: {},
  vibe: "",
  word: "",
  selected: [],
  uploads: [],
  template: "main",
  orientation: "portrait",
  revision: 0,
};
const steps = ["Discover", "Collect", "Layout", "Create"];
function BoardPreview({
  template,
  items = samplePhotos,
  landscape = false,
}: {
  template: Template;
  items?: Photo[];
  landscape?: boolean;
}) {
  let images = items.slice(0, 12);
  return (
    <div
      className={"board-preview " + (landscape ? "landscape" : "")}
      style={{ background: template.bg, color: template.ink }}
    >
      <div className="board-title" style={{ fontFamily: template.font }}>
        MY 2027
      </div>
      <div className="board-sub" style={{ background: template.accent }}>
        THE YEAR I BECOME
      </div>
      {slots(images.length, template.layout, landscape).map((s, i) => (
        <div
          className="preview-image"
          key={i}
          style={{
            left: s.x * 100 + "%",
            top: s.y * 100 + "%",
            width: s.w * 100 + "%",
            height: s.h * 100 + "%",
            transform: "rotate(" + s.angle + "deg)",
            border: template.layout === "scrap" ? "2px solid white" : "none",
          }}
        >
          <img src={images[i].src} alt="" />
        </div>
      ))}
      <div className="board-quote">Everything I dream of, I work towards.</div>
    </div>
  );
}
function Logo() {
  return (
    <span className="brand-logo">
      <span className="logo-star">✳</span>
      <span>
        visionary<span className="logo-year">2027.</span>
      </span>
    </span>
  );
}
function Home({
  start,
  resume,
  hasDraft,
}: {
  start: () => void;
  resume: () => void;
  hasDraft: boolean;
}) {
  const [menu, setMenu] = useState(false);
  return (
    <>
      <header className="nav">
        <a href="#" aria-label="Visionary 2027 home">
          <Logo />
        </a>
        <nav className={menu ? "open" : ""}>
          <a href="#how" onClick={() => setMenu(false)}>
            How it works
          </a>
          <a href="#templates" onClick={() => setMenu(false)}>
            Explore layouts
          </a>
          <a href="#why" onClick={() => setMenu(false)}>
            Why a vision board?
          </a>
        </nav>
        <div className="nav-actions">
          <button className="solid nav-cta" onClick={hasDraft ? resume : start}>
            {hasDraft ? "Resume my board" : "Start creating"}{" "}
            <ArrowRight size={17} />
          </button>
          <button
            className="menu-button icon-btn"
            aria-label="Toggle menu"
            onClick={() => setMenu(!menu)}
          >
            <Menu />
          </button>
        </div>
      </header>
      <main>
        <section className="hero">
          <div className="hero-inner">
            <motion.div
              className="hero-copy"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="hero-kicker">
                <span>✦</span> A NEW YEAR, A NEW VISION.
              </div>
              <h1>
                Make <span className="year-outline">2027</span>
                <br />
                your{" "}
                <span className="hero-pink">
                  YEAR<span className="period">.</span>
                </span>
              </h1>
              <p className="tagline">Design your year before it happens.</p>
              <p className="hero-description">
                Turn big dreams into a little daily reminder. Discover your
                goals, collect the visuals that inspire you, and create a vision
                board that feels like you.
              </p>
              <div className="hero-actions">
                <button
                  className="solid hero-button"
                  onClick={hasDraft ? resume : start}
                >
                  {hasDraft
                    ? "Resume my vision board"
                    : "Create my vision board"}
                  <ArrowRight size={21} />
                </button>
                {hasDraft && (
                  <button className="text-btn" onClick={start}>
                    Start fresh
                  </button>
                )}
              </div>
              <span className="hero-meta">
                <Check size={16} /> Free to create <span>•</span> No signup{" "}
                <span>•</span> Print-ready A4
              </span>
            </motion.div>
            <motion.div
              className="hero-art"
              initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <div className="art-bg">
                <div className="art-grid" />
                <div className="art-caption">THE FUTURE IS YOURS ✦</div>
              </div>
              <div className="art-photo ap1">
                <img src="/photos/paris.jpg" alt="Dream trip to Paris" />
                <span>GO PLACES.</span>
              </div>
              <div className="art-photo ap2">
                <img src="/photos/career.jpg" alt="Creative workspace" />
                <span>BUILD IT.</span>
              </div>
              <div className="art-photo ap3">
                <img src="/photos/beach.jpg" alt="Sunlit beach" />
                <span>LIVE MORE.</span>
              </div>
              <div className="art-photo ap4">
                <img src="/photos/flowers.jpg" alt="Beautiful blooms" />
                <span>GROW.</span>
              </div>
              <div className="art-note">
                <span>dear future me,</span>
                <strong>
                  we’re doing
                  <br />
                  this!
                </strong>
                <span className="note-star">✷</span>
              </div>
              <div className="art-sticker smile">☺</div>
              <div className="art-sticker burst">✳</div>
              <div className="art-sticker year">2027</div>
              <div className="art-sticker tiny-star">✦</div>
              <span className="art-doodle">dream BIG!</span>
            </motion.div>
          </div>
        </section>
        <div className="marquee" aria-hidden="true">
          <div>
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i}>
                DREAM BIG <b>✷</b> STAY CURIOUS <b>✷</b> MAKE IT HAPPEN <b>✷</b>{" "}
                YOUR YEAR, YOUR RULES <b>✷</b>
              </span>
            ))}
          </div>
        </div>
        <section id="how" className="how section-pad">
          <div className="section-heading">
            <h2>
              From dream
              <br />
              to <em>reality.</em>
            </h2>
            <p>Four little steps to a big, beautiful year.</p>
          </div>
          <div className="how-grid">
            {[
              [
                "✷",
                "Find your focus",
                "Tell us what matters to you.",
                "#ffc2d8",
              ],
              [
                "☀",
                "Collect your vibe",
                "Pick images that feel like your future.",
                "#ffdf59",
              ],
              [
                "✿",
                "Make it yours",
                "Choose a layout and get creative.",
                "#c7b4ff",
              ],
              [
                "♡",
                "Bring it to life",
                "Download your board, print it, live it.",
                "#daf76c",
              ],
            ].map(([symbol, name, desc, color]) => (
              <motion.div
                whileHover={{ y: -6, rotate: -1 }}
                key={name}
                className="how-card"
                style={{ background: color }}
              >
                <span className="how-icon">{symbol}</span>
                <h3>{name}</h3>
                <p>{desc}</p>
              </motion.div>
            ))}
          </div>
        </section>
        <section id="templates" className="templates-home section-pad">
          <div className="section-heading">
            <h2>
              Pick a <em>vibe.</em>
            </h2>
            <p>Six original looks. A million ways to make them yours.</p>
          </div>
          <div className="home-template-grid">
            {templates.map((t) => (
              <button className="home-template" key={t.id} onClick={start}>
                <BoardPreview template={t} />
                <span>
                  {t.name}
                  <ArrowRight size={17} />
                </span>
              </button>
            ))}
          </div>
        </section>
        <section id="why" className="final-home section-pad">
          <div className="final-flower">✿</div>
          <h2>
            2027 is yours.
            <br />
            <em>Make it count.</em>
          </h2>
          <p>Give your goals a place in your everyday life.</p>
          <button
            className="solid hero-button"
            onClick={hasDraft ? resume : start}
          >
            Let's make my board <ArrowRight />
          </button>
        </section>
      </main>
      <footer>
        <Logo />
        <p>Design your year before it happens.</p>
        <span>Made for dreamers. © 2027 Visionary</span>
        <p className="mt-3 text-sm font-semibold">
  Built with ❤️ by{" "}
  <span className="font-bold underline underline-offset-4">
    Varun Gehlot
  </span>
</p>
      </footer>
    </>
  );
}
export default function Page() {
  const [draft, setDraft] = useState<Draft>(fresh),
    [loaded, setLoaded] = useState(false),
    [showHome, setShowHome] = useState(true),
    [query, setQuery] = useState(""),
    [filter, setFilter] = useState("For you"),
    [notice, setNotice] = useState(""),
    [completed, setCompleted] = useState(false),
    [reset, setReset] = useState(false);
  const upload = useRef<HTMLInputElement>(null);
  const focused = useMemo(
    () => categories.filter((c) => draft.focus.includes(c.name)),
    [draft.focus],
  );
  const quizCount = focused.length + 3;
  const allPhotos = useMemo(
    () => [...draft.uploads, ...photos],
    [draft.uploads],
  );
  const picked = useMemo(
    () =>
      draft.selected
        .map((id) => allPhotos.find((p) => p.id === id))
        .filter((p): p is Photo => !!p),
    [draft.selected, allPhotos],
  );
  const selectedTemplate =
    templates.find((t) => t.id === draft.template) ?? templates[0];
  useEffect(() => {
    getLocal<Draft>("journey")
      .then((d) => {
        if (d) {
          setDraft({ ...fresh, ...d });
        }
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  }, []);
  useEffect(() => {
    if (loaded && draft.stage !== "home")
      saveLocal("journey", draft).catch(() =>
        setNotice("Browser storage is full. Download before leaving."),
      );
  }, [draft, loaded]);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [draft.stage, showHome]);
  if (!loaded)
    return (
      <div className="loading">
        <span>✳</span> Visionary 2027
      </div>
    );
  const change = (p: Partial<Draft>) => setDraft((d) => ({ ...d, ...p }));
  const go = (stage: Stage) => {
    setShowHome(false);
    change({ stage });
    setNotice("");
  };
  const begin = () => {
    if (draft.stage !== "home") {
      setReset(true);
      return;
    }
    setDraft({ ...fresh, stage: "quiz" });
    setShowHome(false);
  };
  const restart = async () => {
    await clearLocal().catch(() => {});
    setDraft({ ...fresh, stage: "quiz", revision: Date.now() });
    setShowHome(false);
    setReset(false);
    setCompleted(false);
    setQuery("");
    setFilter("For you");
  };
  const toggle = (field: "focus", value: string) => {
    const list = draft[field];
    change({
      [field]: list.includes(value)
        ? list.filter((v) => v !== value)
        : [...list, value],
    });
  };
  const goalToggle = (key: string, g: string) => {
    const current = draft.goals[key] ?? [];
    change({
      goals: {
        ...draft.goals,
        [key]: current.includes(g)
          ? current.filter((x) => x !== g)
          : [...current, g],
      },
    });
  };
  const pick = (p: Photo) => {
    if (draft.selected.includes(p.id))
      change({ selected: draft.selected.filter((id) => id !== p.id) });
    else if (draft.selected.length < 12)
      change({ selected: [...draft.selected, p.id] });
    else
      setNotice(
        "Your board holds up to 12 photos. Deselect one to add another.",
      );
  };
  const addFiles = async (files: FileList | null) => {
    if (!files) return;
    const newPhotos: Photo[] = [];
    for (const file of Array.from(files).slice(
      0,
      Math.max(0, 12 - draft.selected.length),
    )) {
      try {
        const src = await readPhoto(file);
        newPhotos.push({
          id: crypto.randomUUID(),
          title: file.name.replace(/\.[^.]+$/, ""),
          category: "Uploads",
          tags: "personal uploaded photo",
          src,
        });
      } catch (e) {
        setNotice((e as Error).message);
      }
    }
    if (newPhotos.length)
      change({
        uploads: [...draft.uploads, ...newPhotos],
        selected: [...draft.selected, ...newPhotos.map((p) => p.id)],
      });
  };
  const currentStep =
    draft.stage === "quiz"
      ? 0
      : draft.stage === "gallery"
        ? 1
        : draft.stage === "layout"
          ? 2
          : 3;
  const ranked = allPhotos
    .filter((p) => {
      const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean),
        hay = (p.title + " " + p.tags + " " + p.category).toLowerCase();
      return (
        (filter === "For you" ||
          filter === "All photos" ||
          filter === p.category) &&
        terms.every((t) => hay.includes(t))
      );
    })
    .sort((a, b) => {
      if (filter !== "For you") return 0;
      const goalText =
        Object.entries(draft.goals)
          .filter(([k]) => draft.focus.includes(k))
          .flatMap(([, g]) => g)
          .join(" ") +
        " " +
        Object.entries(draft.custom)
          .filter(([k]) => draft.focus.includes(k))
          .map(([, v]) => v)
          .join(" ");
      const tokens = goalText
        .toLowerCase()
        .split(/\W+/)
        .filter((t) => t.length > 3);
      const score = (p: Photo) =>
        (draft.focus.includes(p.category) ? 12 : 0) +
        tokens.filter((t) => (p.tags + " " + p.title).toLowerCase().includes(t))
          .length *
          2 +
        (p.category === "Uploads" ? 20 : 0);
      return score(b) - score(a);
    });
  const question = draft.question;
  const activeCat =
    question > 0 && question <= focused.length ? focused[question - 1] : null;
  const nextQuiz = () => {
    if (question >= quizCount - 1) {
      const recommended: Record<string, string> = {
        "Bold & ambitious": "main",
        "Soft & peaceful": "soft",
        "Adventurous & free": "retro",
        "Creative & colorful": "future",
        "Minimal & focused": "locked",
        "Balanced & happy": "minimal",
      };
      change({ stage: "gallery", template: recommended[draft.vibe] ?? "main" });
      setFilter("For you");
    } else change({ question: question + 1 });
  };
  const backQuiz = () => {
    if (question === 0) setShowHome(true);
    else change({ question: question - 1 });
  };
  const chooseLayout = () => {
    go("layout");
  };
  const openEditor = () => {
    go("editor");
  };
  const draftKey = [
    draft.revision,
    draft.template,
    draft.orientation,
    draft.word,
    draft.selected.join(","),
  ].join("|");
  return (
    <>
      <AnimatePresence mode="wait">
        {showHome || draft.stage === "home" ? (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Home
              start={begin}
              resume={() => setShowHome(false)}
              hasDraft={draft.stage !== "home"}
            />
          </motion.div>
        ) : (
          <motion.div
            key={draft.stage}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -14 }}
            transition={{ duration: 0.22 }}
            className="journey"
          >
            <header className="journey-nav">
              <button className="logo-button" onClick={() => setShowHome(true)}>
                <Logo />
              </button>
              <div className="stepper">
                {steps.map((s, i) => (
                  <div
                    key={s}
                    className={
                      "step " +
                      (i === currentStep
                        ? "current"
                        : i < currentStep
                          ? "past"
                          : "")
                    }
                  >
                    <span>{i < currentStep ? <Check size={14} /> : i + 1}</span>
                    <b>{s}</b>
                  </div>
                ))}
              </div>
              <button
                className="plain home-link"
                onClick={() => setShowHome(true)}
              >
                Save & exit <X size={17} />
              </button>
            </header>
            {notice && (
              <div className="notice" role="status">
                {notice}
                <button onClick={() => setNotice("")} aria-label="Dismiss">
                  <X size={16} />
                </button>
              </div>
            )}
            {draft.stage === "quiz" && (
              <div className="quiz-page">
                <div className="quiz-sheet">
                  <div className="quiz-top">
                    <button className="plain" onClick={backQuiz}>
                      <ChevronLeft size={20} /> Back
                    </button>
                    <span>
                      Question {question + 1} of {quizCount}
                    </span>
                    <span>✳</span>
                  </div>
                  <div className="progress-track">
                    <motion.div
                      animate={{
                        width: ((question + 1) / quizCount) * 100 + "%",
                      }}
                    />
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={question}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="quiz-body"
                    >
                      {question === 0 ? (
                        <>
                          <span className="question-label">
                            LET'S TALK ABOUT YOU
                          </span>
                          <h1>
                            What's your <em>2027</em>
                            <br />
                            looking like?
                          </h1>
                          <p>
                            Pick the areas you'd love to focus on. Choose as
                            many as you want.
                          </p>
                          <div className="category-grid">
                            {categories.map((c) => (
                              <button
                                key={c.name}
                                className={
                                  "category-card " +
                                  (draft.focus.includes(c.name)
                                    ? "selected"
                                    : "")
                                }
                                style={{ background: c.color }}
                                onClick={() => toggle("focus", c.name)}
                              >
                                <span className="category-icon">{c.emoji}</span>
                                <strong>{c.name}</strong>
                                <span className="check-circle">
                                  {draft.focus.includes(c.name) && (
                                    <Check size={18} />
                                  )}
                                </span>
                              </button>
                            ))}
                          </div>
                        </>
                      ) : activeCat ? (
                        <>
                          <span className="question-label">
                            {activeCat.name.toUpperCase()}
                          </span>
                          <h1>
                            What are you <em>dreaming</em> of?
                          </h1>
                          <p>
                            Select the goals that feel right for you, or write
                            your own.
                          </p>
                          <div className="choice-grid">
                            {activeCat.goals.map((g) => (
                              <button
                                key={g}
                                className={
                                  "choice " +
                                  ((draft.goals[activeCat.name] ?? []).includes(
                                    g,
                                  )
                                    ? "selected"
                                    : "")
                                }
                                onClick={() => goalToggle(activeCat.name, g)}
                              >
                                <span>{g}</span>
                                <span className="check-circle">
                                  {(draft.goals[activeCat.name] ?? []).includes(
                                    g,
                                  ) && <Check size={18} />}
                                </span>
                              </button>
                            ))}
                          </div>
                          <label className="field custom-goal">
                            Something else?
                            <textarea
                              placeholder="Write your own dream here…"
                              value={draft.custom[activeCat.name] ?? ""}
                              onChange={(e) =>
                                change({
                                  custom: {
                                    ...draft.custom,
                                    [activeCat.name]: e.target.value,
                                  },
                                })
                              }
                            />
                          </label>
                        </>
                      ) : question === focused.length + 1 ? (
                        <>
                          <span className="question-label">THE VIBE CHECK</span>
                          <h1>
                            How do you want to <em>feel?</em>
                          </h1>
                          <p>
                            Choose the energy you want to bring into your year.
                          </p>
                          <div className="choice-grid">
                            {vibes.map((v, i) => (
                              <button
                                style={{ background: categories[i].color }}
                                key={v}
                                className={
                                  "choice " +
                                  (draft.vibe === v ? "selected" : "")
                                }
                                onClick={() => change({ vibe: v })}
                              >
                                {v}
                                <span className="check-circle">
                                  {draft.vibe === v && <Check size={18} />}
                                </span>
                              </button>
                            ))}
                          </div>
                        </>
                      ) : (
                        <>
                          <span className="question-label">
                            YOUR WORD OF THE YEAR
                          </span>
                          <h1>
                            One word. <em>Big energy.</em>
                          </h1>
                          <p>
                            Give 2027 a theme. This word will go on your board.
                          </p>
                          <div className="word-grid">
                            {words.map((w) => (
                              <button
                                key={w}
                                className={draft.word === w ? "selected" : ""}
                                onClick={() => change({ word: w })}
                              >
                                {w}
                              </button>
                            ))}
                          </div>
                          <label className="field custom-goal">
                            Or write your own
                            <input
                              maxLength={35}
                              value={draft.word}
                              onChange={(e) => change({ word: e.target.value })}
                              placeholder="Your word for 2027"
                            />
                          </label>
                        </>
                      )}
                    </motion.div>
                  </AnimatePresence>
                  <div className="quiz-bottom">
                    <button
                      className="text-btn"
                      disabled={question === 0 && draft.focus.length === 0}
                      onClick={nextQuiz}
                    >
                      Skip this question
                    </button>
                    <button
                      className="solid"
                      disabled={question === 0 && draft.focus.length === 0}
                      onClick={nextQuiz}
                    >
                      {question === quizCount - 1
                        ? "Find my images"
                        : "Continue"}{" "}
                      <ArrowRight size={19} />
                    </button>
                  </div>
                </div>
                <div className="quiz-doodle">✷</div>
              </div>
            )}
            {draft.stage === "gallery" && (
              <main className="gallery-page section-pad">
                <div className="flow-heading">
                  <button className="plain" onClick={() => go("quiz")}>
                    <ChevronLeft size={19} /> Back to goals
                  </button>
                  <h1>
                    Find your <em>vibe.</em> <span>✷</span>
                  </h1>
                  <p>
                    Choose 3–12 pictures that bring your dreams to life. Your
                    recommendations are based on your goals.
                  </p>
                </div>
                <div className="gallery-controls">
                  <div className="search-field">
                    <Search size={20} />
                    <input
                      placeholder="Search travel, study, fitness…"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                    {query && (
                      <button
                        aria-label="Clear search"
                        onClick={() => setQuery("")}
                      >
                        <X size={16} />
                      </button>
                    )}
                  </div>
                  <button
                    className="outline"
                    onClick={() => upload.current?.click()}
                  >
                    <Upload size={18} /> Upload your photos
                  </button>
                  <input
                    hidden
                    type="file"
                    accept="image/*"
                    multiple
                    ref={upload}
                    onChange={(e) => {
                      void addFiles(e.target.files);
                      e.target.value = "";
                    }}
                  />
                </div>
                <div className="filter-row">
                  {[
                    "For you",
                    "All photos",
                    ...categories.map((c) => c.name),
                    ...(draft.uploads.length ? ["Uploads"] : []),
                  ].map((f) => (
                    <button
                      className={f === filter ? "active" : ""}
                      key={f}
                      onClick={() => setFilter(f)}
                    >
                      {f}
                    </button>
                  ))}
                </div>
                <div className="gallery-grid">
                  {ranked.map((p, i) => (
                    <motion.button
                      layout
                      key={p.id}
                      className={
                        "photo-card " +
                        (draft.selected.includes(p.id) ? "selected" : "")
                      }
                      onClick={() => pick(p)}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: Math.min(i * 0.018, 0.25) }}
                    >
                      <img src={p.src} alt={p.title} loading="lazy" />
                      <span className="photo-check">
                        {draft.selected.includes(p.id) ? (
                          <Check size={20} />
                        ) : (
                          <PlusIcon />
                        )}
                      </span>
                      <span className="photo-caption">{p.title}</span>
                    </motion.button>
                  ))}
                </div>
                {!ranked.length && (
                  <div className="empty-state">
                    No matching pictures. Try another keyword or upload your own
                    image.
                  </div>
                )}
                <p className="image-credit">
                  Curated photography from{" "}
                  <a
                    href="https://unsplash.com/license"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Unsplash (license)
                  </a>
                  . You can also upload images you own or have permission to
                  use.
                </p>
                <div className="selection-bar">
                  <div className="selected-thumbs">
                    {picked.slice(0, 5).map((p) => (
                      <button
                        key={p.id}
                        title={"Remove " + p.title}
                        onClick={() => pick(p)}
                      >
                        <img src={p.src} alt={p.title} />
                      </button>
                    ))}
                    <div>
                      <strong>{picked.length} / 12</strong>
                      <small>photos selected</small>
                    </div>
                  </div>
                  <button
                    className="solid"
                    disabled={picked.length < 3}
                    onClick={chooseLayout}
                  >
                    Choose layout <ArrowRight size={19} />
                  </button>
                </div>
              </main>
            )}
            {draft.stage === "layout" && (
              <main className="layout-page section-pad">
                <div className="flow-heading">
                  <button className="plain" onClick={() => go("gallery")}>
                    <ChevronLeft size={19} /> Back to photos
                  </button>
                  <h1>
                    Pick your <em>canvas.</em>
                  </h1>
                  <p>Choose a style. Every element can be customized next.</p>
                </div>
                <div className="orientation">
                  <span>A4 format</span>
                  <button
                    className={draft.orientation === "portrait" ? "active" : ""}
                    onClick={() => change({ orientation: "portrait" })}
                  >
                    Portrait
                  </button>
                  <button
                    className={
                      draft.orientation === "landscape" ? "active" : ""
                    }
                    onClick={() => change({ orientation: "landscape" })}
                  >
                    Landscape
                  </button>
                </div>
                <div className="layout-grid">
                  {templates.map((t) => (
                    <button
                      key={t.id}
                      className={
                        "layout-card " +
                        (t.id === draft.template ? "selected" : "")
                      }
                      onClick={() => change({ template: t.id })}
                    >
                      <div className="layout-preview">
                        <BoardPreview
                          template={t}
                          items={picked}
                          landscape={draft.orientation === "landscape"}
                        />
                        <span className="check-circle">
                          {t.id === draft.template && <Check size={19} />}
                        </span>
                      </div>
                      <div className="layout-caption">
                        <h3>{t.name}</h3>
                        <p>{t.description}</p>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="selection-bar">
                  <div>
                    <strong>{selectedTemplate.name}</strong>
                    <small>A4 · {draft.orientation}</small>
                  </div>
                  <button className="solid" onClick={openEditor}>
                    Open studio <ArrowRight size={19} />
                  </button>
                </div>
              </main>
            )}
            {draft.stage === "editor" && (
              <Editor
                template={selectedTemplate}
                photos={picked}
                word={draft.word || "My year to become"}
                orientation={draft.orientation}
                draftKey={draftKey}
                back={() => go("layout")}
                onComplete={() => setCompleted(true)}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
      {reset && (
        <div className="modal-backdrop">
          <div className="modal">
            <h2>Start fresh?</h2>
            <p>
              This clears your previous vision board and answers from this
              device.
            </p>
            <div className="modal-actions">
              <button className="outline" onClick={() => setReset(false)}>
                Keep my board
              </button>
              <button className="solid" onClick={restart}>
                Start fresh
              </button>
            </div>
          </div>
        </div>
      )}
      {completed && (
        <div className="modal-backdrop" onClick={() => setCompleted(false)}>
          <motion.div
            initial={{ scale: 0.85 }}
            animate={{ scale: 1 }}
            className="modal success"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="success-star">✷</div>
            <h2>Future you says thanks.</h2>
            <p>
              Your vision board has been downloaded. Put it somewhere you'll see
              it every day.
            </p>
            <button className="solid full" onClick={() => setCompleted(false)}>
              Back to my board <Check size={18} />
            </button>
          </motion.div>
        </div>
      )}
    </>
  );
}
function PlusIcon() {
  return <span style={{ fontSize: 23, lineHeight: 1 }}>+</span>;
}
