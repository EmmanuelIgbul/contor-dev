import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import {
  ArrowLeft,
  ArrowUpRight,
  Download,
  CheckCircle2,
  ListChecks,
  ShoppingBasket,
  ChartNoAxesCombined,
  MessageCircle,
  CheckCheck,
  Mic,
  Image as ImageIcon,
  Users,
  Pin,
  Bell,
  WifiOff,
} from "lucide-react";

const projects = {
  vaqu: {
    name: "VAQU",
    number: "001",
    category: "MOBILE APPLICATION",
    tagline: "Stay connected. Keep conversations moving.",
    description:
      "A real-time messaging app for direct conversations, voice notes, image sharing and everyday communication.",
    role: "Product Design & Full-Stack Mobile Development",
    platform: "Android",
    availability:
      "Production Android release available for download.",
    releaseVersion: "1.0.0",
    releaseSize: "99.64 MB",
    downloadUrl: "https://github.com/EmmanuelIgbul/vaqu-android/releases/download/v1.0.0/VAQU-1.0.0.apk",
    releaseUrl: "https://github.com/EmmanuelIgbul/vaqu-android/releases/tag/v1.0.0",
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "Supabase",
    ],
    overview: [
      "VAQU is an Android-first mobile messaging app that brings essential communication features into one focused interface, with an emphasis on responsive interactions and dependable message handling.",
      "Users can send messages, see read receipts and unread counts, share voice messages and images, and access their contacts. Conversation features such as typing indicators and pinned messages make chats easier to follow.",
      "Push notifications and an offline message queue help users stay connected when network conditions are unreliable. The app also includes account profiles, contact management and configurable settings.",
    ],
    technologyDescription:
      "Built with React Native, Expo and TypeScript, VAQU uses Supabase for authentication, database services and real-time functionality. The application also includes secure media handling, push notifications and message delivery support.",
    features: [
      {
        number: "01",
        icon: MessageCircle,
        title: "Direct messaging",
        description:
          "Send and receive messages in individual conversations.",
      },
      {
        number: "02",
        icon: CheckCheck,
        title: "Read receipts and unread counts",
        description:
          "Keep track of message status and conversations with unread messages.",
      },
      {
        number: "03",
        icon: Mic,
        title: "Voice messages",
        description:
          "Record and share voice messages directly within conversations.",
      },
      {
        number: "04",
        icon: ImageIcon,
        title: "Image sharing",
        description:
          "Share images with contacts as part of an ongoing conversation.",
      },
      {
        number: "05",
        icon: Users,
        title: "Contacts",
        description:
          "Access contacts and start conversations from the app.",
      },
      {
        number: "06",
        icon: Pin,
        title: "Pinned messages",
        description:
          "Keep important messages easy to find within a conversation.",
      },
      {
        number: "07",
        icon: Bell,
        title: "Push notifications",
        description:
          "Receive notifications that help you keep up with conversations.",
      },
      {
        number: "08",
        icon: WifiOff,
        title: "Offline message delivery",
        description:
          "Support message delivery when connectivity is interrupted.",
      },
    ],
    heroImages: [
      {
        src: "/VAQU-PORTFOLIO-ASSETS/01-home-dark.png",
        alt: "VAQU home screen in dark mode",
      },
      {
        src: "/VAQU-PORTFOLIO-ASSETS/02-chat-light.png",
        alt: "VAQU conversation screen in light mode",
      },
    ],
    screenshots: [
      {
        src: "/VAQU-PORTFOLIO-ASSETS/01-home-dark.png",
        title: "Home screen",
        theme: "Dark mode",
      },
      {
        src: "/VAQU-PORTFOLIO-ASSETS/01-home-light.png",
        title: "Home screen",
        theme: "Light mode",
      },
      {
        src: "/VAQU-PORTFOLIO-ASSETS/02-chat-dark.png",
        title: "Conversations",
        theme: "Dark mode",
      },
      {
        src: "/VAQU-PORTFOLIO-ASSETS/02-chat-light.png",
        title: "Conversations",
        theme: "Light mode",
      },
      {
        src: "/VAQU-PORTFOLIO-ASSETS/03-voice-messages-dark.png",
        title: "Voice messages",
        theme: "Dark mode",
      },
      {
        src: "/VAQU-PORTFOLIO-ASSETS/03-voice-messages-light.png",
        title: "Voice messages",
        theme: "Light mode",
      },
      {
        src: "/VAQU-PORTFOLIO-ASSETS/04-image-sharing-dark.png",
        title: "Image sharing",
        theme: "Dark mode",
      },
      {
        src: "/VAQU-PORTFOLIO-ASSETS/04-image-sharing-light.png",
        title: "Image sharing",
        theme: "Light mode",
      },
      {
        src: "/VAQU-PORTFOLIO-ASSETS/05-contacts-dark.png",
        title: "Contacts",
        theme: "Dark mode",
      },
      {
        src: "/VAQU-PORTFOLIO-ASSETS/05-contacts-light.png",
        title: "Contacts",
        theme: "Light mode",
      },
      {
        src: "/VAQU-PORTFOLIO-ASSETS/06-typing-indicator-dark.png",
        title: "Typing indicator",
        theme: "Dark mode",
      },
      {
        src: "/VAQU-PORTFOLIO-ASSETS/06-typing-indicator-light.png",
        title: "Typing indicator",
        theme: "Light mode",
      },
      {
        src: "/VAQU-PORTFOLIO-ASSETS/07-pinned-message-dark.png",
        title: "Pinned messages",
        theme: "Dark mode",
      },
      {
        src: "/VAQU-PORTFOLIO-ASSETS/07-pinned-message-light.png",
        title: "Pinned messages",
        theme: "Light mode",
      },
      {
        src: "/VAQU-PORTFOLIO-ASSETS/08-profile-settings-dark.png",
        title: "Profile and settings",
        theme: "Dark mode",
      },
      {
        src: "/VAQU-PORTFOLIO-ASSETS/08-profile-settings-light.png",
        title: "Profile and settings",
        theme: "Light mode",
      },
    ],
    video: "/VAQU-PORTFOLIO-ASSETS/App-Demo/vaqu-app-demo.mp4",
    videoTitle: "VAQU application demo",
  },

  grocify: {
    name: "Grocify",
    number: "002",
    category: "MOBILE APPLICATION",
    tagline: "Plan smarter. Shop happier.",
    description:
      "A grocery shopping planner designed to simplify everyday shopping.",
    role: "Product Design & Full-Stack Mobile Development",
    platform: "Android",
    availability: undefined,
    releaseVersion: undefined,
    releaseSize: undefined,
    downloadUrl: undefined,
    releaseUrl: undefined,
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "Expo Router",
      "NativeWind",
      "Clerk",
      "Drizzle ORM",
      "Neon",
    ],
    overview: [
      "Grocify is a grocery shopping planner built to make everyday shopping more organised. It gives users a simple place to prepare shopping lists, manage grocery items and keep track of their purchases.",
      "Users can create lists, add the items they need, mark items as purchased and clear completed items when preparing for their next shopping trip.",
      "The application also includes an insights dashboard and supports both light and dark themes.",
    ],
    technologyDescription:
      "Grocify was developed using a modern mobile development stack, with tools for application development, authentication, database integration and interface styling.",
    features: [
      {
        number: "01",
        icon: ShoppingBasket,
        title: "Shopping list management",
        description:
          "Create grocery lists and organise the items needed for each shopping trip.",
      },
      {
        number: "02",
        icon: CheckCircle2,
        title: "Purchase tracking",
        description:
          "Mark items as purchased and keep track of what is still left on your list.",
      },
      {
        number: "03",
        icon: ChartNoAxesCombined,
        title: "Shopping insights",
        description:
          "View shopping activity and completion information through the insights dashboard.",
      },
      {
        number: "04",
        icon: ListChecks,
        title: "List organisation",
        description:
          "Clear completed items when you are ready to prepare for another shopping trip.",
      },
    ],
    heroImages: [
      {
        src: "/projects/grocify/screenshots/list-dark.png",
        alt: "Grocify grocery list in dark mode",
      },
      {
        src: "/projects/grocify/screenshots/insights-light.png",
        alt: "Grocify insights dashboard in light mode",
      },
    ],
    screenshots: [
      {
        src: "/projects/grocify/screenshots/list-dark.png",
        title: "Grocery list",
        theme: "Dark mode",
      },
      {
        src: "/projects/grocify/screenshots/list-light.png",
        title: "Grocery list",
        theme: "Light mode",
      },
      {
        src: "/projects/grocify/screenshots/planner-dark.png",
        title: "Shopping planner",
        theme: "Dark mode",
      },
      {
        src: "/projects/grocify/screenshots/planner-light.png",
        title: "Shopping planner",
        theme: "Light mode",
      },
      {
        src: "/projects/grocify/screenshots/insights-dark.png",
        title: "Shopping insights",
        theme: "Dark mode",
      },
      {
        src: "/projects/grocify/screenshots/insights-light.png",
        title: "Shopping insights",
        theme: "Light mode",
      },
      {
        src: "/projects/grocify/screenshots/authentication-dark.png",
        title: "Authentication",
        theme: "Dark mode",
      },
      {
        src: "/projects/grocify/screenshots/feedback.png",
        title: "Feedback",
        theme: "Application screen",
      },
    ],
    video: "/projects/grocify/videos/Grocify%20demo%20test.mp4",
    videoTitle: "Grocify application demo",
  },
};

export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects[slug as keyof typeof projects];

  if (!project) {
    return { title: "Project not found | contor//dev" };
  }

  return {
    title: project.name + " | contor//dev",
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects[slug as keyof typeof projects];

  if (!project) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#09090d] px-6 text-center">
        <div>
          <p className="font-mono text-xs tracking-widest text-accent">
            404 / PROJECT NOT FOUND
          </p>
          <h1 className="mt-5 font-heading text-4xl font-semibold text-white">
            This project doesn&apos;t exist.
          </h1>
          <Link
            href="/work"
            className="mt-8 inline-flex items-center gap-2 text-sm text-accent"
          >
            <ArrowLeft size={16} /> Back to work
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#09090d] text-[#f4f1fa]">
      <Navbar backLink />

      {/* Project introduction */}
      <section className="section-container relative py-24 md:py-32">
        <div className="pointer-events-none absolute -right-40 top-0 h-[480px] w-[480px] rounded-full bg-[#8b5cf6]/[0.08] blur-[140px]" />

        <div className="relative">
          <div className="section-label mb-8">
            SELECTED WORK / {project.number}
          </div>

          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="mb-4 font-mono text-xs tracking-[0.18em] text-accent">
                {project.category}
              </p>

              <h1 className="font-heading text-[clamp(4rem,10vw,8rem)] font-semibold leading-none tracking-[-0.07em]">
                {project.name}<span className="text-accent">.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-[#a5a1ad] md:text-lg">
                {project.tagline} {project.description}
              </p>

              {project.downloadUrl && (
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={project.downloadUrl}
                    className="inline-flex items-center gap-2 rounded-full bg-[#a78bfa] px-6 py-3.5 text-sm font-semibold text-[#09090d] transition hover:-translate-y-0.5 hover:bg-[#b69cff]"
                  >
                    <Download size={17} />
                    Download for Android
                  </a>
                  <a
                    href={project.releaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-[#c7c2d0] transition hover:text-white"
                  >
                    View release <ArrowUpRight size={15} />
                  </a>
                  <p className="w-full font-mono text-[11px] text-[#77727f]">
                    Android · v{project.releaseVersion} · {project.releaseSize}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-3 text-xs text-[#a5a1ad]">
              <span>MY ROLE</span>
              <span className="text-sm text-white">{project.role}</span>
              <span className="mt-2">PLATFORM</span>
              <span className="text-sm text-white">{project.platform}</span>
              {project.availability && (
                <>
                  <span className="mt-2">TESTING STATUS</span>
                  <span className="max-w-xs text-sm leading-6 text-white">
                    {project.availability}
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Project hero images */}
          <div className="relative mt-16 overflow-hidden rounded-2xl border border-[#292631] bg-[#111016] px-6 pt-12 md:px-12 md:pt-16">
            <div className={`pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full ${slug === "grocify" ? "bg-[#22c55e]/15" : "bg-[#8b5cf6]/15"} blur-[100px]`} />

            <div className="relative mx-auto grid max-w-3xl grid-cols-2 items-end gap-5 md:gap-10">
              {project.heroImages.map((image) => (
                <Image
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  width={483}
                  height={1020}
                  priority
                  className="relative z-10 mx-auto h-auto w-full max-w-[260px] drop-shadow-2xl"
                  sizes="(max-width: 768px) 42vw, 260px"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="border-t border-white/[0.06] py-24">
        <div className="section-container grid gap-12 md:grid-cols-[0.7fr_1.3fr]">
          <div>
            <div className="section-label mb-5">01 / OVERVIEW</div>
            <h2 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
              About the project<span className="text-accent">.</span>
            </h2>
          </div>

          <div className="max-w-2xl space-y-6 text-sm leading-8 text-[#a5a1ad] md:text-base">
            {project.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-white/[0.06] py-24">
        <div className="section-container">
          <div className="section-label mb-5">02 / FUNCTIONALITY</div>

          <h2 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
            Built around everyday needs<span className="text-accent">.</span>
          </h2>

          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {project.features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.number}
                  className="rounded-2xl border border-[#292631] bg-[#111016] p-7 transition-colors hover:border-[#a78bfa]/40 md:p-9"
                >
                  <div className="flex items-center justify-between">
                    <Icon size={23} className="text-accent" />
                    <span className="font-mono text-xs text-[#77727f]">
                      {feature.number}
                    </span>
                  </div>

                  <h3 className="mt-8 font-heading text-xl font-semibold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#a5a1ad]">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="border-t border-white/[0.06] py-24">
        <div className="section-container grid gap-10 md:grid-cols-[0.7fr_1.3fr]">
          <div>
            <div className="section-label mb-5">03 / TECHNOLOGY</div>
            <h2 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
              The technology behind it<span className="text-accent">.</span>
            </h2>
          </div>

          <div>
            <p className="max-w-xl text-sm leading-8 text-[#a5a1ad]">
              {project.technologyDescription}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-[#292631] bg-[#111016] px-4 py-2.5 font-mono text-xs text-[#c7c2d0]"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Demo video */}
      <section className="border-t border-white/[0.06] py-24">
        <div className="section-container">
          <div className="section-label mb-5">04 / PRODUCT DEMO</div>

          <h2 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
            See {project.name} in action<span className="text-accent">.</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-[#a5a1ad]">
            Watch a walkthrough of the application and its core experience.
          </p>

          <div className="mt-10 overflow-hidden rounded-2xl border border-[#292631] bg-[#111016]">
            <video
              className="aspect-video w-full"
              controls
              playsInline
              preload="metadata"
              aria-label={project.videoTitle}
            >
              <source src={project.video} type="video/mp4" />
              Your browser does not support embedded video.
            </video>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="border-t border-white/[0.06] py-24">
        <div className="section-container">
          <div className="section-label mb-5">05 / APPLICATION GALLERY</div>

          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <h2 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
                Inside {project.name}<span className="text-accent">.</span>
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#a5a1ad]">
                {slug === "vaqu"
                  ? "Explore the messaging experience across its core screens and light and dark themes."
                  : "A look at the interface across light and dark themes."}
              </p>
            </div>

            <span className="font-mono text-[10px] tracking-wider text-[#77727f]">
              {project.screenshots.length.toString().padStart(2, "0")} SCREENS
            </span>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {project.screenshots.map((screenshot) => (
              <div key={screenshot.src} className="group">
                <div className="overflow-hidden rounded-xl border border-[#292631] bg-[#111016] p-2 transition-colors group-hover:border-[#a78bfa]/50 sm:p-3">
                  <Image
                    src={screenshot.src}
                    alt={screenshot.title + " — " + screenshot.theme}
                    width={483}
                    height={1020}
                    className="h-auto w-full rounded-lg transition-transform duration-500 group-hover:scale-[1.025]"
                    sizes="(max-width: 768px) 45vw, 220px"
                  />
                </div>

                <div className="mt-4">
                  <p className="text-sm font-medium text-white">
                    {screenshot.title}
                  </p>
                  <p className="mt-1 font-mono text-[10px] text-[#77727f]">
                    {screenshot.theme}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-white/[0.06] py-28">
        <div className="section-container">
          <div className="rounded-2xl border border-[#292631] bg-[#111016] px-7 py-14 text-center md:px-16 md:py-20">
            <div className="section-label mb-6">MORE FROM CONTOR//DEV</div>

            <h2 className="font-heading text-3xl font-semibold tracking-tight md:text-5xl">
              More ideas. More things to build.
            </h2>

            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#a5a1ad]">
              Every project is another opportunity to turn an idea into a
              useful digital experience.
            </p>

            <Link
              href="/work"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#a78bfa] px-6 py-3.5 text-sm font-medium text-[#09090d] transition-transform hover:-translate-y-1"
            >
              Explore all projects <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="mt-12 flex justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs text-[#a5a1ad] transition-colors hover:text-white"
            >
              <ArrowLeft size={14} /> Back home
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-xs text-[#a5a1ad] transition-colors hover:text-accent"
            >
              Get in touch <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-8">
        <div className="section-container flex flex-col justify-between gap-4 text-xs text-[#77727f] sm:flex-row sm:items-center">
          <Link
            href="/"
            className="font-heading text-base font-bold text-white"
          >
            contor<span className="text-accent">{"//"}</span>dev
          </Link>

          <p>Turning ideas into digital experiences.</p>

          <p>© {new Date().getFullYear()} contor//dev</p>
        </div>
      </footer>
    </main>
  );
}
