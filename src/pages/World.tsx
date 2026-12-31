import PageLayout from '@/components/PageLayout';
import { NAV_PAGES } from '@/config/site';
import ScriptBand from '@/components/ScriptBand';
import BookButton from '@/components/BookButton';
import IndusQuiz from '@/components/IndusQuiz';
import NewsSection from '@/components/NewsSection';
import VideoSection from '@/components/VideoSection';
export default function World() { const page = NAV_PAGES.find(page => page.path === '/world'); if (!page) return null; return <PageLayout page={page}><ScriptBand /><section className="band-section"><div className="site-container"><h2 className="band-heading">See your name in Indus signs</h2><p className="text-lg mb-6">Type your name and turn it into a secret code made of real Indus Valley signs. It’s only a game: nobody has deciphered the script.</p><BookButton href="/indus-name-game">Play the name game</BookButton></div></section><IndusQuiz /><NewsSection /><VideoSection /></PageLayout>; }
