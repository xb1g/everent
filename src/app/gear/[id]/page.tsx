import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight, Info, MapPin, ShieldCheck, Star } from "lucide-react";
import { mockGearListings } from "@/data/mock-gear";

export default async function GearDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const gear = mockGearListings.find(g => g.id === resolvedParams.id);
  
  if (!gear) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen bg-background pb-24">
      {/* Mobile Sticky Header */}
      <header className="fixed top-0 z-50 w-full flex items-center justify-between p-4 glass pointer-events-auto">
        <Link href="/search" className="flex h-10 w-10 items-center justify-center rounded-full bg-black/40 backdrop-blur-md text-white border border-white/10">
          <ArrowLeft size={20} />
        </Link>
      </header>

      {/* Image Gallery */}
      <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] bg-muted overflow-hidden">
        <img 
          src={gear.images[0]} 
          alt={gear.title}
          className="object-cover w-full h-full"
        />
        {/* Gradient overlay for header visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent h-24" />
      </div>

      <main className="container max-w-3xl px-4 py-6 flex-1 space-y-8">
        
        {/* Title & Price */}
        <div className="space-y-2">
          <div className="flex justify-between items-start">
            <h1 className="text-2xl font-bold tracking-tight">{gear.title}</h1>
          </div>
          <p className="text-muted-foreground text-sm flex items-center gap-1">
            <MapPin size={14} /> Pickup in {gear.locationArea}
          </p>
        </div>

        {/* Owner Profile Snippet */}
        <div className="flex items-center justify-between py-4 border-y border-border/50">
          <div className="flex items-center gap-3">
            <img src={gear.owner.avatar} alt={gear.owner.name} className="w-12 h-12 rounded-full border border-border" />
            <div>
              <p className="font-semibold">{gear.owner.name}</p>
              <div className="flex items-center text-sm text-muted-foreground gap-1">
                <Star size={14} className="fill-emerald-500 text-emerald-500" />
                <span className="font-medium text-foreground">{gear.owner.rating}</span>
                <span>({gear.owner.reviews} rentals)</span>
              </div>
            </div>
          </div>
          {gear.owner.verified && (
             <div className="flex items-center text-xs text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full font-medium">
               <ShieldCheck size={14} className="mr-1" /> Verified
             </div>
          )}
        </div>

        {/* Description */}
        <div className="space-y-3">
          <h2 className="text-lg font-bold">Description</h2>
          <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-wrap">
            {gear.description}
          </p>
        </div>

        {/* What's Included */}
        <div className="space-y-3 bg-accent/20 p-4 rounded-2xl border border-border/30">
          <h2 className="text-lg font-bold">What's Included</h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {gear.accessoriesIncluded.map((item, idx) => (
              <li key={idx} className="flex items-center gap-2 before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-primary/50">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Rules */}
        <div className="space-y-3">
          <h2 className="text-lg font-bold">Rental Rules</h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {gear.rules.map((rule, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <Info size={16} className="text-muted-foreground mt-0.5 shrink-0" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

      </main>

      {/* Sticky Bottom Bar for Mobile - Booking CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-background border-t border-border/50 p-4 sm:p-6 pb-safe">
        <div className="container max-w-3xl mx-auto flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <p className="font-bold text-xl leading-none">฿{gear.dailyPrice}<span className="text-sm font-normal text-muted-foreground">/day</span></p>
            <p className="text-xs text-muted-foreground mt-1 underline decoration-dotted underline-offset-2">฿{gear.deposit} deposit req.</p>
          </div>
          <Link href={`/gear/${gear.id}/request`} className="flex h-12 flex-1 max-w-[200px] items-center justify-center rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 active:scale-[0.98] transition-transform">
            Request to Book
          </Link>
        </div>
      </div>
    </div>
  );
}
