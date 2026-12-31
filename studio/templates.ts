import { ProjectsIcon } from '@sanity/icons/Projects'
import type { Template } from 'sanity'

/**
 * Reusable project detail-page template.
 *
 * Creating a project from this template opens the document with every block
 * from the portfolio-project-page skill laid out in order (see the fieldsets
 * on the `project` schema) and one empty item ready to fill in each repeatable
 * block. Nothing is pre-filled with invented content: every field stays empty
 * until you write something true.
 */
export const projectDetailTemplate: Template = {
  id: 'project-detail-page',
  title: 'Project detail page',
  schemaType: 'project',
  icon: ProjectsIcon,
  value: {
    _type: 'project',
    status: 'prototype',
    featured: false,
    // Block 4: 3-5 features, each "[User] can [action], so [benefit]".
    features: [{ _type: 'feature', action: '', benefit: '' }],
    // Block 5: measured number, real feedback, or an honest learning.
    results: [{ _type: 'result', kind: 'learning', statement: '' }],
    // Block 7: 2-4 decisions, each with options, choice, reason, cost.
    decisions: [
      {
        _type: 'keyDecision',
        title: '',
        goal: '',
        optionsConsidered: ['', ''],
        choice: '',
        reason: '',
        cost: '',
      },
    ],
    // Block 10 (past): trade-offs, lessons, things you'd redo.
    whatIdChange: [''],
    // Block 10 (future): planned features, improvements, fixes (live/prototype only).
    nextSteps: [''],
    // Block 10: truthful one-line AI disclosure + optional specific mistake entries.
    aiDisclosure: '',
    aiUsage: [
      {
        _type: 'aiEntry',
        aiSaid: '',
        codeDid: '',
        ifShipped: '',
        fixed: '',
      },
    ],
  },
}

export const projectDetailTemplates: Template[] = [projectDetailTemplate]
