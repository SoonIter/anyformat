import './index.css'
import { Layout as OriginalLayout } from '@rspress/core/theme-original'
import { HomePreview } from './HomePreview'

export * from '@rspress/core/theme-original'

export function Layout() {
  return <OriginalLayout afterHero={<HomePreview />} />
}
