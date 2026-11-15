import { useState } from "react";
import {
  Compass,
  Coins,
  CheckSquare,
  Cpu,
  ArrowRight,
  Mail,
  Linkedin,
  MapPin,
  CheckCircle2,
  Sparkles
} from "lucide-react";
import { SERVICES, PERSONAL_FACTS } from "../data";
import { isCorporateSite } from "../siteMode";
import { submitToFormspree } from "../formspree";

// Helper to render lucide icons dynamically based on name string
function ServiceIcon({ name, className }: { name: string; className: string }) {
  switch (name) {
    case "Compass":
      return <Compass className={className} />;
    case "Coins":
      return <Coins className={className} />;
    case "CheckSquare":
      return <CheckSquare className={className} />;
    case "Cpu":
      return <Cpu className={className} />;
    default:
      return <Sparkles className={className} />;
  }
}

export default function ConsultingPage() {
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formError, setFormError] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <div className="pt-20">
      {/* 1. Hero Section */}
      <section id="consulting-hero" className="relative py-10 md:py-14 bg-white overflow-hidden">
        {/* Subtle decorative grid background */}
        <div className="absolute inset-0 bg-grid-accent opacity-30" />
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent-blue/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-accent-orange/5 blur-3xl" />

        <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10 text-center space-y-5">
          <div className="inline-flex items-center space-x-2 bg-accent-orange/10 border border-accent-orange/20 px-4 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-orange animate-pulse" />
            <span className="font-sans text-[10px] md:text-xs font-bold text-accent-orange tracking-widest uppercase">
              Freelance Execution Partner
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-serif font-extrabold text-primary leading-[1.15] tracking-tight max-w-4xl mx-auto">
            Expert help for the projects life{" "}
            <span className="text-accent-orange italic font-serif font-semibold">keeps putting on your plate.</span>
          </h1>

          <p className="font-sans text-text-secondary text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            I'm not just a consultant who hands you a plan and walks away. I'm a hands-on execution partner, bringing the
            same structure, precision, and follow-through I built untangling high-stakes, complicated work, and rolling up
            my sleeves to help get it done.
          </p>

          <div className="flex justify-center pt-2">
            <button
              id="consulting-hero-cta"
              onClick={() => {
                const element = document.getElementById("consulting-services");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-accent-orange text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:bg-accent-orange/90 transition-all hover:-translate-y-0.5 cursor-pointer flex items-center gap-2 group"
            >
              <span>See What I Offer</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. Services Section */}
      <section id="consulting-services" className="py-24 bg-neutral-light border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="max-w-3xl mx-auto mb-16 space-y-6">
            <div className="text-center space-y-3 mb-8">
              <span className="font-mono text-xs font-bold text-accent-orange tracking-widest uppercase">
                SERVICES
              </span>
              <h2 className="text-3xl md:text-5xl font-serif font-extrabold text-primary tracking-tight">
                What I can help you <span className="text-accent-orange italic font-serif font-semibold">with.</span>
              </h2>
            </div>
            
            <div className="font-sans text-text-secondary text-sm md:text-base leading-relaxed space-y-4 border-l-2 border-accent-orange/30 pl-5 md:pl-6 bg-white/40 p-6 rounded-r-2xl">
              <p>
                I&apos;ve spent years bringing order to complexity in the enterprise world — mapping messy systems, aligning teams, turning chaotic timelines into plans people can actually execute. Somewhere along the way I realized the same skills work just as well outside the office.
              </p>
              <p>
                Most people don&apos;t need less on their plate — they need a system for handling what&apos;s already there. That&apos;s what I&apos;m passionate about: taking something that feels overwhelming — a stalled project, a confusing budget, a 12-person trip, a fundraising deck due Friday — and turning it into a clear, doable plan. Less stress. More time back. Actual progress instead of spinning your wheels.
              </p>
              <p>
                Whether it&apos;s logistics, finances, travel, or a piece of creative work that needs to look as good as the thinking behind it, I bring the same thing to all of it: structure, follow-through, and an obsessive attention to the details that make things actually work.
              </p>
              <p className="font-semibold text-primary">
                If it feels like too many moving parts, that&apos;s usually where I do my best work. Let&apos;s talk about what&apos;s on your plate.
              </p>
            </div>
          </div>

          <div className="max-w-3xl mx-auto mb-10 text-center space-y-2">
            <span className="font-mono text-[11px] font-bold text-accent-blue tracking-widest uppercase">
              A Few Examples — Not The Full List
            </span>
            <p className="font-sans text-text-secondary text-sm md:text-base leading-relaxed">
              These are the projects I get asked about most, but they&apos;re a sample, not a menu. If what you need doesn&apos;t fit neatly into one of these, reach out anyway — I&apos;m open to almost anything.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {SERVICES.map((service, index) => {
              const organicClass = index % 3 === 0 
                ? 'rounded-organic-1 hover:rounded-organic-2' 
                : index % 3 === 1 
                  ? 'rounded-organic-2 hover:rounded-organic-3' 
                  : 'rounded-organic-3 hover:rounded-organic-1';
              return (
                <div 
                  key={service.id}
                  className={`bg-white p-8 md:p-10 ${organicClass} border border-gray-100/85 shadow-md hover:shadow-xl hover:shadow-accent-orange/[0.02] transition-all duration-500 flex flex-col justify-between`}
                >
                  <div className="space-y-6">
                    <div className="w-12 h-12 rounded-organic-1 bg-accent-blue/10 flex items-center justify-center text-accent-blue">
                      <ServiceIcon name={service.iconName} className="w-6 h-6" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xl md:text-2xl font-bold font-serif text-primary">
                        {service.title}
                      </h3>
                      <p className="font-mono text-xs font-bold text-accent-blue">
                        {service.headline}
                      </p>
                    </div>

                    <p className="font-sans text-text-secondary text-sm md:text-base leading-relaxed">
                      {service.body}
                    </p>

                    <div className="pt-4 border-t border-gray-100">
                      <h4 className="font-sans font-bold text-xs uppercase text-primary tracking-wider mb-3">
                        {service.id === "travel" ? "What's Included:" : "Examples:"}
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {service.whatsIncluded.map((item, idx) => (
                          <li key={idx} className="font-sans text-xs text-text-secondary flex items-start">
                            <CheckCircle2 className="w-3.5 h-3.5 text-accent-blue shrink-0 mt-0.5 mr-1.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. How It Works Section */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <span className="font-mono text-xs font-bold text-accent-orange tracking-widest uppercase">
              METHODOLOGY
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-extrabold text-primary tracking-tight">
              Simple process, <span className="text-accent-blue italic font-serif font-semibold">real results.</span>
            </h2>
            <p className="font-sans text-text-secondary text-sm md:text-base">
              A straightforward, transparent, and timeline-driven approach to solving problems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Step 1 */}
            <div className="p-6 bg-neutral-light/60 rounded-organic-1 hover:rounded-organic-2 border border-gray-200/60 text-center relative space-y-4 transition-all duration-500 hover:-translate-y-1 shadow-md hover:shadow-xl">
              <div className="w-10 h-10 rounded-full bg-accent-orange text-white font-serif font-bold flex items-center justify-center mx-auto shadow-sm">
                1
              </div>
              <h3 className="font-serif font-bold text-lg text-primary">
                Reach out
              </h3>
              <p className="font-sans text-text-secondary text-sm leading-relaxed">
                Send a quick message telling me what you are working on, where you feel stuck, and what you are looking to achieve.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-6 bg-neutral-light/60 rounded-organic-2 hover:rounded-organic-3 border border-gray-200/60 text-center relative space-y-4 transition-all duration-500 hover:-translate-y-1 shadow-md hover:shadow-xl">
              <div className="w-10 h-10 rounded-full bg-accent-blue text-white font-serif font-bold flex items-center justify-center mx-auto shadow-sm">
                2
              </div>
              <h3 className="font-serif font-bold text-lg text-primary">
                We scope it
              </h3>
              <p className="font-sans text-text-secondary text-sm leading-relaxed">
                We will have a quick 15-minute alignment conversation to clarify the specific deliverables, outline timelines, and agree on a fair rate.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-6 bg-neutral-light/60 rounded-organic-3 hover:rounded-organic-1 border border-gray-200/60 text-center relative space-y-4 transition-all duration-500 hover:-translate-y-1 shadow-md hover:shadow-xl">
              <div className="w-10 h-10 rounded-full bg-primary text-white font-serif font-bold flex items-center justify-center mx-auto shadow-sm">
                3
              </div>
              <h3 className="font-serif font-bold text-lg text-primary">
                I get to work
              </h3>
              <p className="font-sans text-text-secondary text-sm leading-relaxed">
                I map out the plan, build the custom systems and solutions, and hand over a complete, highly organized package with zero downstream stress.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3b. About Me (taken from the career page) */}
      <section id="about-me" className="py-16 bg-white snap-start scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">

          <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif font-extrabold text-primary tracking-tight mb-5 text-left">
            The person <span className="text-accent-orange italic font-serif font-semibold">behind</span> the portfolio.
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-stretch items-start">

            {/* Left side column: Photo placeholder and personal stats */}
            <div className="lg:col-span-5 flex flex-col lg:justify-start gap-3 lg:h-full">

              {/* Styled Headshot Photo Area */}
              {/* PLACEHOLDER: Professional headshot, warm lighting preferred */}
              <div className={`relative group rounded-organic-2 hover:rounded-organic-3 overflow-hidden shadow-xl bg-gradient-to-tr from-primary to-accent-blue/30 flex flex-col justify-end border border-gray-100/80 transition-all duration-700 ease-in-out w-full lg:w-[83%] ${
                isCorporateSite ? "aspect-[4/5] p-6" : "aspect-[4/5] p-8"
              }`}>
                {!imageError ? (
                  <img
                    src="/assets/images/morgan-about-2.jpg"
                    alt="Morgan Pugh"
                    onError={() => {
                      console.log("Headshot failed to load at assets/images/morgan-about-2.jpg, falling back to beautiful styled gradient block.");
                      setImageError(true);
                    }}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover object-[0%_85%] scale-[1.6] transition-transform duration-500 group-hover:scale-[1.65]"
                  />
                ) : (
                  <div className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-80" />
                )}

                {/* Visual mountain skyline vector behind */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/30 to-transparent" />

                {/* Overlay content explaining portrait */}
                <div className={`relative z-10 text-white ${isCorporateSite ? "space-y-1" : "space-y-2"}`}>
                  <div className={`rounded-full bg-accent-orange/20 border border-accent-orange flex items-center justify-center text-accent-orange ${
                    isCorporateSite ? "w-7 h-7 mb-1.5" : "w-10 h-10 mb-3"
                  }`}>
                    <Compass className={isCorporateSite ? "w-3.5 h-3.5 animate-pulse" : "w-5 h-5 animate-pulse"} />
                  </div>
                  <span className={`font-mono font-bold tracking-widest text-accent-blue uppercase block ${
                    isCorporateSite ? "text-[9px]" : "text-[11px]"
                  }`}>
                    Denver, Colorado
                  </span>
                  <h3 className={`font-sans font-bold text-white ${isCorporateSite ? "text-base" : "text-xl"}`}>
                    Morgan Pugh
                  </h3>
                  {imageError && (
                    <p className="font-sans text-xs text-white/80 leading-relaxed bg-black/30 p-2.5 rounded backdrop-blur-xs">
                      [ To display your photo, place your image at: <code className="font-mono text-accent-orange bg-black/40 px-1 rounded">assets/images/morgan-about-2.jpg</code> ]
                    </p>
                  )}
                </div>

                {/* Subtle visual mountain peak graphic in corner representing Colorado */}
                <svg className="absolute bottom-0 right-0 w-48 h-24 text-white/5 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <polygon points="0,100 50,30 100,100" fill="currentColor" />
                  <polygon points="30,100 70,50 100,100" fill="currentColor" fillOpacity="0.5" />
                </svg>
              </div>

              {/* Personal Fact Badges */}
              <div className="space-y-2 w-full lg:w-[83%]">
                {PERSONAL_FACTS.map((fact, idx) => (
                  <div key={idx} className={`flex items-center space-x-3 bg-neutral-light rounded-xl border border-gray-100 ${
                    isCorporateSite ? "px-3 py-1.5" : "px-3.5 py-2"
                  }`}>
                    <span className={isCorporateSite ? "text-base" : "text-lg"}>{fact.icon}</span>
                    <span className={`font-sans font-semibold text-text-primary ${isCorporateSite ? "text-sm" : "text-base"}`}>{fact.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side column: Personal Story (Conversational & Engaging) */}
            <div className="lg:col-span-7 flex flex-col lg:justify-between gap-4 lg:h-full font-sans text-text-secondary text-base leading-relaxed">
              <div className="space-y-6">
                {isCorporateSite ? (
                  <>
                    <p>
                      I grew up outside of Kansas City, Kansas, in a childhood filled with competitive
                      sports&mdash;soccer, volleyball, basketball, and softball. I went to the University of Kansas
                      to study Finance, where I discovered a love for the mechanics of building and protecting value
                      over time&mdash;a mindset that built my instincts for due diligence and adaptability. My drive
                      for adventure eventually brought me west to Denver, and I haven&rsquo;t looked back.
                    </p>

                    <p>
                      When I&rsquo;m not mountain biking, skiing, or playing volleyball at Denver&rsquo;s parks,
                      I&rsquo;m building personal projects and learning new tools. Driven by a passion for animal
                      welfare, I solo-designed and coded{" "}
                      <a
                        href="https://rescue-kit.org"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent-orange font-bold hover:underline"
                      >
                        Rescue-kit
                      </a>
                      , a free platform that helps shelter fosters and volunteers scale and optimize their marketing
                      materials without needing design expertise. In building this, I embraced AI-assisted web
                      development and applied my UI/UX skills to solve a real-world problem I care deeply about.
                    </p>

                    <p>
                      I&rsquo;m also passionate about financial independence. Financially and professionally, I
                      think like a long-term operator: compound what matters, cut the drag, and stay patient as
                      momentum builds.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      I grew up in Overland Park, Kansas — deep in Chiefs and Royals territory — with a childhood built
                      around sports. Soccer, basketball, volleyball, softball: if it involved a team and competition, I
                      was in. That instinct toward collaboration and friendly pressure never really left me.
                    </p>

                    <p>
                      I headed to the University of Kansas to study finance, joined the rowing team, refereed intramural
                      sports, and found I genuinely loved thinking about how to build and protect value over time. After
                      graduation, I packed up for Denver and haven&apos;t looked back.
                    </p>

                    <p>
                      Colorado keeps me busy — mountain biking, skiing, volleyball in Wash Park, more hiking than I can
                      count. I love to travel, and I plan obsessively and optimize every dollar when I do: a 12-person
                      micro-wedding in Costa Rica, a bachelorette for 10 in Mexico City, adventures across Portugal, Spain,
                      Canada, and Hawaii. I genuinely love perfecting travel logistics — the research, the itineraries, the
                      moment it all clicks.
                    </p>

                    <p>
                      Animals have always been part of my life. I started volunteering at shelters when I was 16 and still
                      do — currently walking dogs at True Companions and fostering on and off for years. That&apos;s also
                      why I built{" "}
                      <a
                        href="https://rescue-kit.org"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent-orange font-bold hover:underline"
                      >
                        Rescue-kit
                      </a>
                      , a free tool I designed and coded solo to help rescue organizations and fosters create digital and
                      printable flyers and outreach materials without any kind of design or technical experience — the
                      kind of side project that reminds me why I love finding problems worth solving.
                    </p>

                    <p>
                      Financially, I&apos;m wired toward long-term thinking. I&apos;ve reached{" "}
                      <strong className="text-primary font-bold">Coast FIRE</strong> to retire by age 45, and I&apos;m working toward
                      full financial independence, which means I think about money the way I think about business
                      strategy: compound what matters, cut the drag, stay patient.
                    </p>
                  </>
                )}
              </div>

              <div className="bg-neutral-light border-l-4 border-accent-orange p-5 rounded-r-2xl">
                <span className="block font-sans font-bold text-primary text-sm mb-1">
                  THE GENERALIST ARCHETYPE: SYSTEMS THINKER
                </span>
                <p className="text-xs text-text-secondary leading-normal">
                  In professional diagnostics, I score as a masterful <strong className="font-bold text-primary">Systems Thinker</strong> — a type of generalist
                  who excels at seeing both the forest and the trees. I effortlessly navigate various domains to
                  optimize workflows, unravel complex problems, and solve root causes rather than just symptoms.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Inquiry / Contact Section */}
      <section id="consulting-contact" className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-accent-blue/10 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-accent-orange/10 blur-3xl" />

        <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10 space-y-8">
          <div className="text-center space-y-3">
            <span className="font-mono text-xs font-bold text-accent-orange tracking-widest uppercase">
              START A PROJECT
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-extrabold tracking-tight text-white">
              Ready to <span className="text-accent-orange italic font-serif font-semibold">clear your backlog?</span>
            </h2>
          </div>

          <p className="font-sans text-white/70 text-base md:text-lg max-w-2xl mx-auto text-center leading-relaxed">
            Whether it&apos;s one of the examples above or something else entirely — a project to get over the finish line,
            finances to untangle, a trip to plan, or anything else that needs a capable hand — let&apos;s talk.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 text-left items-start">
            {/* Left side: Information (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white/5 border border-white/10 p-5 rounded-2xl text-xs font-mono text-white/80 leading-relaxed">
                💡 Pricing is entirely tailored to your unique requirements. Fill out the form, and we can discuss the perfect set of deliverables and pricing based on your specific needs.
              </div>

              {/* LinkedIn Card */}
              <a 
                id="consulting-linkedin-link"
                href="https://www.linkedin.com/in/morgan-pugh-392819100/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-all hover:-translate-y-1 group flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-accent-blue/25 flex items-center justify-center text-accent-blue shrink-0">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="block font-mono text-[10px] uppercase font-bold text-white/50">LinkedIn Messaging</span>
                  <span className="block font-sans text-sm font-semibold text-white group-hover:text-accent-blue transition-colors">
                    linkedin.com/in/morgan-pugh
                  </span>
                </div>
              </a>

              {/* Denver Location Card */}
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white/80 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="block font-mono text-[10px] uppercase font-bold text-white/50">Based In</span>
                  <span className="block font-sans text-sm font-semibold text-white">
                    Denver, Colorado
                  </span>
                </div>
              </div>

            </div>

            {/* Right side: Email Form (7 cols) */}
            <div className="lg:col-span-7 bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm shadow-xl w-full">
              {!isSubmitted ? (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (!formName || !formEmail || !formMessage) return;
                    setIsSubmitting(true);
                    setFormError(false);
                    const ok = await submitToFormspree({
                      name: formName,
                      email: formEmail,
                      subject: "General Consulting Inquiry",
                      message: formMessage,
                    });
                    setIsSubmitting(false);
                    if (ok) {
                      setIsSubmitted(true);
                    } else {
                      setFormError(true);
                    }
                  }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[10px] uppercase font-bold text-white/60 mb-1.5">
                        Your Name
                      </label>
                      <input 
                        type="text" 
                        required
                        placeholder="John Doe"
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-accent-orange/50 transition-colors placeholder:text-white/50"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase font-bold text-white/60 mb-1.5">
                        Your Email
                      </label>
                      <input 
                        type="email" 
                        required
                        placeholder="john@example.com"
                        value={formEmail}
                        onChange={(e) => setFormEmail(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-accent-orange/50 transition-colors placeholder:text-white/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase font-bold text-white/60 mb-1.5">
                      Subject
                    </label>
                    <input 
                      type="text"
                      required
                      value="General Consulting Inquiry"
                      disabled
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white/60 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase font-bold text-white/60 mb-1.5">
                      Tell me about your project
                    </label>
                    <textarea 
                      required
                      rows={4}
                      placeholder="Tell me a little about where you are stuck or what you need help with..."
                      value={formMessage}
                      onChange={(e) => setFormMessage(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-accent-orange/50 transition-colors placeholder:text-white/50 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-accent-orange hover:bg-accent-orange/95 disabled:bg-accent-orange/50 text-white font-bold py-3.5 rounded-xl text-sm transition-all flex items-center justify-center gap-2 group cursor-pointer shadow-lg shadow-accent-orange/20"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending Inquiry...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <span>Send Inquiry</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    )}
                  </button>

                  {formError && (
                    <p className="text-red-400 text-xs text-center">
                      Something went wrong sending your inquiry. Please try again, or email me directly at{" "}
                      <a href="mailto:morgantpugh3@gmail.com" className="underline">morgantpugh3@gmail.com</a>.
                    </p>
                  )}
                </form>
              ) : (
                <div className="text-center py-12 space-y-6">
                  <div className="w-16 h-16 rounded-full bg-accent-orange/20 border border-accent-orange flex items-center justify-center mx-auto text-accent-orange">
                    <Mail className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-sans font-bold text-xl text-white">Inquiry Received!</h3>
                    <p className="font-sans text-white/70 text-sm max-w-md mx-auto leading-relaxed">
                      Thank you, <strong className="text-accent-orange font-semibold">{formName}</strong>. Your consulting inquiry has been received. I will review the details and get back to you at <strong className="text-white font-semibold">{formEmail}</strong> within 48 hours with next steps!
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setFormName("");
                      setFormEmail("");
                      setFormMessage("");
                      setIsSubmitted(false);
                    }}
                    className="font-mono text-xs text-accent-blue hover:underline cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
