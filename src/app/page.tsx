import { Bell, Check } from "lucide-react";
import { DemoProvider } from "@/components/heron/demo-state";
import { HeronMark } from "@/components/heron/heron-mark";
import { IncidentCard } from "@/components/heron/incident-card";
import { LogbookPanel } from "@/components/heron/logbook-panel";
import { OnboardingPreview } from "@/components/heron/onboarding-preview";
import { SiteHeader } from "@/components/heron/site-header";
import { StatusBoard } from "@/components/heron/status-board";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const plans = [
  {
    name: "Solo",
    price: "$0",
    cadence: "forever",
    blurb: "For one restaurant, shop, or clinic.",
    features: [
      "1 website, 5 pages",
      "30-second checks",
      "Email alerts",
      "30-day history",
    ],
    cta: "Start free",
    href: "#status",
    featured: false,
  },
  {
    name: "Business",
    price: "$24",
    cadence: "per month",
    blurb: "For busy sites with online ordering and booking.",
    features: [
      "3 websites, 25 pages",
      "30-second checks",
      "Email and text alerts",
      "Monthly uptime report",
      "12-month history",
    ],
    cta: "Start 14-day trial",
    href: "#status",
    featured: true,
  },
  {
    name: "Studio",
    price: "$79",
    cadence: "per month",
    blurb: "For web designers and agencies with many clients.",
    features: [
      "250 pages across client sites",
      "15-second checks",
      "All your clients in one place",
      "Client reports with your logo",
      "Priority support",
    ],
    cta: "Talk to us",
    href: "#status",
    featured: false,
  },
];

const faqs = [
  {
    value: "setup",
    question: "How fast is setup?",
    answer:
      "Paste your web address and pick where alerts go. Most owners finish in under a minute, and checks start before you close the tab.",
  },
  {
    value: "noise",
    question: "Will Heron message me for every small problem?",
    answer:
      "No. A page has to fail twice before an alert is sent. You get one email or text per outage, not one every 30 seconds.",
  },
  {
    value: "platform",
    question: "My site runs on WordPress, Wix, or Squarespace. Does that work?",
    answer:
      "Yes. Heron checks the public web address, so it works on any platform, including a site built by hand. You do not need to add anything to your site.",
  },
  {
    value: "who",
    question: "Who gets the alerts?",
    answer:
      "You choose. Send them to your email, your phone, or both. You can add your web designer too, so you both see the alert at the same time.",
  },
  {
    value: "heron-down",
    question: "What happens if Heron itself goes down?",
    answer:
      "Checks run from four independent regions. If the dashboard is unreachable, alerts still go out from the remaining regions.",
  },
  {
    value: "cancel",
    question: "Can I cancel or export my data?",
    answer:
      "Cancel any time from the billing page. You can export your page history and incident timelines as CSV whenever you like.",
  },
];

const steps = [
  {
    title: "Add your web address",
    body: "Paste your home page, menu, or online ordering link. Checks start from four regions right away.",
  },
  {
    title: "Choose where alerts go",
    body: "Email, text message, or both. Each alert goes out once, with the page name and the time.",
  },
  {
    title: "Get told when it is back",
    body: "Heron sends an all-clear when the page loads again and saves the outage to your logbook.",
  },
];

const footerLinks = [
  {
    heading: "Product",
    links: [
      { label: "Overview", href: "#product" },
      { label: "How it works", href: "#how" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    heading: "Demo",
    links: [
      { label: "Status board", href: "#status" },
      { label: "Logbook", href: "#logbook" },
    ],
  },
];

function Sparkline() {
  return (
    <svg
      viewBox="0 0 320 64"
      preserveAspectRatio="none"
      className="h-16 w-full"
      role="img"
      aria-label="Page load time over the last 24 hours stays between 0.6 and 1.4 seconds"
    >
      <path
        d="M0 54 L320 54"
        stroke="#d5ded6"
        strokeWidth="1"
        strokeDasharray="2 4"
        fill="none"
      />
      <path
        d="M0 44 C18 40 26 46 42 42 S70 30 88 36 S118 48 136 38 S166 22 186 30 S216 44 234 34 S264 24 284 30 S306 26 316 18 L316 64 L0 64 Z"
        fill="rgba(18,59,44,0.08)"
      />
      <path
        d="M0 44 C18 40 26 46 42 42 S70 30 88 36 S118 48 136 38 S166 22 186 30 S216 44 234 34 S264 24 284 30 S306 26 316 18"
        fill="none"
        stroke="#123b2c"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="316" cy="18" r="3" fill="#e85d2a" />
    </svg>
  );
}

function MonitorPanel() {
  return (
    <div className="rounded-xl border border-ink/8 bg-mist/60 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-ink">brightleaf.co/menu</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Every 30 seconds from 4 regions
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#dcefe3] px-2.5 py-1 text-xs font-medium text-pine">
          <Check className="size-3.5" aria-hidden="true" />
          Online
        </span>
      </div>
      <div className="mt-4">
        <Sparkline />
      </div>
      <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground tabular-nums">
        <span>Typical load 0.8 s</span>
        <span>Last 24 hours</span>
      </div>
    </div>
  );
}

function AlertPanel() {
  return (
    <div className="rounded-xl border border-ink/8 bg-mist/50 p-4">
      <div className="flex items-start gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-clementine/12 text-clementine">
          <Bell className="size-4" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-medium text-ink">
            Online ordering is slow
          </p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            order.brightleaf.co took over 8 seconds to load at 19:42.
          </p>
        </div>
      </div>
      <p className="mt-4 border-t border-ink/8 pt-3 text-xs leading-relaxed text-muted-foreground">
        6 slow checks grouped into this one message, sent by email and text.
      </p>
    </div>
  );
}

function PlatformsPanel() {
  return (
    <div className="overflow-hidden rounded-xl border border-ink/8">
      <div className="flex items-center justify-between gap-3 border-b border-ink/8 bg-white px-4 py-2.5 text-xs text-muted-foreground">
        <span className="flex items-center gap-2">
          <span
            className="size-1.5 rounded-full bg-[#2f9e6e]"
            aria-hidden="true"
          />
          brightleaf.co
        </span>
        <span className="font-medium text-pine">Connected</span>
      </div>
      <div className="flex flex-col gap-3 bg-mist/50 px-4 py-4">
        <div className="flex flex-wrap gap-1.5">
          {["WordPress", "Squarespace", "Wix", "Shopify", "Custom site"].map(
            (name) => (
              <span
                key={name}
                className="rounded-full border border-ink/10 bg-white px-2.5 py-1 text-xs font-medium text-ink"
              >
                {name}
              </span>
            ),
          )}
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Paste any page address and Heron starts checking.
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <DemoProvider>
      <div id="top" className="min-h-full bg-mist text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-pine focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-mist"
      >
        Skip to content
      </a>

      <main id="main">
        <section className="relative isolate overflow-hidden bg-mist">
          <SiteHeader />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-32 pb-16 sm:pt-36 lg:pt-40 lg:pb-20">
            <div className="max-w-3xl">
              <h1 className="rise text-balance font-display text-[clamp(2rem,10.5vw,5.5rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-ink">
                Stay calm.
                <br />
                We&apos;re watching.
              </h1>
              <p className="rise rise-1 mt-6 max-w-xl text-pretty text-lg leading-relaxed text-ink/75">
                Heron checks your website every 30 seconds. If your menu,
                booking form, or online ordering stops working, you get one
                clear email or text before your customers tell you.
              </p>
              <div className="rise rise-2 mt-8 flex flex-wrap items-center gap-3">
                <a href="#pricing" className="btn btn-primary">
                  Start monitoring free
                </a>
                <a href="#status" className="btn btn-secondary">
                  See a live site check
                </a>
              </div>
              <p className="rise rise-2 mt-4 text-sm text-muted-foreground">
                Five pages free. No credit card. Checks from four regions.
              </p>
            </div>

            <div className="rise rise-3 mt-12 lg:mt-14">
              <StatusBoard />
            </div>
          </div>
        </section>

        <section id="product" className="bg-mist py-20 sm:py-24">
          <div className="mx-auto w-full max-w-6xl px-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <h2 className="max-w-xl text-balance font-display text-[clamp(1.5rem,7.4vw,2.25rem)] leading-[1.2] font-semibold tracking-[-0.03em] text-ink sm:text-5xl sm:leading-[1.12]">
                What Heron does
              </h2>
              <p className="max-w-md text-pretty text-[17px] leading-relaxed text-muted-foreground">
                Heron watches your website the way a customer would. When a
                page stops loading, you hear about it once, in plain words.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12">
              <article className="flex flex-col rounded-2xl border border-ink/10 bg-white p-6 sm:p-8 lg:col-span-7">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
                  Four regions, every 30 seconds
                </h3>
                <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
                  If one region cannot load your page, Heron confirms from two
                  more before it counts as down.
                </p>
                <div className="mt-8 flex flex-1 flex-col justify-end">
                  <MonitorPanel />
                </div>
              </article>

              <article className="flex flex-col rounded-2xl border border-ink/10 bg-white p-6 sm:p-8 lg:col-span-5">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
                  One alert per incident
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                  A broken page does not send a new message every 30 seconds.
                  You get one email or text, and a second one when it is
                  fixed.
                </p>
                <div className="mt-8 flex flex-1 flex-col justify-end">
                  <AlertPanel />
                </div>
              </article>

              <article className="flex flex-col rounded-2xl border border-ink/10 bg-white p-6 sm:p-8 lg:col-span-5">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
                  Works with any website
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                  No plugin or code to add. Your site can run on WordPress,
                  Squarespace, Wix, Shopify, or be built by hand.
                </p>
                <div className="mt-8 flex flex-1 flex-col justify-end">
                  <PlatformsPanel />
                </div>
              </article>

              <article className="flex flex-col rounded-2xl border border-ink/10 bg-white p-6 sm:p-8 lg:col-span-7">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
                  An incident logbook
                </h3>
                <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
                  Every outage keeps the time, the page, and how long it
                  lasted. Show it to your web designer when you ask what
                  happened.
                </p>
                <div className="mt-8 flex flex-1 flex-col justify-end">
                  <LogbookPanel />
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="night" className="bg-night text-mist">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 py-24 sm:py-28 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="text-balance font-display text-[clamp(1.5rem,7.4vw,2.25rem)] leading-[1.2] font-semibold tracking-[-0.03em] text-mist sm:text-5xl sm:leading-[1.12]">
                What a Saturday night alert looks like
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-mist/75">
                One message names the page, when it started, and who to call.
                No charts to read in the middle of dinner service.
              </p>
              <ul className="mt-8 flex flex-col gap-4">
                {[
                  "One alert per outage, not one every 30 seconds",
                  "Acknowledge from your phone",
                  "A second message tells you when the page is back",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[15px] leading-relaxed text-mist/85"
                  >
                    <Check
                      className="mt-1 size-4 shrink-0 text-clementine"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-7">
              <IncidentCard />
            </div>
          </div>
        </section>

        <section id="how" className="bg-mist py-20 sm:py-28">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <h2 className="text-balance font-display text-[clamp(1.5rem,7.4vw,2.25rem)] leading-[1.2] font-semibold tracking-[-0.03em] text-ink sm:text-5xl sm:leading-[1.12]">
                Set up in about a minute
              </h2>
              <p className="mt-4 max-w-lg text-pretty text-[17px] leading-relaxed text-muted-foreground">
                No plugin to install and no code to add. Three steps and your
                first check is live.
              </p>
              <ol className="mt-9 flex flex-col gap-7">
                {steps.map((step, index) => (
                  <li
                    key={step.title}
                    className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4"
                  >
                    <span className="flex size-9 items-center justify-center rounded-full border border-ink/15 bg-white font-display text-sm font-semibold text-pine">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-medium tracking-[-0.01em] text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-1 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-6">
              <OnboardingPreview />
            </div>
          </div>
        </section>

        <section
          id="pricing"
          className="border-y border-ink/8 bg-white py-20 sm:py-28"
        >
          <div className="mx-auto w-full max-w-6xl px-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <h2 className="max-w-xl text-balance font-display text-[clamp(1.5rem,7.4vw,2.25rem)] leading-[1.2] font-semibold tracking-[-0.03em] text-ink sm:text-5xl sm:leading-[1.12]">
                Pricing
              </h2>
              <p className="max-w-md text-pretty text-[17px] leading-relaxed text-muted-foreground">
                Start free and upgrade when you need text alerts or more than
                one location. Every plan includes checks from four regions.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
              {plans.map((plan) => (
                <article
                  key={plan.name}
                  className={
                    plan.featured
                      ? "flex flex-col rounded-2xl border border-pine bg-pine p-7 text-mist"
                      : "flex flex-col rounded-2xl border border-ink/10 bg-white p-7 text-ink"
                  }
                >
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">
                    {plan.name}
                  </h3>
                  <p
                    className={
                      plan.featured
                        ? "mt-1 text-sm text-mist/70"
                        : "mt-1 text-sm text-muted-foreground"
                    }
                  >
                    {plan.blurb}
                  </p>
                  <p className="mt-6 flex items-baseline gap-2">
                    <span className="font-display text-5xl font-semibold tracking-[-0.04em]">
                      {plan.price}
                    </span>
                    <span
                      className={
                        plan.featured
                          ? "text-sm text-mist/70"
                          : "text-sm text-muted-foreground"
                      }
                    >
                      {plan.cadence}
                    </span>
                  </p>
                  <ul className="mt-6 flex flex-1 flex-col gap-3 text-sm">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check
                          className={
                            plan.featured
                              ? "mt-0.5 size-4 shrink-0 text-clementine"
                              : "mt-0.5 size-4 shrink-0 text-pine"
                          }
                          aria-hidden="true"
                        />
                        <span
                          className={plan.featured ? "text-mist/85" : "text-ink/80"}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={plan.href}
                    className={`btn mt-8 w-full ${
                      plan.featured ? "btn-light" : "btn-outline"
                    }`}
                  >
                    {plan.cta}
                  </a>
                </article>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Prices in USD. Cancel any time. Solo stays free for as long as
              you like.
            </p>
          </div>
        </section>

        <section id="faq" className="bg-mist py-20 sm:py-28">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <h2 className="text-balance font-display text-[clamp(1.5rem,7.4vw,2.25rem)] leading-[1.2] font-semibold tracking-[-0.03em] text-ink sm:text-5xl sm:leading-[1.12]">
                Common questions
              </h2>
              <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">
                Still unsure? Break a page in the live demo above and watch
                what Heron does.
              </p>
              <a
                href="#status"
                className="mt-3 inline-flex min-h-11 items-center text-[15px] font-medium text-pine underline decoration-pine/25 underline-offset-4 transition-colors duration-150 hover:decoration-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
              >
                Try the live demo
              </a>
            </div>

            <div className="lg:col-span-8">
              <div className="rounded-2xl border border-ink/10 bg-white px-5 sm:px-7">
                <Accordion
                  type="single"
                  collapsible
                  defaultValue="setup"
                  className="w-full"
                >
                  {faqs.map((item) => (
                    <AccordionItem key={item.value} value={item.value}>
                      <AccordionTrigger className="py-5 text-left text-base font-medium text-ink hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine">
                        {item.question}
                      </AccordionTrigger>
                      <AccordionContent className="pb-5 text-[15px] leading-relaxed text-muted-foreground">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        </section>

        <section id="start" className="bg-pine text-mist">
          <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-28">
            <div className="max-w-2xl">
              <h2 className="text-balance font-display text-[clamp(1.5rem,7.4vw,2.25rem)] leading-[1.2] font-semibold tracking-[-0.03em] text-mist sm:text-5xl sm:leading-[1.12]">
                Start with one URL
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-mist/75">
                Add your home page or menu for free. Setup takes about a
                minute, and Heron stays quiet until something breaks.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a href="#status" className="btn btn-light">
                  Start monitoring free
                </a>
                <a
                  href="#faq"
                  className="inline-flex min-h-11 items-center text-sm font-medium text-mist underline decoration-mist/30 underline-offset-4 transition-colors duration-150 hover:decoration-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mist"
                >
                  Read the FAQ
                </a>
              </div>
              <p className="mt-5 text-sm text-mist/65">
                No credit card needed for Solo. Prices in USD.
              </p>
            </div>
          </div>

          <footer className="border-t border-white/10">
            <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
              <div>
                <a
                  href="#top"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg text-mist focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mist"
                >
                  <HeronMark className="size-7" />
                  <span className="font-display text-2xl leading-none font-semibold tracking-[-0.03em]">
                    Heron
                  </span>
                </a>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-mist/65">
                  Website checks that stay quiet until something breaks.
                </p>
              </div>

              {footerLinks.map((group) => (
                <div key={group.heading}>
                  <p className="text-sm font-medium text-mist">
                    {group.heading}
                  </p>
                  <ul className="mt-2 flex flex-col">
                    {group.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="inline-flex min-h-11 items-center text-sm text-mist/70 transition-colors duration-150 hover:text-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mist"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

            </div>

            <div className="border-t border-white/10">
              <div className="mx-auto flex w-full max-w-6xl justify-end px-6 py-6 text-xs text-mist/60">
                <p>Made by crxsh</p>
              </div>
            </div>
          </footer>
        </section>
      </main>
      </div>
    </DemoProvider>
  );
}
