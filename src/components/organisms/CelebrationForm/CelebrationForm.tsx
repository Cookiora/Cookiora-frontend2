"use client";

import { useState, useTransition, type FormEvent } from "react";
import { toast } from "sonner";

import { Bow } from "@/components/atoms";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { submitInquiry } from "@/lib/actions/orders";

const OCCASIONS = ["Wedding", "Engagement", "Birthday", "Party", "Office treats", "Something else"];

const EMPTY = {
  name: "",
  phone: "",
  email: "",
  occasion: "Birthday",
  eventDate: "",
  guests: "",
  message: "",
  trap: "",
};

type FormState = typeof EMPTY;

export function CelebrationForm() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [sent, setSent] = useState(false);
  const [pending, startTransition] = useTransition();
  const set = (key: keyof FormState) => (value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (pending) return;
    const guests = Number.parseInt(form.guests, 10);
    startTransition(async () => {
      const result = await submitInquiry({
        name: form.name,
        phone: form.phone,
        email: form.email.trim(),
        occasion: form.occasion,
        eventDate: form.eventDate,
        guests: Number.isFinite(guests) && guests > 0 ? guests : null,
        message: form.message,
        trap: form.trap,
      });
      if (!result.ok) {
        toast.error(`We couldn't send your enquiry: ${result.error}. Please check the form.`);
        return;
      }
      setSent(true);
      setForm(EMPTY);
    });
  }

  return (
    <section className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
      {sent ? (
        <div
          role="status"
          className="flex flex-col items-center gap-4 rounded-3xl border border-border bg-card p-10 text-center"
        >
          <Bow className="w-20 text-primary" />
          <h2 className="font-display text-4xl text-primary">Enquiry sent!</h2>
          <p className="text-foreground/80">Thank you. We have your details and will be in touch.</p>
          <Button variant="soft" onClick={() => setSent(false)}>
            Send another enquiry
          </Button>
        </div>
      ) : (
        <form
          onSubmit={onSubmit}
          className="space-y-5 rounded-3xl border border-border bg-card p-6 sm:p-8"
        >
          <h2 className="font-poster text-3xl uppercase tracking-wide">Celebration enquiry</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="c-name">Name</Label>
              <Input
                id="c-name"
                required
                minLength={2}
                maxLength={80}
                autoComplete="name"
                value={form.name}
                onChange={(e) => set("name")(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="c-phone">Phone number</Label>
              <Input
                id="c-phone"
                type="tel"
                required
                minLength={7}
                maxLength={20}
                autoComplete="tel"
                value={form.phone}
                onChange={(e) => set("phone")(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="c-email">Email (optional)</Label>
              <Input
                id="c-email"
                type="email"
                maxLength={160}
                autoComplete="email"
                value={form.email}
                onChange={(e) => set("email")(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="c-occasion">Occasion</Label>
              <Select value={form.occasion} onValueChange={set("occasion")}>
                <SelectTrigger id="c-occasion" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {OCCASIONS.map((occasion) => (
                    <SelectItem key={occasion} value={occasion}>
                      {occasion}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="c-date">Event date (optional)</Label>
              <Input
                id="c-date"
                type="date"
                value={form.eventDate}
                onChange={(e) => set("eventDate")(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="c-guests">Number of guests (optional)</Label>
              <Input
                id="c-guests"
                type="number"
                min={1}
                max={5000}
                value={form.guests}
                onChange={(e) => set("guests")(e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="c-message">What would you like?</Label>
            <Textarea
              id="c-message"
              required
              minLength={5}
              maxLength={1500}
              rows={5}
              placeholder="For example: 60 mini cookies and 40 brownies for an engagement"
              value={form.message}
              onChange={(e) => set("message")(e.target.value)}
            />
          </div>
          {/* Honeypot: hidden from people, bots tend to fill it in. */}
          <div className="hidden" aria-hidden="true">
            <label>
              Leave this empty
              <input
                tabIndex={-1}
                autoComplete="off"
                value={form.trap}
                onChange={(e) => set("trap")(e.target.value)}
              />
            </label>
          </div>
          <Button type="submit" variant="candy" size="xl" disabled={pending}>
            {pending ? "Sending…" : "Send enquiry"}
          </Button>
        </form>
      )}
    </section>
  );
}
