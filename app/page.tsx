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
import PageShell from '@/components/site/PageShell';
import { calculateTotalExperience, formatExperience } from '@/lib/utils';
import { Suspense } from 'react';
import { SITE_DEFAULTS, PortfolioDataTypes } from '@/lib/data';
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
  async function fetchPortfolioData(): Promise<PortfolioDataTypes> {
    // Throws at runtime if the API is down (the last good page keeps being
    // served); null only during a build without the API.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const fetchedData: any = (await getPortfolio()) ?? {};
    const D = SITE_DEFAULTS;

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

    const name = fetchedData.name || D.name;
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
        title: fetchedData.title || D.meta.title,
        email: fetchedData.email || D.meta.email,
        phone: fetchedData.phone || undefined,
      },
      hero: {
        ...hero,
        badge: hero.badge || D.hero.badge,
        roles: hero.roles?.length ? hero.roles : D.hero.roles,
        titlePrefix: hero.titlePrefix || D.hero.titlePrefix,
        titleSuffix: hero.titleSuffix || D.hero.titleSuffix,
        description: hero.description || D.hero.description,
        ctaPrimary: hero.ctaPrimaryText || D.hero.ctaPrimary,
        ctaSecondary: hero.ctaSecondaryText || D.hero.ctaSecondary,
        ctaPrimaryLink: hero.ctaPrimaryLink || undefined,
        ctaSecondaryLink: hero.ctaSecondaryLink || undefined,
      },
      about: {
        ...about,
        title: `Hi, I'm ${firstName}.`,
        experience: {
          years: totalYears,
          months: totalMonths,
          label: about.experienceLabel || D.about.experienceLabel,
          display: displayStr,
          displaySuffix: displaySuffixStr,
          sign: showPlusBool ? "+" : ""
        },
        languages: about.languages?.length ? about.languages : D.about.languages,
        location: about.location || D.about.location,
        image: fetchedData.avatar || about.profileImageUrl || about.image || D.about.image,
        description: about.description || D.about.description,
        skills: about.skills?.length ? about.skills : D.about.skills,
        // The resume uploaded in the admin (Profile → resume) wins over the bundled file
        resumeUrl: fetchedData.resume || about.resumeUrl || D.about.resumeUrl,
      },
      techStack: fetchedData.techStack || [],
      education: fetchedData.education || [],
      certifications: certificationsTransformed,
      projects,
      experience: experienceTransformed,
      blogs: fetchedData.blogs || [],
      avatar: fetchedData.avatar || D.avatar,
      socials: fetchedData.socials?.length ? fetchedData.socials : D.socials,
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
  const stats = [
    { key: 'experience', value: data.about.experience.display, note: '● shipping' },
    { key: 'projects', value: String(data.projects.length), note: '▲ in production' },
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
  return (
    <>
      <HeroSection data={data.hero} resumeUrl={data.about.resumeUrl} />
      <Stats stats={buildStats(data)} />
      <AboutSection data={data.about} name={data.name} />
    </>
  );
}

// ---------------------------------------------------------------------------
// Below-fold: Projects → contact CTA — streams in after hero is painted
// ---------------------------------------------------------------------------
async function BelowFold() {
  const data = await getData();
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
