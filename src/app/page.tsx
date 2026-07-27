import Link from "next/link";

export default function PublicHomePage() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* HERO SECTION */}
      <section className="relative pt-12 md:pt-20 px-4 md:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EFE9DC] text-[#345548] text-sm font-medium w-fit">
              <span className="w-2 h-2 rounded-full bg-[#B85C3C]"></span>
              A private home for family stories
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-serif text-[#1E2925] tracking-tight leading-[1.15]">
              Meet the people behind “Mom” and “Dad.”
            </h1>

            <p className="text-lg md:text-xl text-[#6E756F] leading-relaxed max-w-2xl font-sans">
              Ask meaningful questions, preserve their answers in their own voice, and build a family archive that remains searchable, portable and yours.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/archive"
                className="ky-btn-primary text-base px-6 py-3.5 shadow-md hover:shadow-lg transition-all"
              >
                Start a family archive
              </Link>
              <Link
                href="/archive/memories"
                className="ky-btn-secondary text-base px-6 py-3.5"
              >
                Explore the demo
              </Link>
            </div>

            <div className="flex items-center gap-2 text-xs md:text-sm text-[#6E756F] pt-2 font-medium">
              <span>Private by default</span>
              <span>•</span>
              <span>Local-first</span>
              <span>•</span>
              <span>Export anytime</span>
              <span>•</span>
              <span>Open source</span>
            </div>
          </div>

          {/* HERO VISUAL FLOW */}
          <div className="lg:col-span-5 relative">
            <div className="ky-card bg-[#FFFDF8] border border-[#DED8CC] shadow-xl p-6 rounded-2xl flex flex-col gap-5 relative overflow-hidden">
              <div className="flex items-center gap-4 pb-4 border-b border-[#DED8CC]">
                <div className="w-14 h-14 rounded-full bg-[#345548]/10 text-[#345548] font-serif text-2xl font-bold flex items-center justify-center border border-[#345548]/20">
                  A
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-[#1E2925]">Anita Shah (Ma)</h3>
                  <p className="text-xs text-[#6E756F]">Recorded by Child · 4 min · Family Archive</p>
                </div>
                <span className="ml-auto text-xs bg-[#C99A3D]/15 text-[#C99A3D] font-semibold px-2.5 py-1 rounded-full">
                  Verified
                </span>
              </div>

              {/* Thoughtful Question */}
              <div className="bg-[#F6F0E5] p-3.5 rounded-xl border border-[#DED8CC]">
                <p className="text-xs font-semibold text-[#345548] uppercase tracking-wider mb-1">Prompt Question</p>
                <p className="font-serif italic text-base text-[#1E2925]">
                  “What did you imagine your life would look like when you were my age?”
                </p>
              </div>

              {/* Audio Waveform Graphic */}
              <div className="flex items-center gap-1.5 py-2 px-3 bg-[#1E2925] text-[#FFFDF8] rounded-xl">
                <span className="text-xs text-[#A8B7A5] font-mono">01:42</span>
                <div className="flex-1 flex items-center gap-1 h-6">
                  {[40, 70, 30, 90, 50, 80, 100, 45, 60, 85, 30, 95, 65, 40, 75, 50, 90, 30, 80].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-[#C99A3D] rounded-full transition-all"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
                <span className="text-xs text-[#A8B7A5] font-mono">04:12</span>
              </div>

              {/* Transcript Fragment */}
              <div className="text-sm text-[#1E2925] font-sans leading-relaxed bg-[#FFFDF8] p-3 rounded-lg border-l-4 border-[#B85C3C]">
                “I thought I would become a teacher. I never imagined that I would leave my hometown...”
              </div>

              {/* Source Indicator */}
              <div className="flex items-center justify-between text-xs text-[#6E756F] pt-2 border-t border-[#DED8CC]">
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4 text-[#345548]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Original Audio Attached
                </span>
                <span className="font-mono text-[11px] text-[#345548]">Source: audio-interview-1</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HUMAN PROBLEM SECTION */}
      <section className="bg-[#FFFDF8] py-16 px-4 md:px-8 border-y border-[#DED8CC]">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B85C3C]">Perspective</span>
          <h2 className="text-3xl md:text-5xl font-bold font-serif text-[#1E2925]">
            You know their role. Do you know their story?
          </h2>
          <p className="text-lg md:text-xl text-[#6E756F] leading-relaxed">
            Our parents had favourite places, private ambitions, difficult decisions and entire lives before we arrived. Know Your Parents helps families begin those conversations while they can still explore the answers together.
          </p>
          <p className="text-base md:text-lg font-serif italic text-[#345548] pt-2">
            “The questions we postpone often become the stories we wish we had asked about.”
          </p>
        </div>
      </section>

      {/* HOW IT WORKS (4 STEPS) */}
      <section id="how-it-works" className="px-4 md:px-8 max-w-7xl mx-auto w-full flex flex-col gap-12">
        <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#345548]">Simple Workflow</span>
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-[#1E2925]">
            Four steps to build your family archive
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              step: "01",
              title: "Choose someone",
              desc: "Create a private space for a parent, grandparent, partner or another person whose story matters.",
              icon: "👤"
            },
            {
              step: "02",
              title: "Begin with a question",
              desc: "Use a guided prompt, upload an old photograph or ask something your family has always wondered about.",
              icon: "💬"
            },
            {
              step: "03",
              title: "Record or import",
              desc: "Talk together, upload an existing recording, add a transcript or import a scanned document.",
              icon: "🎙️"
            },
            {
              step: "04",
              title: "Preserve the memory",
              desc: "Keep the original source, review the transcript and connect the story to people, places and dates.",
              icon: "📚"
            }
          ].map((item, idx) => (
            <div key={idx} className="ky-card bg-[#FFFDF8] flex flex-col gap-4 relative">
              <div className="flex items-center justify-between">
                <span className="text-2xl">{item.icon}</span>
                <span className="font-serif font-bold text-2xl text-[#C99A3D]">{item.step}</span>
              </div>
              <h3 className="font-serif font-bold text-xl text-[#1E2925]">{item.title}</h3>
              <p className="text-sm text-[#6E756F] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-3 text-xs md:text-sm text-[#345548] font-medium bg-[#EFE9DC] py-3 px-6 rounded-xl w-fit mx-auto border border-[#DED8CC]">
          <span>Question</span>
          <span>→</span>
          <span>Source</span>
          <span>→</span>
          <span>Transcript</span>
          <span>→</span>
          <span>Memory</span>
          <span>→</span>
          <span className="font-bold">Archive</span>
        </div>
      </section>

      {/* PROMPT PREVIEW LIBRARY */}
      <section id="questions" className="bg-[#FFFDF8] py-16 px-4 md:px-8 border-y border-[#DED8CC]">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B85C3C]">Conversation Starters</span>
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-[#1E2925]">
              One question can open an entire chapter.
            </h2>
            <p className="text-base text-[#6E756F]">
              Explore prompt categories designed for depth, warmth, and meaningful reflection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { category: "Childhood", question: "What is the earliest home you remember?" },
              { category: "Traditions & Culture", question: "What family tradition should never disappear?" },
              { category: "School & Youth", question: "Which teacher changed the way you saw yourself?" },
              { category: "Work & Purpose", question: "What was your first paid job?" },
              { category: "Turning Points", question: "What decision required the most courage?" },
              { category: "Values & Legacy", question: "What do you hope future generations understand about you?" }
            ].map((p, i) => (
              <div key={i} className="ky-card bg-[#F6F0E5] flex flex-col gap-3 border border-[#DED8CC]">
                <span className="text-xs font-bold uppercase tracking-wider text-[#345548]">{p.category}</span>
                <p className="font-serif text-lg font-medium text-[#1E2925] italic">“{p.question}”</p>
                <Link href="/archive" className="text-xs font-semibold text-[#B85C3C] hover:underline mt-auto pt-2">
                  Use this question →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT DIFFERENTIATION */}
      <section className="px-4 md:px-8 max-w-7xl mx-auto w-full flex flex-col gap-12">
        <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#345548]">Durable Legacy</span>
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-[#1E2925]">
            More than a prompt book.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="ky-card bg-[#FFFDF8] flex flex-col gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#345548]/10 text-[#345548] flex items-center justify-center font-bold">
              01
            </div>
            <h3 className="font-serif font-bold text-xl text-[#1E2925]">Preserve the source</h3>
            <p className="text-sm text-[#6E756F] leading-relaxed">
              Keep the original recording, photograph, scan or transcript connected to every memory.
            </p>
          </div>

          <div className="ky-card bg-[#FFFDF8] flex flex-col gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#345548]/10 text-[#345548] flex items-center justify-center font-bold">
              02
            </div>
            <h3 className="font-serif font-bold text-xl text-[#1E2925]">Understand relationships</h3>
            <p className="text-sm text-[#6E756F] leading-relaxed">
              Connect stories to parents, siblings, partners, places and important family events.
            </p>
          </div>

          <div className="ky-card bg-[#FFFDF8] flex flex-col gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#345548]/10 text-[#345548] flex items-center justify-center font-bold">
              03
            </div>
            <h3 className="font-serif font-bold text-xl text-[#1E2925]">Ask grounded questions</h3>
            <p className="text-sm text-[#6E756F] leading-relaxed">
              Search the archive and receive answers that cite the memories they came from.
            </p>
          </div>
        </div>

        <div className="text-center pt-2">
          <Link href="/architecture" className="text-sm font-semibold text-[#345548] hover:underline inline-flex items-center gap-1">
            See how the AI system works →
          </Link>
        </div>
      </section>

      {/* PRIVACY SECTION */}
      <section id="privacy" className="bg-[#FFFDF8] py-16 px-4 md:px-8 border-y border-[#DED8CC]">
        <div className="max-w-5xl mx-auto flex flex-col gap-8 text-center">
          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B85C3C]">Privacy First</span>
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-[#1E2925]">
              Built for families, not feeds.
            </h2>
            <p className="text-lg text-[#6E756F] max-w-2xl mx-auto">
              New memories begin as private. Decide who can view, edit or contribute, and export the archive whenever you choose.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4">
            {[
              "Private by default",
              "Portable JSON archive",
              "Local-model support",
              "Clear source citations",
              "No unsupported claims",
              "Human review before publishing"
            ].map((p, idx) => (
              <div key={idx} className="p-4 bg-[#F6F0E5] rounded-xl text-sm font-medium text-[#1E2925] border border-[#DED8CC] flex items-center justify-center text-center">
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-4 md:px-8 max-w-5xl mx-auto w-full text-center py-10">
        <div className="ky-card bg-[#345548] text-[#FFFDF8] p-10 md:p-14 rounded-3xl flex flex-col items-center gap-6 shadow-xl">
          <h2 className="text-3xl md:text-5xl font-bold font-serif text-[#FFFDF8]">
            Their story is already there.
          </h2>
          <p className="text-base md:text-lg text-[#A8B7A5] max-w-xl">
            Begin with one question. You do not need a complete plan or perfect equipment.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link href="/archive" className="ky-btn-terracotta text-base px-8 py-3.5 shadow-md">
              Record the first answer
            </Link>
            <Link href="/archive" className="ky-btn-secondary text-base px-8 py-3.5 bg-transparent text-[#FFFDF8] border-[#A8B7A5] hover:bg-[#29453A]">
              Open the sample archive
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
