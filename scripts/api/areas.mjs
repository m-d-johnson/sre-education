// The API's areas, in the order the documentation lists them. Add a new area here.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { readSreAssignments, ROOT, sreAssignmentsFile } from '../lib.mjs'
import { curriculumArea } from './curriculum.mjs'
import { orgArea } from './org.mjs'

/** Every area, built from the repository's data. SRE_ASSIGNMENTS_FILE swaps the org data. */
export function apiAreas({ assignmentsFile = sreAssignmentsFile(), modules } = {}) {
  const assignments = readSreAssignments(assignmentsFile)
  return {
    assignments,
    areas: [
      orgArea(assignments),
      curriculumArea({
        skillsIndex: readFileSync(join(ROOT, 'skills', 'README.md'), 'utf8'),
        modules,
      }),
    ],
  }
}
