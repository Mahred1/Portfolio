# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two primary audiences, weighted equally:

- **Hiring managers and recruiters** evaluating Mahfuz Redwan for a full-time role. They want fast evidence of skill, experience, and credibility.
- **Freelance and contract clients** (startups and small teams) deciding whether to hire him for a project. They want proof of delivery and trust signals.

Both arrive with limited time and scan the site before deciding whether to reach out.

## Product Purpose

A personal portfolio for Mahfuz Redwan, a full-stack developer. It exists to prove his work — projects, client reviews, experience, and education — and convert that proof into a contact email.

Success means a visitor browses the projects (and reviews), sees enough evidence to trust him, and gets in touch. Contact is the terminal action; projects are the primary proof.

## Positioning

Full-stack developer who builds fast web products and automated workflows end to end — treating engineering as a craft and shipping as a habit, taking ideas from whiteboard to production for startups and small teams.

## Operating Context

- Visitors browse on desktop and mobile; the site serves both with a persistent profile card (sidebar on desktop, top card on mobile).
- Projects and client reviews are managed in Sanity CMS (project `es7u7gis`, dataset `production`) and fetched server-side with short revalidation.
- Projects can be filtered by category; each project links to a detail page.
- The site supports light and dark themes, following the visitor's stored preference or OS setting.
- The main conversion path is `mailto:` contact from the profile card; social links (GitHub, LinkedIn) are secondary.

## Capabilities and Constraints

- Confirmed real content today: Sanity-backed projects and reviews; profile, hero, and contact details; experience and education entries.
- **Not yet real / placeholder today:** the tech stack list (repeated placeholder items), certificate cards (empty), achievement rows (empty), and hardcoded aggregate stats (profile stats 47 / 34 / 20; reviews header "5.0 average", "47 shipped", "89% repeat", and "6 testimonials · 4.8 average rating"). These must not be treated as verified facts.
- **Open items:** the CV download button has no file or URL yet; the Twitter/X social link currently points to the GitHub profile; the location string "Adiss Ababa,ET" has a spelling inconsistency.
- No testimonials, metrics, pricing, or credentials may be invented to fill gaps.

## Brand Commitments

- Name: Mahfuz Redwan. Role: Full-stack developer.
- Core claim: "I build web products that do the work for people."
- Voice: first-person, direct, craft-oriented — engineering as a craft, shipping as a habit.
- Existing assets: profile photo (`public/pictures/profile.png`), icon set (`public/icons/`), contact email `mredwan.kemal@gmail.com`, GitHub `Mahred1`, LinkedIn `m-redwan-265b3234a`.

## Evidence on Hand

- Sanity CMS content: `project` and `review` documents (titles, descriptions, categories, stack tags, links, images; review name, position, company, source, description).
- Profile photo, icon SVGs, and a project image placeholder in `public/`.
- Real experience and education entries in `app/page.tsx` (Northwind Labs; ASTU M.Sc. Software Engineering).
- Absent: CV file, certificate data, achievement data, verified aggregate statistics, verified review count/average.

## Product Principles

1. **Proof before pitch.** Projects and reviews carry the argument; the contact action sits one step from every proof point.
2. **Serve both audiences without diluting either.** Hiring managers and freelance clients both find what they need quickly.
3. **Make the full-stack + automation claim concrete.** Every project and review should show web products and automated workflows doing real work.
4. **Never fabricate.** Only confirmed real content ships as fact; placeholders are either filled with real data or removed before launch.

## Accessibility & Inclusion

No specific standard or user need has been established yet (open decision).
