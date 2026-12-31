import { ProjectsIcon } from '@sanity/icons/Projects'
import { defineArrayMember, defineField, defineType } from 'sanity'

/**
 * A project detail page, structured block-for-block after the
 * portfolio-project-page skill.
 *
 * Blocks 1-5 are the fast read (30 seconds to 3 minutes). Blocks 6-10 are the
 * engineering depth for developers and tech leads. Any block left empty is
 * simply not rendered on the page.
 *
 * Honesty rules live in field descriptions and validation: never invent
 * features, metrics, users, testimonials, decisions or bugs. If a block has
 * nothing real in it, leave it empty rather than filling it with filler.
 */
export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  icon: ProjectsIcon,
  fieldsets: [
    {
      name: 'headerSection',
      title: '1. Header',
      description:
        'Name, one-line summary, role, team size, dates, status, demo and code links. A stranger should know what the project does after reading only this block.',
      options: { collapsible: true, collapsed: false },
    },
    {
      name: 'heroDemoSection',
      title: '2. Hero demo',
      description:
        'A 30-90 second screen recording or one strong screenshot, plus a "Try it" link with a demo login. Leave empty to hide this block.',
      options: { collapsible: true, collapsed: false },
    },
    {
      name: 'problemSection',
      title: '3. The problem',
      description:
        'Who had the problem, what they did before, why it hurt, and the constraints you worked under. Leave empty to hide this block.',
      options: { collapsible: true, collapsed: false },
    },
    {
      name: 'whatIBuiltSection',
      title: '4. What I built',
      description:
        '3-5 features, each written as what the user can now do: "[User] can [action], so [benefit]". Leave empty to hide this block.',
      options: { collapsible: true, collapsed: false },
    },
    {
      name: 'resultsSection',
      title: '5. Results',
      description:
        '2-4 results: measured numbers, real user feedback, or an honest "built to learn X; no real users yet". Leave empty to hide this block.',
      options: { collapsible: true, collapsed: false },
    },
    {
      name: 'architectureSection',
      title: '6. Architecture',
      description:
        'One diagram of the parts and how data moves, then a paragraph on why it is shaped that way. Leave empty to hide this block.',
      options: { collapsible: true, collapsed: false },
    },
    {
      name: 'keyDecisionsSection',
      title: '7. Key decisions',
      description:
        '2-4 decisions, each with the options you considered, what you chose, why, and what it cost. Leave empty to hide this block.',
      options: { collapsible: true, collapsed: false },
    },
    {
      name: 'hardestProblemSection',
      title: '8. Hardest problem',
      description:
        'Symptom, what you tried, the cause, the fix, and how you confirmed it worked. Leave empty to hide this block.',
      options: { collapsible: true, collapsed: false },
    },
    {
      name: 'qualityAndCodeSection',
      title: '9. Quality and code',
      description:
        'Tests, error handling, security, performance, a short folder tour, and 2-3 files worth reading. Leave empty to hide this block.',
      options: { collapsible: true, collapsed: false },
    },
    {
      name: 'whatIdChangeSection',
      title: "10. What I'd change & what's next",
      description:
        "Past: limits, lessons. Future: planned features, improvements, fixes (live/prototype only). Plus the truthful AI disclosure and up to 2 specific AI-mistake entries. Leave empty to hide.",
      options: { collapsible: true, collapsed: false },
    },
  ],
  fields: [
    // ------------------------------------------------------------------
    // 1. Header — name, one-line summary, role, team, dates, status, links
    // ------------------------------------------------------------------
    defineField({
      name: 'title',
      title: 'Project name',
      type: 'string',
      fieldset: 'headerSection',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      fieldset: 'headerSection',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'One-line summary',
      type: 'text',
      rows: 2,
      fieldset: 'headerSection',
      description:
        'Formula: [Product] that helps [who] do [what] without [old pain]. Avoid: passionate, cutting-edge, seamless, robust, leveraged, revolutionary.',
      validation: (rule) => rule.required().max(240),
    }),
    defineField({
      name: 'image',
      title: 'Screenshot',
      type: 'image',
      fieldset: 'headerSection',
      options: { hotspot: true },
      description:
        'One strong screenshot. Used on project cards and as the hero visual.',
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative text',
          type: 'string',
          description: 'Describe the screenshot for screen readers.',
          validation: (rule) =>
            rule.required().warning('Alt text helps screen readers.'),
        }),
      ],
    }),
    defineField({
      name: 'role',
      title: 'Role',
      type: 'string',
      fieldset: 'headerSection',
      description: 'What you did on the project, e.g. "Backend + database".',
    }),
    defineField({
      name: 'teamSize',
      title: 'Team size',
      type: 'string',
      fieldset: 'headerSection',
      description: 'e.g. "Solo" or "3 people".',
    }),
    defineField({
      name: 'dates',
      title: 'Dates',
      type: 'string',
      fieldset: 'headerSection',
      description: 'When you worked on it, e.g. "Mar - Jun 2026".',
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      fieldset: 'headerSection',
      options: {
        list: [
          { title: 'Live', value: 'live' },
          { title: 'Prototype', value: 'prototype' },
          { title: 'Archived', value: 'archived' },
        ],
        layout: 'radio',
      },
      description: 'Live, prototype, or archived.',
    }),
    defineField({
      name: 'nextUp',
      title: 'Next up (header one-liner)',
      type: 'string',
      fieldset: 'headerSection',
      description:
        'Ongoing projects only: one line the 30-second reader sees next to the status, e.g. "next: billing, team accounts". The full list lives in block 10. Hidden for archived projects.',
      hidden: ({ parent }) => parent?.status === 'archived',
    }),
    defineField({
      name: 'liveLink',
      title: 'Live demo URL',
      type: 'url',
      fieldset: 'headerSection',
    }),
    defineField({
      name: 'repoLink',
      title: 'Code URL',
      type: 'url',
      fieldset: 'headerSection',
    }),
    defineField({
      name: 'videoLink',
      title: 'Video URL',
      type: 'url',
      fieldset: 'headerSection',
      description: 'Optional walkthrough or demo video.',
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      fieldset: 'headerSection',
      options: {
        list: [
          { title: 'Frontend', value: 'frontend' },
          { title: 'Backend', value: 'backend' },
          { title: 'Full-stack', value: 'full-stack' },
          { title: 'Workflows', value: 'workflows' },
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'stack',
      title: 'Stack',
      type: 'array',
      fieldset: 'headerSection',
      of: [defineArrayMember({ type: 'string' })],
      description: 'Main technologies used on this project.',
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
      fieldset: 'headerSection',
    }),
    defineField({
      name: 'featured',
      title: 'Featured on home page',
      type: 'boolean',
      fieldset: 'headerSection',
      initialValue: false,
    }),

    // ------------------------------------------------------------------
    // 2. Hero demo — recording or screenshot, try-it link, demo login
    // ------------------------------------------------------------------
    defineField({
      name: 'heroDemo',
      title: 'Hero demo',
      type: 'heroDemo',
      fieldset: 'heroDemoSection',
      description:
        'Block 2: 30-90 second recording or one strong screenshot, plus a "Try it" link and demo login. Leave empty to hide.',
    }),

    // ------------------------------------------------------------------
    // 3. The problem — who, what they did before, why it hurt, constraints
    // ------------------------------------------------------------------
    defineField({
      name: 'problem',
      title: 'The problem',
      type: 'problem',
      fieldset: 'problemSection',
      description:
        'Block 3: who had it, what they did before, why it hurt, your constraints. Leave empty to hide.',
    }),

    // ------------------------------------------------------------------
    // 4. What I built — 3-5 features, each as what the user can now do
    // ------------------------------------------------------------------
    defineField({
      name: 'features',
      title: 'What I built',
      type: 'array',
      fieldset: 'whatIBuiltSection',
      of: [defineArrayMember({ type: 'feature' })],
      description:
        'Block 4: 3-5 features, each as "[User] can [action], so [benefit]". Leave empty to hide.',
      validation: (rule) =>
        rule.max(5).warning('Aim for 3-5 features; fewer is easier to read.'),
    }),

    // ------------------------------------------------------------------
    // 5. Results — measured numbers, feedback, or an honest learning
    // ------------------------------------------------------------------
    defineField({
      name: 'results',
      title: 'Results',
      type: 'array',
      fieldset: 'resultsSection',
      of: [defineArrayMember({ type: 'result' })],
      description:
        'Block 5: measured numbers, real user feedback, or an honest "built to learn X; no real users yet". Leave empty to hide.',
      validation: (rule) =>
        rule.max(4).warning('Aim for 2-4 results.'),
    }),

    // ------------------------------------------------------------------
    // 6. Architecture — one diagram, then why it is shaped that way
    // ------------------------------------------------------------------
    defineField({
      name: 'architecture',
      title: 'Architecture',
      type: 'architecture',
      fieldset: 'architectureSection',
      description:
        'Block 6: one diagram of the parts and how data moves, then a paragraph on why it is shaped that way. Leave empty to hide.',
    }),

    // ------------------------------------------------------------------
    // 7. Key decisions — options, choice, reason, cost
    // ------------------------------------------------------------------
    defineField({
      name: 'decisions',
      title: 'Key decisions',
      type: 'array',
      fieldset: 'keyDecisionsSection',
      of: [defineArrayMember({ type: 'keyDecision' })],
      description:
        'Block 7: 2-4 decisions, each with options considered, choice, reason, and cost. Leave empty to hide.',
      validation: (rule) =>
        rule.max(4).warning('Aim for 2-4 decisions.'),
    }),

    // ------------------------------------------------------------------
    // 8. Hardest problem — symptom, wrong guesses, cause, fix, confirmation
    // ------------------------------------------------------------------
    defineField({
      name: 'hardestProblem',
      title: 'Hardest problem',
      type: 'hardestProblem',
      fieldset: 'hardestProblemSection',
      description:
        'Block 8: symptom, what you tried, cause, fix and how it was confirmed. Leave empty to hide.',
    }),

    // ------------------------------------------------------------------
    // 9. Quality and code — tests, errors, security, performance, tour
    // ------------------------------------------------------------------
    defineField({
      name: 'qualityAndCode',
      title: 'Quality and code',
      type: 'qualityAndCode',
      fieldset: 'qualityAndCodeSection',
      description:
        'Block 9: tests, error handling, security, performance, folder tour, files worth reading. Leave empty to hide.',
    }),

    // ------------------------------------------------------------------
    // 10. What I'd change — limits, next steps, lessons, AI/others credit
    // ------------------------------------------------------------------
    defineField({
      name: 'whatIdChange',
      title: "What I'd change",
      type: 'array',
      fieldset: 'whatIdChangeSection',
      of: [defineArrayMember({ type: 'string' })],
      description:
        'Block 10 (past): trade-offs you would revisit, decisions you would redo, lessons. 3 bullets is the target. Leave empty to hide.',
      validation: (rule) =>
        rule.max(5).warning('Aim for 3 bullets.'),
    }),
    defineField({
      name: 'nextSteps',
      title: "What's next",
      type: 'array',
      fieldset: 'whatIdChangeSection',
      of: [defineArrayMember({ type: 'string' })],
      description:
        'Block 10 (future): planned features, improvements, and fixes. Label them as plans ("planned", "in progress", "not shipped yet") and never write them as if they already work. Only live or prototype projects. 2-4 items. Leave empty to hide.',
      hidden: ({ document }) => document?.status === 'archived',
      validation: (rule) =>
        rule.max(4).warning('Aim for 2-4 planned items.'),
    }),
    defineField({
      name: 'aiDisclosure',
      title: 'How I used AI (one-line disclosure)',
      type: 'text',
      rows: 2,
      fieldset: 'whatIdChangeSection',
      description:
        'Block 10: state it truthfully, in one or two sentences, e.g. "I used an AI assistant for boilerplate and test drafts. I designed the data model, reviewed every change, and fixed the double-booking bug myself." Leave empty to hide.',
    }),
    defineField({
      name: 'aiUsage',
      title: 'How I used AI (specific mistakes caught)',
      type: 'array',
      fieldset: 'whatIdChangeSection',
      of: [defineArrayMember({ type: 'aiEntry' })],
      description:
        'Optional. One entry per time the AI got something wrong: what it said it did, what the code really did, what would have happened if it had shipped, and what you changed plus the test that proves it is fixed. Only real incidents; 1-2 entries, strongest first. Leave empty to hide.',
      validation: (rule) =>
        rule.max(2).warning('Aim for 1-2 entries; the strongest one first.'),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'category',
      media: 'image',
    },
  },
})
