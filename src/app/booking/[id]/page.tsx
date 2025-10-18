import { freelancers } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { BookingForm } from '@/components/booking/BookingForm';
import { Header } from '@/components/common/Header';
import { formatRupiah } from '@/lib/utils';

export default function BookingPage({ params }: { params: { id: string } }) {
  const freelancer = freelancers.find((f) => f.id === params.id);

  if (!freelancer) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto max-w-6xl p-4 md:p-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
          <aside className="md:col-span-1">
            <div className="rounded-xl border bg-card p-6 shadow-sm sticky top-24">
              <div className="flex flex-col items-center text-center">
                <Image
                  src={freelancer.profileImage.imageUrl}
                  alt={freelancer.name}
                  width={128}
                  height={128}
                  className="mb-4 rounded-full border-4 border-primary/20"
                  data-ai-hint={freelancer.profileImage.imageHint}
                />
                <h2 className="text-2xl font-bold font-headline">{freelancer.name}</h2>
                <p className="text-muted-foreground">{freelancer.role}</p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {freelancer.skills.map((skill) => (
                    <Badge key={skill} variant="secondary">{skill}</Badge>
                  ))}
                </div>
                 <p className="mt-4 text-3xl font-bold font-headline">
                    {formatRupiah(freelancer.rate)}<span className="text-base font-normal text-muted-foreground">/jam</span>
                </p>
              </div>
            </div>
          </aside>
          <div className="md:col-span-2">
            <div className="rounded-xl border bg-card p-6 md:p-8 shadow-sm">
                <h1 className="text-3xl font-bold font-headline mb-6">Pesan Jadwal Temu</h1>
                <BookingForm freelancer={freelancer} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
