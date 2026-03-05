import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Treatments from '@/components/Treatments';
import DoctorProfile from '@/components/DoctorProfile';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow">
        <Hero />
        <Treatments />
        <DoctorProfile />
      </main>

      <Footer />
    </div>
  );
}
