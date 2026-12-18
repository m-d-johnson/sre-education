import { useSlideContext } from '@slidev/client'

/**
 * Read a setting from the slide's front matter, or else the deck's headmatter, which includes
 * the theme's defaults (such as `course` and `courseTagline`, set in the theme's package.json).
 */
export function useDeckSetting() {
  const { $frontmatter, $slidev } = useSlideContext()
  const frontmatter = $frontmatter as Record<string, unknown> | undefined
  const configs = $slidev.configs as Record<string, unknown>
  return (key: string): unknown => frontmatter?.[key] ?? configs[key]
}
