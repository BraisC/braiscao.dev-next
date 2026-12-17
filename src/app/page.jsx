import Home from '@/components/Home/Home';
import Portfolio from '@/components/Portfolio/Portfolio';
import About from '@/components/About/About';
import Contact from '@/components/Contact/Contact';
import { getAbout, getProjects } from '@/lib/content';

// Only the home page is canonical (not inherited by the 404 page).
export const metadata = {
  alternates: {
    canonical: '/',
  },
};

export default async function IndexPage() {
  const [projects, about] = await Promise.all([getProjects(), getAbout()]);

  return (
    <>
      <Home />
      <Portfolio projects={projects} />
      <About content={about} />
      <Contact />
    </>
  );
}
