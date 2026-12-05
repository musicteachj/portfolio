import { expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import IntroHero from '../../app/components/IntroHero.vue'
import ContactSection from '../../app/components/ContactSection.vue'
import { site } from '../../app/data/site'

const social: string[] = [site.githubUrl, site.linkedinUrl]

for (const [name, component] of [['IntroHero', IntroHero], ['ContactSection', ContactSection]] as const) {
  it(`${name}: GitHub and LinkedIn open in a new tab and say so to screen readers`, async () => {
    const w = await mountSuspended(component)
    for (const url of social) {
      const a = w.find(`a[href="${url}"]`)
      expect(a.exists()).toBe(true)
      expect(a.attributes('target')).toBe('_blank')
      expect(a.attributes('rel')).toBe('noopener noreferrer')
      expect(a.find('.sr-only').text()).toBe('(opens in a new tab)')
    }
    // Email and the résumé keep the same tab.
    const others = w.findAll('a').filter((a) => !social.includes(a.attributes('href') ?? ''))
    expect(others.length).toBeGreaterThan(0)
    for (const a of others) expect(a.attributes('target')).toBeUndefined()
  })
}
