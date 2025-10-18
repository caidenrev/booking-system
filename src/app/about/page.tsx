import { Header } from '@/components/common/Header';
import { Users, Target, Eye } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto max-w-4xl p-4 md:p-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight">Tentang TalentPool</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Misi kami adalah merevolusi cara bisnis terhubung dengan para profesional lepas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-6 border rounded-lg bg-card">
            <Users className="h-10 w-10 mx-auto text-primary mb-4" />
            <h2 className="text-xl font-bold font-headline mb-2">Siapa Kami</h2>
            <p className="text-muted-foreground">Kami adalah tim yang bersemangat yang berdedikasi untuk menciptakan platform yang mulus dan efisien bagi para freelancer dan klien untuk berkolaborasi.</p>
          </div>
          <div className="text-center p-6 border rounded-lg bg-card">
            <Target className="h-10 w-10 mx-auto text-primary mb-4" />
            <h2 className="text-xl font-bold font-headline mb-2">Misi Kami</h2>
            <p className="text-muted-foreground">Untuk memberdayakan bisnis dengan menyediakan akses mudah ke talenta papan atas, dan untuk menawarkan kesempatan kepada para freelancer untuk bekerja pada proyek-proyek yang menarik.</p>
          </div>
          <div className="text-center p-6 border rounded-lg bg-card">
            <Eye className="h-10 w-10 mx-auto text-primary mb-4" />
            <h2 className="text-xl font-bold font-headline mb-2">Visi Kami</h2>
            <p className="text-muted-foreground">Menjadi platform pilihan untuk pekerjaan lepas, yang dikenal karena keandalan, kualitas, dan komunitas kami yang dinamis.</p>
          </div>
        </div>

        <div className="bg-card border rounded-lg p-8">
          <h2 className="text-3xl font-bold font-headline text-center mb-6">Perjalanan Kami</h2>
          <p className="text-muted-foreground text-lg leading-relaxed text-center max-w-2xl mx-auto">
            Didirikan pada tahun 2024, TalentPool lahir dari kebutuhan akan cara yang lebih baik untuk merekrut freelancer. Kami frustrasi dengan platform yang ada yang kikuk dan tidak dapat diandalkan. Kami berangkat untuk membangun sesuatu yang lebih baik: platform yang berfokus pada kualitas, kemudahan penggunaan, dan membangun hubungan yang kuat antara klien dan freelancer. Kami terus berinovasi dan meningkatkan untuk melayani komunitas kami dengan lebih baik.
          </p>
        </div>
      </main>
       <footer className="py-8 mt-12 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} TalentPool. Semua hak dilindungi undang-undang.</p>
      </footer>
    </div>
  );
}
