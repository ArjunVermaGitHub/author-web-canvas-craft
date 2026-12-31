import PageLayout from '@/components/PageLayout';
import NameGame from '@/components/IndusNameGame';
import { NAV_PAGES } from '@/config/site';
export default function IndusNameGame() { const page = NAV_PAGES.find(page => page.path === '/indus-name-game'); if (!page) return null; return <PageLayout page={page}><NameGame /></PageLayout>; }
