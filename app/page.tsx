'use client';

import { useState, useEffect } from 'react';
import { Copy, CheckCircle2, X as XIcon, Linkedin } from 'lucide-react';

export default function Home() {
  const [platform, setPlatform] = useState<'x' | 'linkedin'>('x');
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('authority-blueprint-platform');
      if (saved === 'linkedin') {
        setPlatform('linkedin');
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('authority-blueprint-platform', platform);
    }
  }, [platform]);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(id);
      setTimeout(() => setCopied(null), 1800);
    });
  };

  const isX = platform === 'x';

  return (
    <div className="bg-bg text-text">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-bg/90 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_0_3px_rgba(255,179,0,0.18)] flex-shrink-0" />
            <div className="min-w-0">
              <div className="font-black text-sm tracking-tight whitespace-nowrap">The Authority Blueprint</div>
              <div className="text-[11px] sm:text-xs font-medium text-muted leading-tight">Turn your best posts into a reusable AI voice skill</div>
            </div>
          </div>

          <div className="relative flex w-full sm:w-auto items-center gap-1 bg-surface-2 border border-border-strong rounded-full p-1 overflow-hidden">
            <button
              onClick={() => setPlatform('x')}
              className={`relative z-10 font-bold text-xs px-3 sm:px-4 py-2 rounded-full transition-colors flex items-center justify-center gap-1.5 w-1/2 sm:w-auto ${
                isX ? 'text-accent-ink' : 'text-muted hover:text-text'
              }`}
            >
              <XIcon size={14} />
              X.com
            </button>
            <button
              onClick={() => setPlatform('linkedin')}
              className={`relative z-10 font-bold text-xs px-3 sm:px-4 py-2 rounded-full transition-colors flex items-center justify-center gap-1.5 w-1/2 sm:w-auto ${
                !isX ? 'text-accent-ink' : 'text-muted hover:text-text'
              }`}
            >
              <Linkedin size={14} />
              LinkedIn
            </button>
            <div className={`absolute left-1 top-1 bottom-1 w-[calc(50%-0.5rem)] rounded-full bg-accent transition-transform duration-200 ${isX ? 'translate-x-0' : 'translate-x-[100%]'}`} />
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Hero Section */}
        <section className="py-12 sm:py-16 lg:py-20 border-b border-border">
          <div className="flex items-center gap-2 text-accent font-black text-[10px] sm:text-xs tracking-widest uppercase mb-5.5 before:content-[''] before:w-6.5 before:h-0.5 before:bg-accent before:mr-2">
            A 5-step system
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight tracking-tight mb-5.5 max-w-3xl">
            Turn your best posts into an <em className="text-accent not-italic">AI voice skill</em> that actually sounds like you.
          </h1>
          <p className="text-base sm:text-lg text-muted max-w-2xl mb-2 leading-relaxed">
            Most people prompt AI with &quot;write me a post about X&quot; and get generic sludge. This blueprint shows you how to reverse-engineer your own highest-performing content into a reusable set of rules — so every draft starts sounding like <em className="not-italic">you</em>, not a template.
          </p>
          {isX && (
            <p className="text-base sm:text-lg text-muted max-w-2xl mb-8 leading-relaxed">
              Rules and examples below are tuned for <strong>X.com</strong> — short-form, hook-first, no runway before the fold.
            </p>
          )}
          {!isX && (
            <p className="text-base sm:text-lg text-muted max-w-2xl mb-8 leading-relaxed">
              Rules and examples below are tuned for <strong>LinkedIn</strong> — longer dwell time, but the same unforgiving first few lines.
            </p>
          )}
          <div className="flex gap-4 sm:gap-7 flex-wrap">
            <div><strong className="block text-xl sm:text-2xl font-black">5</strong><span className="text-[10px] sm:text-xs font-bold text-muted-2 uppercase tracking-wider">Steps</span></div>
            <div><strong className="block text-xl sm:text-2xl font-black">2</strong><span className="text-[10px] sm:text-xs font-bold text-muted-2 uppercase tracking-wider">Platform playbooks</span></div>
            <div><strong className="block text-xl sm:text-2xl font-black">1</strong><span className="text-[10px] sm:text-xs font-bold text-muted-2 uppercase tracking-wider">Copy-paste skill file</span></div>
          </div>
        </section>

        {/* Step 1 */}
        <Step 
          number="01"
          title="Collect your best content"
          description="Before you can teach AI your voice, you need proof of what your voice sounds like when it's actually working — not what you think it sounds like."
        >
          {isX ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4.5 items-stretch">
              <Card>
                <div className="inline-flex items-center gap-1.5 text-xs font-black text-accent uppercase tracking-wider bg-accent/10 border border-accent/28 px-2.5 py-1 rounded-full mb-3.5">
                  <XIcon size={14} /> X.com
                </div>
                <h3 className="text-sm font-black mb-2.5"><span className="text-accent">→</span> Sort by these signals</h3>
                <ul className="space-y-1.5 text-sm text-muted ml-4.5 list-disc">
                  <li><b className="text-text">Impressions</b> — reach, but the weakest signal alone</li>
                  <li><b className="text-text">Bookmarks</b> — the strongest &quot;I need this later&quot; signal</li>
                  <li><b className="text-text">Replies</b> — proof it started a conversation, not just a scroll</li>
                  <li><b className="text-text">Retweets</b> — proof someone staked their name on it</li>
                </ul>
                <div className="mt-3.5 pt-3.5 border-t border-dashed border-border-strong text-xs text-muted-2"><b className="text-muted">Pull the last 90 days.</b> Grab your top 10-15 posts, ranked by bookmarks + replies first, impressions last.</div>
              </Card>
              <Card>
                <div className="inline-flex items-center gap-1.5 text-xs font-black text-accent uppercase tracking-wider bg-accent/10 border border-accent/28 px-2.5 py-1 rounded-full mb-3.5">
                  <XIcon size={14} /> X.com
                </div>
                <h3 className="text-sm font-black mb-2.5"><span className="text-accent">→</span> Tag the format</h3>
                <ul className="space-y-1.5 text-sm text-muted ml-4.5 list-disc">
                  <li>Mark each post as a <b className="text-text">single tweet</b> or a <b className="text-text">thread</b></li>
                  <li>Threads have a different rhythm than one-liners — you&apos;ll need separate rules for both</li>
                  <li>Note the thread length: 3-tweet threads read differently than 8-tweet ones</li>
                  <li>Save the exact text, not a screenshot — you need to paste this into your skill file later</li>
                </ul>
                <div className="mt-3.5 pt-3.5 border-t border-dashed border-border-strong text-xs text-muted-2">You&apos;re building two mini-libraries in one: <b className="text-muted">hook voice</b> (single tweets) and <b className="text-muted">narrative voice</b> (threads).</div>
              </Card>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4.5 items-stretch">
              <Card>
                <div className="inline-flex items-center gap-1.5 text-xs font-black text-accent uppercase tracking-wider bg-accent/10 border border-accent/28 px-2.5 py-1 rounded-full mb-3.5">
                  <Linkedin size={14} /> LinkedIn
                </div>
                <h3 className="text-sm font-black mb-2.5"><span className="text-accent">→</span> Sort by these signals</h3>
                <ul className="space-y-1.5 text-sm text-muted ml-4.5 list-disc">
                  <li><b className="text-text">Comments</b> — the highest-intent signal LinkedIn gives you</li>
                  <li><b className="text-text">Reposts</b> — someone put their name behind your words</li>
                  <li><b className="text-text">&quot;This resonated&quot; replies / DMs</b> — the signal analytics can&apos;t show you</li>
                  <li><b className="text-text">Dwell time proxies</b> — high &quot;see more&quot; click-through, low bounce</li>
                </ul>
                <div className="mt-3.5 pt-3.5 border-t border-dashed border-border-strong text-xs text-muted-2"><b className="text-muted">Ignore raw likes.</b> They&apos;re the cheapest signal on the platform — rank by comments first.</div>
              </Card>
              <Card>
                <div className="inline-flex items-center gap-1.5 text-xs font-black text-accent uppercase tracking-wider bg-accent/10 border border-accent/28 px-2.5 py-1 rounded-full mb-3.5">
                  <Linkedin size={14} /> LinkedIn
                </div>
                <h3 className="text-sm font-black mb-2.5"><span className="text-accent">→</span> Tag the format</h3>
                <ul className="space-y-1.5 text-sm text-muted ml-4.5 list-disc">
                  <li>Mark each post as <b className="text-text">text</b>, <b className="text-text">carousel/PDF</b>, or <b className="text-text">document post</b></li>
                  <li>Carousels read more like scripts — slide-by-slide pacing matters</li>
                  <li>Text posts live and die on the first 2-3 lines before the fold</li>
                  <li>Save the full caption text, including any carousel slide copy</li>
                </ul>
                <div className="mt-3.5 pt-3.5 border-t border-dashed border-border-strong text-xs text-muted-2">Format changes structure more than it changes voice — keep them tagged so your skill file can branch.</div>
              </Card>
            </div>
          )}
        </Step>

        {/* Step 2 */}
        <Step
          number="02"
          title="Find the voice patterns"
          description={isX ? "On X, your first line has zero warm-up room — it has to work as a standalone hook before \"Show more\" ever appears." : "On LinkedIn, you get the first 2-3 lines before \"…see more\" — slightly more room, but it still has to stop the scroll cold."}
        >
          <div className="overflow-x-auto border border-border rounded-2xl bg-surface">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border-strong bg-surface-2">
                  <th className="text-left text-xs font-black text-accent uppercase tracking-wider px-4.5 py-3.5">Element</th>
                  <th className="text-left text-xs font-black text-accent uppercase tracking-wider px-4.5 py-3.5">Look for</th>
                  <th className="text-left text-xs font-black text-accent uppercase tracking-wider px-4.5 py-3.5">Example questions to ask</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {isX ? (
                  <>
                    <tr className="border-b border-border">
                      <td className="font-black p-4.5">Opening line</td>
                      <td className="text-muted p-4.5">A claim or tension that needs zero context — it has to work before &quot;Show more&quot; appears.</td>
                      <td className="text-muted italic p-4.5">Does this make sense with the thread stripped away? Would it work as a lone screenshot?</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="font-black p-4.5">Signature phrases</td>
                      <td className="text-muted p-4.5">Words or openers that show up across 3+ of your top posts.</td>
                      <td className="text-muted italic p-4.5">Do I keep opening with &quot;Here&apos;s the thing&quot; or &quot;Unpopular opinion&quot;? What&apos;s my verbal tic?</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="font-black p-4.5">Tone</td>
                      <td className="text-muted p-4.5">Definitive vs. hedging, first-person vs. declarative, dry vs. playful.</td>
                      <td className="text-muted italic p-4.5">Do I ever say &quot;I think&quot; or &quot;maybe&quot;? Or do I just state it?</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="font-black p-4.5">Structure</td>
                      <td className="text-muted p-4.5">Line-break rhythm, thread cadence, where the twist lands.</td>
                      <td className="text-muted italic p-4.5">How many words per line before I break? Does tweet 2 pay off tweet 1, or build tension further?</td>
                    </tr>
                    <tr>
                      <td className="font-black p-4.5">Closing / CTA</td>
                      <td className="text-muted p-4.5">How threads land — recap, question, directive, or nothing at all.</td>
                      <td className="text-muted italic p-4.5">Do I summarize in the last tweet, or ask something? Do I ever explicitly ask for a follow?</td>
                    </tr>
                  </>
                ) : (
                  <>
                    <tr className="border-b border-border">
                      <td className="font-black p-4.5">Opening 2-3 lines</td>
                      <td className="text-muted p-4.5">A pattern interrupt that survives the &quot;…see more&quot; cutoff on its own.</td>
                      <td className="text-muted italic p-4.5">If someone only reads line 1-3, do they still get the point — or just curiosity?</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="font-black p-4.5">Signature phrases</td>
                      <td className="text-muted p-4.5">Repeated framing devices — &quot;here&apos;s what nobody tells you,&quot; &quot;unpopular take,&quot; etc.</td>
                      <td className="text-muted italic p-4.5">What phrase or structure shows up in my 3 best-performing posts?</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="font-black p-4.5">Tone</td>
                      <td className="text-muted p-4.5">Professional-but-human vs. corporate, story-driven vs. listicle.</td>
                      <td className="text-muted italic p-4.5">Do I write like I&apos;m briefing a peer, or presenting to executives?</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="font-black p-4.5">Structure</td>
                      <td className="text-muted p-4.5">Paragraph length, whitespace usage, whether it&apos;s narrative or bulleted.</td>
                      <td className="text-muted italic p-4.5">How many sentences per paragraph? Do I use a list, or all prose?</td>
                    </tr>
                    <tr>
                      <td className="font-black p-4.5">Closing / CTA</td>
                      <td className="text-muted p-4.5">The specific ask at the end — question, opinion prompt, or soft pitch.</td>
                      <td className="text-muted italic p-4.5">Do I ask one specific question, or a generic &quot;thoughts?&quot;</td>
                    </tr>
                  </>
                )}
              </tbody>
            </table>
          </div>
        </Step>

        {/* Step 3 */}
        <Step
          number="03"
          title="Nail your positioning"
          description="Voice patterns tell AI how you sound. Positioning tells it who&apos;s talking — answer these four questions once per platform."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {isX ? (
              <>
                <PosCard q="Who am I" a="A solo operator who's grown three SaaS products past $1M ARR without a marketing team." />
                <PosCard q="Who am I NOT" a='Not a growth-hacking guru with a course to sell. Not here to post platitudes about "consistency."' />
                <PosCard q="Who's my audience" a="Indie founders and solo marketers who are sick of generic playbooks written for teams they don't have." />
                <PosCard q="What I believe that others don't say" a='Most "content strategy" is a way to avoid doing the unscalable thing that actually works.' />
              </>
            ) : (
              <>
                <PosCard q="Who am I" a="A B2B marketing leader who's built and sold two go-to-market teams from scratch." />
                <PosCard q="Who am I NOT" a='Not a hustle-culture poster. Not going to tell you to wake up at 5am to "win the day."' />
                <PosCard q="Who's my audience" a="VPs and directors building their first real content engine inside a company that moves slowly." />
                <PosCard q="What I believe that others don't say" a="Most companies don't have a content problem. They have a decision-making problem — nobody can approve anything fast enough to be relevant." />
              </>
            )}
          </div>
        </Step>

        {/* Step 4 */}
        <Step
          number="04"
          title="Turn patterns into rules"
          description={`"Sound engaging" isn't an instruction an AI can follow. Convert every soft observation into a rule specific enough to enforce.`}
        >
          <div className="overflow-x-auto border border-border rounded-2xl bg-surface">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border-strong bg-surface-2">
                  <th className="text-left text-xs font-black text-accent uppercase tracking-wider px-4.5 py-3.5">Weak instruction</th>
                  <th className="text-left text-xs font-black text-accent uppercase tracking-wider px-4.5 py-3.5">Strong rule</th>
                </tr>
              </thead>
              <tbody>
                {isX ? (
                  <>
                    <RuleRow weak={`"Try to make the hook engaging"`} strong="ALWAYS Keep the hook tweet under 12 words" />
                    <RuleRow weak={`"Sometimes ask questions to open"`} strong="NEVER Start a thread with a question mark — open with a claim" />
                    <RuleRow weak={`"Use short sentences"`} strong="ALWAYS Line break after every 1-2 sentences, max 2 lines per tweet" />
                    <RuleRow weak={`"Don't be boring, add some flair"`} strong={`NEVER Use more than 1 emoji per tweet, and only if it replaces a word`} />
                    <RuleRow weak={`"Wrap the thread up nicely"`} strong="ALWAYS End threads with a single recap tweet — no new info in the last tweet" />
                    <RuleRow weak={`"Avoid sounding salesy"`} strong={`NEVER Use hashtags, or open with "I've spent X years…"`} />
                  </>
                ) : (
                  <>
                    <RuleRow weak={`"Sound professional and warm"`} strong={`NEVER Open with "I'm excited to announce" or "Grateful to share"`} />
                    <RuleRow weak={`"Hook the reader early"`} strong={`ALWAYS Use a pattern interrupt or contrarian line 1, before the "…see more" cutoff`} />
                    <RuleRow weak={`"Keep paragraphs readable"`} strong="ALWAYS Cap paragraphs at 3 sentences, 1 idea per paragraph" />
                    <RuleRow weak={`"Add a call to action"`} strong={`ALWAYS Close with one specific, low-friction question — never a bare "thoughts?"`} />
                    <RuleRow weak={`"Don't ramble"`} strong="ALWAYS Cap posts at 220 words unless it's a documented case study" />
                    <RuleRow weak={`"Use emojis to break it up"`} strong="NEVER Use more than 2 emojis total, and never as bullet markers" />
                  </>
                )}
              </tbody>
            </table>
          </div>
        </Step>

        {/* Step 5 */}
        <Step
          number="05"
          title="Run the quality checklist"
          description="Before anything gets posted, it has to survive this list. If you'd hesitate on any line, it's not ready."
        >
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {isX ? (
              <>
                <ChecklistItem text={`Does the first tweet work with zero context, as a standalone screenshot?`} />
                <ChecklistItem text={`Would I bookmark this if a stranger posted it?`} />
                <ChecklistItem text={`Is there exactly one idea per tweet?`} />
                <ChecklistItem text={`Did I cut every sentence that doesn't earn its place?`} />
                <ChecklistItem text={`No hashtags, no "a thread 🧵" label needed to explain itself?`} />
                <ChecklistItem text={`Does the last tweet earn a follow, not just a like?`} />
              </>
            ) : (
              <>
                <ChecklistItem text={`Do lines 1-3 survive the "…see more" cutoff and still make the point?`} />
                <ChecklistItem text={`Would this post earn a comment, not just a like?`} />
                <ChecklistItem text={`Is every paragraph 1-3 sentences, one idea each?`} />
                <ChecklistItem text={`Did I remove every generic opener ("excited to share," "grateful for")?`} />
                <ChecklistItem text={`Is the CTA one clear, specific ask — not "thoughts?"`} />
                <ChecklistItem text={`Would I be fine if my toughest client saw this under my name?`} />
              </>
            )}
          </ul>
        </Step>

        {/* Template Section */}
        <Section number="✎" title="Copy-paste: your writing skill" description="A filled-in example for each platform. Swap in your own answers from steps 1-5, then paste the whole block into your AI tool as a system prompt or custom instructions.">
          <CodeBlock
            id={`template-${platform}`}
            filename={isX ? 'my-writing-skill-x.md' : 'my-writing-skill-linkedin.md'}
            content={isX ? xTemplate : linkedinTemplate}
            onCopy={() => copyToClipboard(isX ? xTemplate : linkedinTemplate, `template-${platform}`)}
            copied={copied === `template-${platform}`}
          />
        </Section>

        {/* Example Output Section */}
        <Section number="▶" title="Example output" description="What the skill file above actually produces — no placeholders, this is a full worked example." noBorder>
          <div className="bg-surface border border-border rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5.5 py-3 border-b border-border bg-surface-2">
              <div className="font-mono text-xs text-muted flex items-center gap-2">
                <div className="flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-border-strong" />
                  <span className="w-2 h-2 rounded-full bg-border-strong" />
                  <span className="w-2 h-2 rounded-full bg-border-strong" />
                </div>
                {isX ? 'example-thread.txt' : 'example-post.txt'}
              </div>
              <button
                onClick={() => copyToClipboard(isX ? xExample : linkedinExample, `example-${platform}`)}
                className={`font-bold text-xs px-3.5 py-1.75 rounded-lg transition-all ${
                  copied === `example-${platform}`
                    ? 'bg-green-600 text-white'
                    : 'bg-accent text-accent-ink hover:opacity-90'
                }`}
              >
                {copied === `example-${platform}` ? 'Copied!' : 'Copy example'}
              </button>
            </div>
            {isX ? (
              <div className="p-5.5">
                <Tweet idx="1/" text={`Most "content problems" are actually distribution problems.`} />
                <Tweet idx="2/" text={`You can write the best post of your life.\n\nIf nobody reliably sees it, none of that craft matters.`} />
                <Tweet idx="3/" text={`Before you obsess over hooks and formatting, fix the boring stuff first:\n\nPost at the same 2-3 times a week.\nReply to 10 accounts before you post.\nPin your best thread to your profile.`} />
                <Tweet idx="4/" text={`Distribution is unsexy. It's also 80% of the outcome.\n\nEveryone wants the "hook formula." Almost nobody wants to reply to strangers for 20 minutes a day.`} />
                <Tweet idx="5/" text={`Recap: fix distribution before you fix your hooks. Show up on a schedule. Engage before you post. Then worry about the words.\n\nWhich one are you skipping?`} />
              </div>
            ) : (
              <div className="p-5.5 text-sm leading-relaxed whitespace-pre-wrap">
                <span className="font-black text-accent">Nobody has a content problem. They have an approval problem.</span>

I&apos;ve watched three different marketing teams sit on a genuinely good idea for six weeks because it needed sign-off from four people who each had a different definition of &quot;on brand.&quot;

By the time it went out, the moment was gone. Someone else had already said it — faster, with less permission required.

Here&apos;s what I&apos;ve learned building lean content engines at three companies:

The best-performing teams aren&apos;t the ones with the biggest budgets or the smartest strategists. They&apos;re the ones where one person can write something on Monday and publish it on Monday.

Speed is a content advantage most companies never account for. You can out-produce a competitor with ten times your budget just by removing the number of people who have to say yes.

If your content takes longer to approve than it took to write, that&apos;s not a writing problem. That&apos;s an org design problem.

What does your approval chain actually look like — and how many people are really in it?
              </div>
            )}
          </div>
        </Section>
      </div>

      {/* Footer */}
      <footer className="py-12 text-center border-t border-border">
        <p className="text-xs text-muted-2">Built with the <span className="text-accent font-black">Authority Blueprint</span> system — collect, decode, position, codify, ship.</p>
      </footer>
    </div>
  );
}

// Component: Step
function Step({
  number,
  title,
  description,
  children,
}: {
  number: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-12 sm:py-16 border-b border-border">
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-4.5 mb-8">
        <div className="w-10 h-10 rounded-lg bg-accent text-accent-ink font-black flex items-center justify-center flex-shrink-0">
          {number}
        </div>
        <div>
          <h2 className="text-2xl sm:text-3xl font-black mb-2 leading-tight">{title}</h2>
          <p className="text-sm sm:text-base text-muted max-w-2xl leading-relaxed">{description}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

// Component: Section (for non-step sections)
function Section({
  number,
  title,
  description,
  children,
  noBorder = false,
}: {
  number: string;
  title: string;
  description: string;
  children: React.ReactNode;
  noBorder?: boolean;
}) {
  return (
    <section className={`py-12 sm:py-16 ${!noBorder ? 'border-b border-border' : ''}`}>
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-4.5 mb-8">
        <div className="w-10 h-10 rounded-lg bg-accent text-accent-ink font-black flex items-center justify-center flex-shrink-0">
          {number}
        </div>
        <div>
          <h2 className="text-2xl sm:text-3xl font-black mb-2 leading-tight">{title}</h2>
          <p className="text-sm sm:text-base text-muted max-w-2xl leading-relaxed">{description}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

// Component: Card
function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-surface border border-border rounded-2xl p-5.5 h-full flex flex-col">
      {children}
    </div>
  );
}

// Component: PosCard
function PosCard({ q, a }: { q: string; a: string }) {
  return (
    <div className="bg-surface border border-border rounded-2xl p-5 h-full flex flex-col">
      <div className="text-xs uppercase font-black text-muted-2 tracking-widest mb-2.5">{q}</div>
      <div className="text-base leading-relaxed text-text">
        <span className="text-accent">&quot;</span>
        {a}
        <span className="text-accent">&quot;</span>
      </div>
    </div>
  );
}

// Component: CodeBlock
function CodeBlock({
  id,
  filename,
  content,
  onCopy,
  copied,
}: {
  id: string;
  filename: string;
  content: string;
  onCopy: () => void;
  copied: boolean;
}) {
  return (
    <div className="bg-surface border border-border rounded-2xl overflow-hidden">
      <div className="flex items-center justify-between px-5.5 py-3 border-b border-border bg-surface-2">
        <div className="font-mono text-xs text-muted flex items-center gap-2">
          <div className="flex gap-1">
            <span className="w-2 h-2 rounded-full bg-border-strong" />
            <span className="w-2 h-2 rounded-full bg-border-strong" />
            <span className="w-2 h-2 rounded-full bg-border-strong" />
          </div>
          {filename}
        </div>
        <button
          onClick={onCopy}
          className={`font-bold text-xs px-3.5 py-1.75 rounded-lg transition-all flex items-center gap-2 ${
            copied
              ? 'bg-green-600 text-white'
              : 'bg-accent text-accent-ink hover:opacity-90'
          }`}
        >
          {copied ? (
            <>
              <CheckCircle2 size={14} />
              Copied!
            </>
          ) : (
            <>
              <Copy size={14} />
              Copy template
            </>
          )}
        </button>
      </div>
      <pre className="font-mono text-xs leading-relaxed text-text/90 p-5.5 overflow-x-auto whitespace-pre-wrap break-words">
        {content}
      </pre>
    </div>
  );
}

// Component: Tweet
function Tweet({ idx, text }: { idx: string; text: string }) {
  return (
    <div className="flex gap-3.5 py-4 border-b border-border last:border-b-0">
      <div className="font-mono text-xs font-black text-accent flex-shrink-0 w-7">{idx}</div>
      <div className="text-sm leading-relaxed whitespace-pre-wrap">{text}</div>
    </div>
  );
}

// Component: ChecklistItem
function ChecklistItem({ text }: { text: string }) {
  return (
    <li className="bg-surface border border-border rounded-lg p-3.5 flex gap-3 items-start text-sm">
      <div className="w-4.5 h-4.5 border-2 border-accent rounded-md flex-shrink-0 mt-0.5" />
      {text}
    </li>
  );
}

// Component: RuleRow
function RuleRow({ weak, strong }: { weak: string; strong: string }) {
  const flagMatch = strong.match(/^([A-Z]+)\s/);
  const flag = flagMatch ? flagMatch[1] : '';
  const rule = strong.replace(/^[A-Z]+\s/, '');

  return (
    <tr className="border-b border-border last:border-b-0">
      <td className="p-4.5 text-muted line-through opacity-50">{weak}</td>
      <td className="p-4.5 text-text font-semibold">
        {flag && (
          <span className="inline-block font-mono text-xs font-black text-accent-ink bg-accent px-2 py-0.5 rounded mr-2 tracking-widest">
            {flag}
          </span>
        )}
        {rule}
      </td>
    </tr>
  );
}

// Template content
const xTemplate = `## MY WRITING SKILL: The Bootstrapped Operator — X.com

### WHO I AM
A solo operator who's grown three SaaS products past $1M ARR without a marketing team. I write about the parts of growth nobody puts in a course.

### MY VOICE
Blunt, confident, a little irreverent. I write like I'm explaining something to a smart friend, not presenting to a boardroom. Short, declarative sentences. No hedging, no "I think."

### MY RULES
- ALWAYS keep the hook tweet under 12 words
- NEVER start a thread with a question mark — open with a claim
- Line break after every 1-2 sentences, max 2 lines per tweet
- NEVER use more than 1 emoji per tweet, and only if it replaces a word
- ALWAYS end threads with a single recap tweet, no new info at the end
- NEVER use hashtags

### MY CONTENT STRUCTURE
Hook tweet states a claim, no throat-clearing. 3-5 body tweets, one idea each, short lines. Close with a recap tweet plus one direct question.

### MY BEST EXAMPLES
[Paste 3-5 of your top tweets/threads here — mark each as "single tweet" or "thread"]

### QUALITY CHECK
- Works standalone with zero context?
- Would I bookmark this if someone else posted it?
- One idea per tweet, no filler sentences?
- No hashtags, no explaining the format?`;

const linkedinTemplate = `## MY WRITING SKILL: The Lean GTM Leader — LinkedIn

### WHO I AM
A B2B marketing leader who's built and sold two go-to-market teams from scratch. I write about the operational reality of getting content shipped inside a real company.

### MY VOICE
Professional but human. Story-first, not listicle-first. I write like I'm briefing a sharp peer over coffee, not presenting slides to the exec team.

### MY RULES
- NEVER open with "I'm excited to announce" or "Grateful to share"
- ALWAYS use a pattern interrupt or contrarian line in the first 2-3 lines, before "…see more"
- No more than 3 sentences per paragraph, one idea per paragraph
- ALWAYS close with one specific, low-friction question — never a bare "thoughts?"
- Cap posts at 220 words unless it's a documented case study
- NEVER use more than 2 emojis total, and never as bullet markers

### MY CONTENT STRUCTURE
Line 1-3: pattern interrupt that survives the fold. Body: a short story or specific example, 3-5 short paragraphs. Close: the lesson stated plainly, then one direct question.

### MY BEST EXAMPLES
[Paste 3-5 of your top posts here — mark each as "text," "carousel," or "document post"]

### QUALITY CHECK
- Do lines 1-3 survive the cutoff and still land?
- Would this earn a comment, not just a like?
- Every paragraph 1-3 sentences?
- CTA is one specific ask, not generic?`;

const xExample = `1/ Most "content problems" are actually distribution problems.

2/ You can write the best post of your life.

If nobody reliably sees it, none of that craft matters.

3/ Before you obsess over hooks and formatting, fix the boring stuff first:

Post at the same 2-3 times a week.
Reply to 10 accounts before you post.
Pin your best thread to your profile.

4/ Distribution is unsexy. It's also 80% of the outcome.

Everyone wants the "hook formula." Almost nobody wants to reply to strangers for 20 minutes a day.

5/ Recap: fix distribution before you fix your hooks. Show up on a schedule. Engage before you post. Then worry about the words.

Which one are you skipping?`;

const linkedinExample = `Nobody has a content problem. They have an approval problem.

I've watched three different marketing teams sit on a genuinely good idea for six weeks because it needed sign-off from four people who each had a different definition of "on brand."

By the time it went out, the moment was gone. Someone else had already said it — faster, with less permission required.

Here's what I've learned building lean content engines at three companies:

The best-performing teams aren't the ones with the biggest budgets or the smartest strategists. They're the ones where one person can write something on Monday and publish it on Monday.

Speed is a content advantage most companies never account for. You can out-produce a competitor with ten times your budget just by removing the number of people who have to say yes.

If your content takes longer to approve than it took to write, that's not a writing problem. That's an org design problem.

What does your approval chain actually look like — and how many people are really in it?`;
