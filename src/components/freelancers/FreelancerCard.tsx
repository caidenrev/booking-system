import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Freelancer } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { formatRupiah } from '@/lib/utils';

interface FreelancerCardProps {
  freelancer: Freelancer;
}

export function FreelancerCard({ freelancer }: FreelancerCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="flex-row items-center gap-4">
        <Avatar className="h-16 w-16">
          <AvatarImage src={freelancer.profileImage.imageUrl} alt={freelancer.name} data-ai-hint={freelancer.profileImage.imageHint} />
          <AvatarFallback>{freelancer.name.slice(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div>
          <CardTitle className="font-headline text-xl">{freelancer.name}</CardTitle>
          <p className="text-sm text-muted-foreground">{freelancer.role}</p>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="mb-4 flex flex-wrap gap-2">
          {freelancer.skills.slice(0, 4).map((skill) => (
            <Badge key={skill} variant="secondary">{skill}</Badge>
          ))}
        </div>
        <p className="font-body text-sm text-muted-foreground">
          Keahlian utama meliputi {freelancer.skills.join(', ')}. Siap untuk menangani proyek Anda berikutnya dengan keahlian.
        </p>
      </CardContent>
      <CardFooter className="flex items-center justify-between bg-muted/40 py-4 px-6">
        <div className="text-lg font-bold font-headline">
          {formatRupiah(freelancer.rate)}<span className="text-sm font-normal text-muted-foreground">/jam</span>
        </div>
        <Button asChild className="group bg-primary text-primary-foreground hover:bg-primary/90">
          <Link href={`/booking/${freelancer.id}`}>
            Pesan Sekarang <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
