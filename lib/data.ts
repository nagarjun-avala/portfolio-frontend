import { About, Blog, Certification, Education, Experience, Hero, HomeMap, Meta, Project, Social, TechStack } from '@/lib/types';

/** Portfolio content as the pages use it. Everything comes from the API. */
export interface PortfolioDataTypes {
    name: string
    meta: Meta
    hero: Hero
    homeMap: HomeMap | null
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
