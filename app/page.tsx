import { HeroSection } from '@/components/Hero';
import { Facts, TechStrip, type Fact } from '@/components/Snapshot';
import ProjectsSection from '@/components/Projects';
import AboutSection from '@/components/About';
import SkillsSection from '@/components/Skills';
import Journey from '@/components/Journey';
import BlogsSection from '@/components/Blogs';
import ContactSection from '@/components/ContactSection';
import NewYearGreeting from '@/components/new-year-2027/NewYearGreeting';
import PageShell from '@/components/site/PageShell';
import { calculateTotalExperience, formatExperience } from '@/lib/utils';
import { Suspense } from 'react';
import { PortfolioDataTypes } from '@/lib/data';
import { Metadata } from 'next';
import { HeroSkeleton } from '@/components/Skeletons';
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
    // order set in the admin. The home page shows the first three with a screenshot large.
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
        headline: hero.headline || '',
        description: hero.description || '',
        ctaPrimary: hero.ctaPrimaryText || '',
        ctaSecondary: hero.ctaSecondaryText || '',
        ctaPrimaryLink: hero.ctaPrimaryLink || undefined,
        ctaSecondaryLink: hero.ctaSecondaryLink || undefined,
      },
      homeMap: fetchedData.homeMap ?? null,
      about: {
        ...about,
        title: about.title || (firstName ? `Hi, I'm ${firstName}.` : 'About'),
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

const technologiesIn = (data: PortfolioDataTypes) => [...new Set(data.techStack.flatMap((stack) => stack.items))];

// Headline numbers, counted from the data so they never go stale
function buildFacts(data: PortfolioDataTypes): Fact[] {
  return [
    { value: data.about.experience.display, label: 'of experience' },
    { value: String(data.projects.length), label: 'projects' },
    { value: String(technologiesIn(data).length), label: 'technologies used' },
    { value: String(data.certifications.length), label: 'certifications' },
  ].filter((fact) => fact.value && fact.value !== '0');
}

async function Content() {
  const data = await getData();
  // Only if the page was built while the API was unreachable; the next
  // regeneration (within five minutes) fills it in.
  if (!data) {
    return (
      <section className="ui-container py-24" role="status">
        <p className="text-lg">The content is loading. Please refresh in a moment.</p>
      </section>
    );
  }
  return (
    <>
      <HeroSection data={data.hero} homeMap={data.homeMap} />
      <TechStrip technologies={[...technologiesIn(data), ...data.projects.flatMap((p) => p.tags)]} />
      <Facts facts={buildFacts(data)} />
      <ProjectsSection projects={data.projects} />
      <AboutSection data={data.about} name={data.name} />
      <SkillsSection techStack={data.techStack} />
      <Journey experience={data.experience} education={data.education} certifications={data.certifications} />
      <BlogsSection blogs={data.blogs} />
      <div className="mt-22 lg:mt-35">
        <ContactSection email={data.meta.email} phone={data.meta.phone} location={data.about.location} socials={data.socials ?? []} />
      </div>
    </>
  );
}

export default function Home() {
  return (
    <PageShell>
      <NewYearGreeting />
      <Suspense fallback={<HeroSkeleton />}>
        <Content />
      </Suspense>
    </PageShell>
  );
}
