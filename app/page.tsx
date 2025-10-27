import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Timeline from '@/components/Timeline';
import Certificates from '@/components/Certificates';
import LatestPosts from '@/components/LatestPosts';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6">
      <Header />
      <section id="welcome" className="scroll-mt-20">
        <Hero />
      </section>
      <section id="about" className="mt-16 scroll-mt-20">
        <About />
      </section>
      <section id="cv" className="mt-16 scroll-mt-20">
        <Timeline />
      </section>
      <section id="certificates" className="mt-16 scroll-mt-20">
        <Certificates />
      </section>
      <section id="posts" className="mt-16 scroll-mt-20">
        <LatestPosts />
      </section>
      <section id="contact" className="mt-16 scroll-mt-20">
        <ContactForm />
      </section>
      <Footer />
    </main>
  );
}