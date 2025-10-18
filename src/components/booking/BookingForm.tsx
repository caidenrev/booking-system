"use client";

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { format } from 'date-fns';
import { CalendarIcon, Loader2, Sparkles } from 'lucide-react';

import type { Freelancer } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { getSuggestedTasks } from '@/app/actions';

const bookingFormSchema = z.object({
  service: z.string({ required_error: 'Please select a service.' }),
  date: z.date({ required_error: 'A date is required.' }),
  time: z.string({ required_error: 'Please select a time.' }),
  tasks: z.string().min(10, { message: 'Please describe the tasks (min. 10 characters).' }),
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
        title: 'No Service Selected',
        description: 'Please select a service before suggesting tasks.',
      });
      return;
    }

    setIsSuggesting(true);
    form.setValue('tasks', 'Thinking of some great ideas for you...');
    const result = await getSuggestedTasks({ role: freelancer.role, service: selectedService });
    setIsSuggesting(false);

    if (result.success && result.tasks) {
      const taskList = result.tasks.map(task => `- ${task}`).join('\n');
      form.setValue('tasks', taskList, { shouldValidate: true });
      toast({
        title: 'Tasks Suggested!',
        description: 'We\'ve filled in some common tasks for you.',
      });
    } else {
      form.setValue('tasks', '');
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error || 'Could not suggest tasks.',
      });
    }
  }

  function onSubmit(data: BookingFormValues) {
    toast({
      title: "Booking Confirmed!",
      description: `You've booked ${freelancer.name} for ${data.service} on ${format(data.date, 'PPP')} at ${data.time}. An invoice will be sent to your email.`,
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
              <FormLabel>Select a Service</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="What service do you need?" />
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
                <FormLabel>Pick a Date</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant={"outline"}
                        className={cn("w-full pl-3 text-left font-normal h-10", !field.value && "text-muted-foreground")}
                      >
                        {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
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
                <FormLabel>Available Times</FormLabel>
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
                                {selectedDate ? 'No availability for this date.' : 'Please select a date first.'}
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
                <FormLabel>Tasks & Requirements</FormLabel>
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
                  Suggest Tasks
                </Button>
              </div>
              <FormControl>
                <Textarea
                  placeholder="e.g., - Build a responsive landing page&#10;- Integrate Stripe for payments&#10;- Set up user authentication"
                  className="min-h-[120px]"
                  {...field}
                />
              </FormControl>
               <FormDescription>
                Describe the work to be done. Use our AI assistant to suggest common tasks!
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="rounded-lg border bg-muted p-4">
            <h3 className="font-headline font-semibold text-foreground">Payment Information</h3>
            <div className="mt-2 space-y-1 text-sm text-muted-foreground">
                <p>Payment of <span className="font-bold text-foreground">${freelancer.rate}</span> will be processed upon booking confirmation.</p>
                <p>This is a placeholder for the secure payment gateway integration.</p>
            </div>
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={form.formState.isSubmitting || !form.formState.isValid}>
          {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Confirm & Book
        </Button>
      </form>
    </Form>
  );
}
