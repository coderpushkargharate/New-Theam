import Navbar from '@/components/landing/Navbar';
import Hero from '@/components/landing/Hero';
import BookSession from '@/components/landing/BookSession';
import DoctorsSection from '@/components/landing/DoctorsSection';
import AIPainSection from '@/components/landing/AIPainSection';
import HowItWorks from '@/components/landing/HowItWorks';
import Testimonials from '@/components/landing/Testimonials';
import Footer from '@/components/landing/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <BookSession />
      <DoctorsSection />
      <AIPainSection />
      <HowItWorks />
      <Testimonials />
      <Footer />
    </main>
  );
}
