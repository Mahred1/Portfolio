import { aiEntry } from './objects/aiEntry'
import { architecture } from './objects/architecture'
import { feature } from './objects/feature'
import { hardestProblem } from './objects/hardestProblem'
import { heroDemo } from './objects/heroDemo'
import { keyDecision } from './objects/keyDecision'
import { problem } from './objects/problem'
import { qualityAndCode } from './objects/qualityAndCode'
import { result } from './objects/result'
import { project } from './documents/project'
import { review } from './documents/review'

export const schemaTypes = [
  // Documents
  project,
  review,

  // Project detail-page blocks
  heroDemo,
  problem,
  feature,
  result,
  architecture,
  keyDecision,
  hardestProblem,
  qualityAndCode,
  aiEntry,
]
