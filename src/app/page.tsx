import { Header } from '@/components/common/Header';
import { FreelancerCard } from '@/components/freelancers/FreelancerCard';
import { freelancers } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Users, Zap } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-card border-b">
          <div className="container mx-auto px-4 py-20 md:py-32 text-center">
            <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tight mb-4">
              Temukan & Pesan Tenaga Ahli Lepas
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              TalentPool menghubungkan Anda dengan para profesional terverifikasi untuk proyek Anda berikutnya. Cepat, andal, dan efisien.
            </p>
            <Button asChild size="lg" className="group">
              <Link href="#freelancers">
                Mulai
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
               <h2 className="text-3xl md:text-4xl font-bold font-headline">Mengapa Memilih TalentPool?</h2>
               <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Platform kami dirancang untuk membuat perekrutan menjadi mudah.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="p-6 rounded-lg">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary mx-auto mb-4">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold font-headline mb-2">Pemesanan Cepat</h3>
                <p className="text-muted-foreground">Pesan para ahli dalam hitungan menit dengan kalender ketersediaan langsung kami.</p>
              </div>
              <div className="p-6 rounded-lg">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary mx-auto mb-4">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold font-headline mb-2">Bakat Terverifikasi</h3>
                <p className="text-muted-foreground">Setiap freelancer diperiksa untuk kualitas dan keandalan.</p>
              </div>
              <div className="p-6 rounded-lg">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary mx-auto mb-4">
                  <Users className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold font-headline mb-2">Keahlian Beragam</h3>
                <p className="text-muted-foreground">Temukan para ahli di berbagai bidang, mulai dari pengembangan hingga desain.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Freelancers Section */}
        <section id="freelancers" className="py-16 md:py-24 bg-card border-y">
            <div className="container mx-auto p-4 md:p-8">
              <div className="mb-8 text-center md:mb-12">
                <h2 className="text-4xl font-bold tracking-tight font-headline md:text-5xl">Temukan Ahli Anda Berikutnya</h2>
                <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground font-body">
                  Pesan talenta freelance papan atas hanya dengan beberapa klik.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {freelancers.map((freelancer) => (
                  <FreelancerCard key={freelancer.id} freelancer={freelancer} />
                ))}
              </div>
            </div>
        </section>
      </main>
      <footer className="py-8 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} TalentPool. Semua hak dilindungi undang-undang.</p>
      </footer>
    </div>
  );
}
