import { Header } from '@/components/common/Header';
import { FreelancerCard } from '@/components/freelancers/FreelancerCard';
import { freelancers } from '@/lib/data';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="mb-8 text-center md:mb-12">
          <h2 className="text-4xl font-bold tracking-tight font-headline md:text-5xl">Find Your Next Expert</h2>
          <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground font-body">
            Book top-tier freelance talent in just a few clicks.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {freelancers.map((freelancer) => (
            <FreelancerCard key={freelancer.id} freelancer={freelancer} />
          ))}
        </div>
      </main>
      <footer className="py-8 mt-12 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} TalentPool. All rights reserved.</p>
      </footer>
    </div>
  );
}
