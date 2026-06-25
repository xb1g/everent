import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Camera, CheckCircle2, Info } from "lucide-react";
import { mockGearListings } from "@/data/mock-gear";

export default async function RequestBookingPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const gear = mockGearListings.find(g => g.id === resolvedParams.id);
  
  if (!gear) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full flex items-center p-4 glass">
        <Link href={`/gear/${gear.id}`} className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-accent text-muted-foreground transition-colors mr-3">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-lg font-semibold">Request to Book</h1>
      </header>

      <main className="container max-w-xl px-4 py-6 flex-1 space-y-8">
        
        {/* Gear Summary */}
        <div className="flex gap-4 p-4 rounded-2xl bg-card border border-border">
          <img src={gear.images[0]} alt={gear.title} className="w-20 h-20 rounded-xl object-cover bg-muted" />
          <div className="flex flex-col justify-center">
            <h2 className="font-semibold text-sm line-clamp-1">{gear.title}</h2>
            <p className="text-muted-foreground text-xs">{gear.owner.name}</p>
            <p className="font-medium text-sm mt-1">฿{gear.dailyPrice}/day</p>
          </div>
        </div>

        {/* Dates */}
        <div className="space-y-3">
          <h3 className="text-base font-semibold">Select Dates</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5 p-3 rounded-xl border border-border bg-accent/20">
              <label className="text-xs text-muted-foreground font-medium flex items-center gap-1.5">
                <Calendar size={14} /> Pickup Date
              </label>
              <input type="date" className="bg-transparent text-sm focus:outline-none" defaultValue="2026-06-25" />
            </div>
            <div className="flex flex-col gap-1.5 p-3 rounded-xl border border-border bg-accent/20">
              <label className="text-xs text-muted-foreground font-medium flex items-center gap-1.5">
                <Calendar size={14} /> Return Date
              </label>
              <input type="date" className="bg-transparent text-sm focus:outline-none" defaultValue="2026-06-27" />
            </div>
          </div>
          <p className="text-xs text-muted-foreground">Rental period: 3 days</p>
        </div>

        {/* Purpose */}
        <div className="space-y-3">
          <h3 className="text-base font-semibold">Rental Purpose</h3>
          <textarea 
            placeholder="Tell the owner what you'll be shooting (e.g. 'Short film project at Chula', 'Weekend event in Ari')"
            className="w-full h-24 p-3 text-sm rounded-xl border border-border bg-accent/20 focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/60 resize-none"
          />
        </div>

        {/* Payment Summary */}
        <div className="space-y-3 p-5 rounded-2xl border border-border bg-accent/10">
          <h3 className="text-base font-semibold border-b border-border/50 pb-3 mb-3">Payment Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>฿{gear.dailyPrice} x 3 days</span>
              <span>฿{gear.dailyPrice * 3}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Platform fee (15%)</span>
              <span>฿{Math.round(gear.dailyPrice * 3 * 0.15)}</span>
            </div>
            <div className="flex justify-between font-medium pt-2 border-t border-border/50">
              <span>Rental Total</span>
              <span>฿{(gear.dailyPrice * 3) + Math.round(gear.dailyPrice * 3 * 0.15)}</span>
            </div>
            <div className="flex justify-between text-emerald-500 font-medium pt-2">
              <span className="flex items-center gap-1"><Info size={14} /> Refundable Deposit</span>
              <span>฿{gear.deposit}</span>
            </div>
          </div>
        </div>

        <div className="bg-emerald-500/10 text-emerald-500 text-sm p-3 rounded-xl flex gap-2 items-start">
           <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
           <p>You won't be charged until the owner approves your request. The deposit is fully refunded after the item is returned safely.</p>
        </div>

      </main>

      {/* Sticky Bottom Bar */}
      <div className="sticky bottom-0 left-0 right-0 z-40 bg-background border-t border-border/50 p-4 sm:p-6 pb-safe">
        <div className="container max-w-xl mx-auto">
          <Link href={`/dashboard`} className="flex w-full h-12 items-center justify-center rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 active:scale-[0.98] transition-transform">
            Submit Request
          </Link>
        </div>
      </div>
    </div>
  );
}
