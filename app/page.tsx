import { HeroSection } from '@/components/Hero';
import AboutSection from '@/components/About';
import ProjectsSection from '@/components/Projects';
import ExperienceSection from '@/components/Experience';
import SkillsSection from '@/components/Skills';
import EducationSection from '@/components/Education';
import CertificationsSection from '@/components/Certifications';
import BlogsSection from '@/components/Blogs';
import Stats from '@/components/Stats';
import HireCta from '@/components/HireCta';
import NewYearGreeting from '@/components/new-year-2027/NewYearGreeting';
import PageShell from '@/components/site/PageShell';
import { calculateTotalExperience, formatExperience } from '@/lib/utils';
import { Suspense } from 'react';
import { PortfolioDataTypes } from '@/lib/data';
import { Metadata } from 'next';
import { HeroSkeleton, SectionSkeleton } from '@/components/Skeletons';
import { unstable_cache } from 'next/cache';
import { getPortfolio } from '@/lib/portfolio';

// ---------------------------------------------------------------------------
// getData() wrapped in unstable_cache:
//   - Memoizes the fetch + transform so both generateMetadata() and the page
//     components share ONE cached result — eliminating the duplicate 6s API call.
//   - revalidate: 300 → 5-min ISR. Portfolio data rarely changes; 60s was too
//     short and caused frequent cold-path SSR blocks.
// ---------------------------------------------------------------------------
const getData = unstable_cache(
  async function fetchPortfolioData(): Promise<PortfolioDataTypes | null> {
    // Throws at runtime if the API is down (the last good page keeps being
    // served); null only during a build without the API. Every value comes
    // from the admin: anything left empty there is left off the page.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const fetchedData: any = await getPortfolio();
    if (!fetchedData) return null;

    // --- Data Transformation ---

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const experienceTransformed = (fetchedData.experience || []).map((exp: any) => ({
      ...exp,
      startDate: new Date(exp.startDate),
      endDate: exp.endDate && !exp.currentlyWorking ? new Date(exp.endDate) : "present"
    }));

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const certificationsTransformed = (fetchedData.certifications || []).map((cert: any) => ({
      ...cert,
      issueDate: new Date(cert.issueDate)
    }));

    let totalYears = 0;
    let totalMonths = 0;
    let displayStr = "";
    let displaySuffixStr = "";
    let showPlusBool = false;

    if (experienceTransformed.length > 0) {
      const result = calculateTotalExperience(experienceTransformed);
      const { display, displaySuffix, showPlus } = formatExperience(result.years, result.months);
      totalYears = result.years;
      totalMonths = result.months;
      displayStr = display;
      displaySuffixStr = displaySuffix ?? "";
      showPlusBool = showPlus;
    }

    const name: string = fetchedData.name || '';
    const firstName = name.split(' ')[0];
    const hero = fetchedData.hero ?? {};
    const about = fetchedData.about ?? {};

    // Featured projects lead (in their featured order), then the rest in the
    // order set in the admin. The home page shows the first four.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const projects = [...(fetchedData.projects || [])].sort((a: any, b: any) =>
      Number(!!b.featured) - Number(!!a.featured) ||
      (a.featured && b.featured ? (a.featuredOrder ?? 0) - (b.featuredOrder ?? 0) : 0)
    );

    const enrichedData: PortfolioDataTypes = {
      name,
      meta: {
        title: fetchedData.title || '',
        email: fetchedData.email || '',
        phone: fetchedData.phone || undefined,
      },
      hero: {
        ...hero,
        badge: hero.badge || '',
        roles: hero.roles ?? [],
        titlePrefix: hero.titlePrefix || '',
        titleSuffix: hero.titleSuffix || '',
        description: hero.description || '',
        ctaPrimary: hero.ctaPrimaryText || '',
        ctaSecondary: hero.ctaSecondaryText || '',
        ctaPrimaryLink: hero.ctaPrimaryLink || undefined,
        ctaSecondaryLink: hero.ctaSecondaryLink || undefined,
      },
      about: {
        ...about,
        title: about.title || (firstName ? `Hi, I'm ${firstName}.` : ''),
        experience: {
          years: totalYears,
          months: totalMonths,
          label: about.experienceLabel || '',
          display: displayStr,
          displaySuffix: displaySuffixStr,
          sign: showPlusBool ? "+" : ""
        },
        languages: about.languages ?? [],
        location: about.location || '',
        image: fetchedData.avatar || about.profileImageUrl || about.image || '',
        description: about.description || '',
        skills: about.skills ?? [],
        // The resume uploaded in the admin (Profile → résumé)
        resumeUrl: fetchedData.resume || about.resumeUrl || undefined,
      },
      techStack: fetchedData.techStack || [],
      education: fetchedData.education || [],
      certifications: certificationsTransformed,
      projects,
      experience: experienceTransformed,
      blogs: fetchedData.blogs || [],
      avatar: fetchedData.avatar || undefined,
      socials: fetchedData.socials ?? [],
      themeColor: fetchedData.themeColor,
      fontPairing: fetchedData.fontPairing,
      borderRadius: fetchedData.borderRadius
    };

    return enrichedData;
  },
  ['portfolio-data'],
  { revalidate: 300 }
);

// Metadata: the home page uses the site defaults from the admin's SEO
// settings (app/layout.tsx), plus a canonical URL.
export const metadata: Metadata = { alternates: { canonical: '/' } };

// ---------------------------------------------------------------------------
// Headline numbers — derived from the data so they never go stale
// ---------------------------------------------------------------------------
function buildStats(data: PortfolioDataTypes) {
  const technologies = new Set(data.techStack.flatMap((stack) => stack.items)).size;
  // Same rule as the "live" label on a project card
  const live = data.projects.filter((p) => p.liveLink && p.status !== 'IN_PROGRESS' && p.status !== 'ARCHIVED').length;
  const stats = [
    { key: 'experience', value: data.about.experience.display, note: '● shipping' },
    { key: 'projects', value: String(data.projects.length), note: live > 0 ? `▲ ${live} live` : '● built' },
    { key: 'technologies', value: String(technologies), note: '● in the stack' },
    { key: 'certifications', value: String(data.certifications.length), note: '✔ verified' },
  ];
  return stats.filter((stat) => stat.value && stat.value !== '0');
}

// ---------------------------------------------------------------------------
// Above-fold: Hero, stats and About — priority content, renders first
// ---------------------------------------------------------------------------
async function AboveFold() {
  const data = await getData();
  if (!data) return <ContentUnavailable />;
  return (
    <>
      <HeroSection data={data.hero} resumeUrl={data.about.resumeUrl} />
      <Stats stats={buildStats(data)} />
      <AboutSection data={data.about} name={data.name} badge={data.hero.badge} />
    </>
  );
}

// Shown only if the page was built while the API was unreachable; the next
// regeneration (within five minutes) fills it in.
function ContentUnavailable() {
  return (
    <section className="tm-container py-24" role="status">
      <p className="tm-prompt mb-4">~ curl /api/portfolio</p>
      <p className="text-tm-amber">content is loading — refresh in a moment.</p>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Below-fold: Projects → contact CTA — streams in after hero is painted
// ---------------------------------------------------------------------------
async function BelowFold() {
  const data = await getData();
  if (!data) return null;
  return (
    <>
      <ProjectsSection projects={data.projects} />
      <SkillsSection techStack={data.techStack} />
      <div className="tm-container grid gap-12 py-12 lg:grid-cols-[1.4fr_1fr]">
        <ExperienceSection experience={data.experience} />
        <div className="space-y-12">
          <CertificationsSection certifications={data.certifications} />
          <EducationSection education={data.education} />
        </div>
      </div>
      <BlogsSection blogs={data.blogs} />
      <HireCta />
    </>
  );
}

// ---------------------------------------------------------------------------
// Page root — two independent Suspense boundaries for streaming
// ---------------------------------------------------------------------------
export default function Home() {
  return (
    <PageShell>
      <NewYearGreeting />
      {/* Priority: Hero + About — skeleton until above-fold is ready */}
      <Suspense fallback={<HeroSkeleton />}>
        <AboveFold />
      </Suspense>

      {/* Deferred: rest of page streams in after hero is painted */}
      <Suspense fallback={<><SectionSkeleton /><SectionSkeleton /></>}>
        <BelowFold />
      </Suspense>
    </PageShell>
  );
}
