# Changelog

What changed on the portfolio site, newest first. The current version is in `package.json`.

Version numbers follow [semantic versioning](https://semver.org):

- **Major** (2.0.0): a redesign, or a change that breaks existing links.
- **Minor** (1.1.0): a new page, section or feature.
- **Patch** (1.0.1): a fix, with nothing new.

Content edited in the admin is not a new version.

## How to update this file

Every pull request that changes how the app behaves raises the version and adds an entry here:

1. Run `npm version minor --no-git-tag-version` (or `patch`, or `major`). It updates `package.json` and `package-lock.json`.
2. Add an entry at the top of the list below, with the same version number.

If `development` already has a version that is not on `main` yet, add to that entry instead, and raise the number only if your change needs a bigger step.

## 2.0.1 (2027-01-02)

- The navigation no longer marks Contact as the current section when the home page opens.

## 2.0.0 (2027-01-02)

A new design for the whole site, replacing the terminal look. Every address and feature stays.

- Near-black background with a purple accent, new fonts for text (Inter), a new AV logo and matching icons.
- The home page opens with a map of how one project is built. It is edited in the admin under Home map (API 1.2.0, admin 1.4.0) and is left out until there is one.
- Projects with a screenshot are shown large on the home page, the others in a list. Experience and education share one line of years.
- The contact form is also on the home page, and has an optional subject (stored by API 1.2.0 or later).
- The navigation shows which section you are in. Uses moved to the footer and the search.
- The home page headline can be edited in the admin; the greeting and rotating roles are gone.
- Images are only shown where there is a real one. Nothing stands in for a missing screenshot.
- Removed 17 packages that were no longer used.

## 1.3.0 (2027-01-01)

- Visits are now recorded with the visitor's country, so the admin can show where visitors come from. Only the two-letter country code is sent, not a city or an exact location.

## 1.2.0 (2026-12-31)

- Added a New Year 2027 greeting to the home page: about five seconds of full-screen fireworks, once per device, then a card that stays until it is closed. It shows from 1 to 3 January 2027 in the visitor's time zone, and is a still card when reduced motion is on. Preview it at any date with `/?newyear=preview` or `/?newyear=still`. It is meant to be deleted afterwards; the steps are at the top of `components/new-year-2027/NewYearGreeting.tsx`.

## 1.1.1 (2026-12-30)

- Replaced the résumé PDF with the corrected version. Its address is the same.

## 1.1.0 (2026-12-29)

- Added the site's own icon, a green terminal prompt, for browser tabs, bookmarks and phone home screens. It replaces the default Next.js icon.
- Blog previews now end at a whole word, with "…", instead of stopping in the middle of one.
- The contact page leaves out the location row when no location is set in the admin.
- The project count on the home page shows how many projects are live, instead of saying all of them are in production.
- The deploy log on the home page and the footer now say how the site is really deployed: Vercel for the site, Render for the API.

## 1.0.0 (2026-12-29)

The first numbered release. It looks and works the same as the site that was already live. Everything below shipped as 0.1.0, so it is listed by release date.

### Released 2026-12-29

- The `/uses` page shows what is set in the admin.

### Released 2026-12-25

- Removed the built-in fallback text: the site only shows what is set in the admin.
- The logo, footer, blog author line and share image use the admin's data on every page.
- Page titles are shorter, with the site name from the SEO settings added.

### Released 2026-12-09

- Project summaries, images and categories saved in the admin now show up.
- Drafts, private items and scheduled posts are hidden.
- Blog links use readable addresses. Old links still work.
- The site title, description and other SEO details come from the admin.
- If the API is down, pages keep their last good version instead of showing sample content.
- Added security headers.

### Released 2026-12-08

- Redesigned the whole site with a terminal theme.
- The contact form has its own page.
- Added filters and search to projects and blog posts.

### Released 2026-12-07

- Upgraded Next.js for security fixes.
- Fixed the site falling back to sample content on Vercel.
- Fixed the previous and next links between projects.

### Before December 2026

Built the site: Next.js and Tailwind CSS, project and blog pages, the command palette, visitor tracking and automated checks. See the git history for details.
