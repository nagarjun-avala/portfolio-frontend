
import { About, Blog, Certification, Education, Experience, Hero, Meta, Project, Social, TechStack } from '@/lib/types';

export interface PortfolioDataTypes {
    name: string
    meta: Meta
    hero: Hero
    about: About
    techStack: TechStack
    education: Education[]
    certifications: Certification[]
    projects: Project[]
    experience: Experience[]
    blogs: Blog[]
    avatar?: string
    socials?: Social[]
    themeColor?: string
    fontPairing?: string
    borderRadius?: string
}

/**
 * Text the site falls back to when a profile field is empty in the admin.
 * It holds no projects, posts or other collections: those only ever come
 * from the API, so the site never shows made-up content. The phone number
 * is only shown when it is set in the admin.
 */
export const SITE_DEFAULTS = {
    name: "Nagarjun Avala",
    meta: {
        title: "Nagarjun Avala | Full Stack Developer",
        email: "nagarjun.avala.official@gmail.com",
    },
    hero: {
        badge: "Open to Work & Collaborations",
        roles: ["Full Stack Developer", "Technical Entrepreneur"],
        titlePrefix: "I am a",
        titleSuffix: "& Aspiring DevOps Engineer",
        description: "Building scalable EdTech solutions with modern web technologies and cloud infrastructure. Proven track record in full lifecycle product development.",
        ctaPrimary: "Explore My Work",
        ctaSecondary: "Contact Me",
    },
    about: {
        description: "Full-stack developer and technical entrepreneur with proven experience building scalable EdTech solutions. Led product development through complete lifecycle from ideation to deployment. Strong foundation in modern web technologies, DevOps practices, and user-centric design.",
        image: "/profile.jpg",
        location: "Hyderabad, India",
        languages: ["English (Professional)", "Hindi (Professional)", "Telugu (Native)"],
        experienceLabel: "of Experience",
        skills: [] as string[],
        resumeUrl: "/documents/resume.pdf",
    },
    avatar: "/profile.jpg",
    socials: [
        { platform: "GitHub", url: "https://github.com/nagarjun-avala", icon: "Github" },
        { platform: "LinkedIn", url: "https://www.linkedin.com/in/nagarjun-avala/", icon: "Linkedin" },
    ] as Social[],
};
