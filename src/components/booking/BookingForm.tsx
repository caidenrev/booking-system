"use client";

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { format } from 'date-fns';
import { CalendarIcon, Loader2, Sparkles } from 'lucide-react';

import type { Freelancer } from '@/lib/data';
import { cn, formatRupiah } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { getSuggestedTasks } from '@/app/actions';

const bookingFormSchema = z.object({
  service: z.string({ required_error: 'Silakan pilih layanan.' }),
  date: z.date({ required_error: 'Tanggal diperlukan.' }),
  time: z.string({ required_error: 'Silakan pilih waktu.' }),
  tasks: z.string().min(10, { message: 'Harap jelaskan tugasnya (min. 10 karakter).' }),
});

type BookingFormValues = z.infer<typeof bookingFormSchema>;

interface BookingFormProps {
  freelancer: Freelancer;
}

export function BookingForm({ freelancer }: BookingFormProps) {
  const [isSuggesting, setIsSuggesting] = useState(false);
  const { toast } = useToast();

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
  });

  const selectedDate = form.watch('date');
  const selectedService = form.watch('service');

  const availableTimes = selectedDate
    ? freelancer.availability[format(selectedDate, 'yyyy-MM-dd')] || []
    : [];

  async function handleSuggestTasks() {
    if (!selectedService) {
      toast({
        variant: 'destructive',
        title: 'Tidak Ada Layanan yang Dipilih',
        description: 'Silakan pilih layanan sebelum menyarankan tugas.',
      });
      return;
    }

    setIsSuggesting(true);
    form.setValue('tasks', 'Memikirkan beberapa ide bagus untuk Anda...');
    const result = await getSuggestedTasks({ role: freelancer.role, service: selectedService });
    setIsSuggesting(false);

    if (result.success && result.tasks) {
      const taskList = result.tasks.map(task => `- ${task}`).join('\n');
      form.setValue('tasks', taskList, { shouldValidate: true });
      toast({
        title: 'Tugas Disarankan!',
        description: 'Kami telah mengisi beberapa tugas umum untuk Anda.',
      });
    } else {
      form.setValue('tasks', '');
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error || 'Tidak dapat menyarankan tugas.',
      });
    }
  }

  function onSubmit(data: BookingFormValues) {
    toast({
      title: "Pemesanan Dikonfirmasi!",
      description: `Anda telah memesan ${freelancer.name} untuk ${data.service} pada ${format(data.date, 'PPP')} pukul ${data.time}. Faktur akan dikirim ke email Anda.`,
      duration: 5000,
    });
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="service"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Pilih Layanan</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Layanan apa yang Anda butuhkan?" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {freelancer.services.map((service) => (
                    <SelectItem key={service} value={service}>
                      {service}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Pilih Tanggal</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant={"outline"}
                        className={cn("w-full pl-3 text-left font-normal h-10", !field.value && "text-muted-foreground")}
                      >
                        {field.value ? format(field.value, "PPP") : <span>Pilih tanggal</span>}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={(date) => {
                        field.onChange(date);
                        form.setValue('time', ''); // Reset time when date changes
                      }}
                      disabled={(date) => {
                          const dateString = format(date, 'yyyy-MM-dd');
                          const availableSlots = freelancer.availability[dateString];
                          return date < new Date() || !availableSlots || availableSlots.length === 0;
                      }}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="time"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Waktu Tersedia</FormLabel>
                <FormControl>
                    <div className="grid grid-cols-3 gap-2">
                        {availableTimes.length > 0 ? (
                            availableTimes.map((time) => (
                                <Button
                                key={time}
                                type="button"
                                variant={field.value === time ? 'default' : 'outline'}
                                onClick={() => form.setValue('time', time, { shouldValidate: true })}
                                >
                                {time}
                                </Button>
                            ))
                        ) : (
                            <div className="text-sm text-muted-foreground col-span-3 pt-2">
                                {selectedDate ? 'Tidak ada ketersediaan untuk tanggal ini.' : 'Silakan pilih tanggal terlebih dahulu.'}
                            </div>
                        )}
                    </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="tasks"
          render={({ field }) => (
            <FormItem>
              <div className="flex items-center justify-between">
                <FormLabel>Tugas & Persyaratan</FormLabel>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleSuggestTasks}
                  disabled={isSuggesting || !selectedService}
                  className="text-accent hover:text-accent"
                >
                  {isSuggesting ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="mr-2 h-4 w-4" />
                  )}
                  Sarankan Tugas
                </Button>
              </div>
              <FormControl>
                <Textarea
                  placeholder="cth., - Bangun halaman landas yang responsif&#10;- Integrasikan Stripe untuk pembayaran&#10;- Siapkan otentikasi pengguna"
                  className="min-h-[120px]"
                  {...field}
                />
              </FormControl>
               <FormDescription>
                Jelaskan pekerjaan yang harus dilakukan. Gunakan asisten AI kami untuk menyarankan tugas umum!
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="rounded-lg border bg-muted p-4">
            <h3 className="font-headline font-semibold text-foreground">Informasi Pembayaran</h3>
            <div className="mt-2 space-y-1 text-sm text-muted-foreground">
                <p>Pembayaran sebesar <span className="font-bold text-foreground">{formatRupiah(freelancer.rate)}</span> akan diproses setelah konfirmasi pemesanan.</p>
                <p>Ini adalah placeholder untuk integrasi gateway pembayaran yang aman.</p>
            </div>
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={form.formState.isSubmitting || !form.formState.isValid}>
          {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Konfirmasi & Pesan
        </Button>
      </form>
    </Form>
  );
}
