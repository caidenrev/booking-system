import { Header } from '@/components/common/Header';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqItems = [
  {
    question: "Apa itu TalentPool?",
    answer: "TalentPool adalah platform yang menghubungkan klien dengan para profesional lepas yang terampil untuk berbagai layanan digital, mulai dari pengembangan web hingga desain grafis."
  },
  {
    question: "Bagaimana cara memesan freelancer?",
    answer: "Cukup telusuri freelancer kami yang tersedia, pilih yang sesuai dengan kebutuhan Anda, pilih tanggal dan waktu dari ketersediaan mereka, dan isi detail proyek Anda. Sesederhana itu!"
  },
  {
    question: "Apakah para freelancer terverifikasi?",
    answer: "Ya, semua freelancer di platform kami melalui proses pemeriksaan untuk memastikan mereka memenuhi standar kualitas dan profesionalisme kami."
  },
  {
    question: "Bagaimana cara kerja pembayaran?",
    answer: "Pembayaran ditangani dengan aman melalui platform kami. Anda akan ditagih saat memesan, dan dana akan dicairkan kepada freelancer setelah pekerjaan disetujui."
  },
  {
    question: "Bisakah saya membatalkan pemesanan?",
    answer: "Kebijakan pembatalan bervariasi tergantung pada freelancer. Silakan periksa profil mereka untuk detail spesifik tentang kebijakan pembatalan dan penjadwalan ulang."
  },
];

export default function InfoPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto max-w-4xl p-4 md:p-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight">Informasi & FAQ</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Temukan jawaban atas pertanyaan yang sering diajukan.
          </p>
        </div>

        <div className="bg-card border rounded-lg p-6 md:p-8">
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index + 1}`}>
                <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground leading-relaxed">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </main>
      <footer className="py-8 mt-12 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} TalentPool. Semua hak dilindungi undang-undang.</p>
      </footer>
    </div>
  );
}
