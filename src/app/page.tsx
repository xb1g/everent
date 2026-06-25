import Link from "next/link";
import { ArrowRight, Camera, Search, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mockGearListings } from "@/data/mock-gear";

export default function Home() {
  const featuredGear = mockGearListings.slice(0, 3);

  return (
    <main className="flex-1 pb-20">
      {/* Mobile-first Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 glass">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Camera size={18} />
            </div>
            <span className="text-xl font-bold tracking-tight">Everent</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/search" className="text-sm font-medium text-muted-foreground hover:text-foreground hidden sm:block">
              Browse
            </Link>
            {/* Using Next Link instead of a inside button for valid HTML, but we style it like a button */}
            <Link href="/search" className="h-9 px-3 inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors bg-primary text-primary-foreground hover:bg-primary/90">
              Find Gear
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section - Optimized for Mobile */}
      <section className="relative px-4 pt-16 pb-12 sm:pt-24 sm:pb-16 text-center">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[40vh] bg-primary/10 rounded-full blur-[100px] -z-10 pointer-events-none" />
        
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6">
          Access over <br className="sm:hidden" /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-200 to-zinc-500">ownership.</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-[600px] mx-auto mb-10 leading-relaxed">
          Rent cameras, lenses, and creator gear directly from verified local owners in Bangkok. Shoot your next project for a fraction of the cost.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md mx-auto">
          <Link href="/search" className="w-full sm:w-auto flex h-12 items-center justify-center rounded-xl bg-primary px-8 text-base font-medium text-primary-foreground hover:bg-primary/90 active:scale-[0.98] transition-all">
            <Search className="mr-2 h-5 w-5" />
            Browse Gear
          </Link>
          <Link href="/list-gear" className="w-full sm:w-auto flex h-12 items-center justify-center rounded-xl border border-border bg-transparent px-8 text-base font-medium hover:bg-accent hover:text-accent-foreground active:scale-[0.98] transition-all">
            List Your Gear
          </Link>
        </div>
        
        {/* Trust Indicators */}
        <div className="mt-12 flex items-center justify-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-emerald-500" />
            <span>Verified Owners</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-emerald-500" />
            <span>Secure Deposits</span>
          </div>
        </div>
      </section>

      {/* Featured Gear - Horizontal Scroll on Mobile */}
      <section className="px-4 py-12">
        <div className="flex items-center justify-between mb-8 max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold tracking-tight">Featured Gear</h2>
          <Link href="/search" className="text-sm font-medium text-primary flex items-center hover:underline">
            View all <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
        
        <div className="flex overflow-x-auto pb-8 -mx-4 px-4 sm:mx-auto sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto no-scrollbar snap-x snap-mandatory">
          {featuredGear.map((gear) => (
            <Link key={gear.id} href={`/gear/${gear.id}`} className="min-w-[280px] w-[80vw] sm:w-auto flex-shrink-0 snap-center group">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-muted">
                <img 
                  src={gear.images[0]} 
                  alt={gear.title}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-white border border-white/10">
                  {gear.category}
                </div>
              </div>
              <div className="mt-4 space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-lg line-clamp-1">{gear.title}</h3>
                  <p className="font-medium whitespace-nowrap">
                    ฿{gear.dailyPrice}<span className="text-muted-foreground text-sm font-normal">/d</span>
                  </p>
                </div>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  📍 {gear.locationArea}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      
      {/* Bottom Nav for Mobile - Sticky */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 glass border-t border-border/40 sm:hidden">
        <div className="flex items-center justify-around h-16 px-4">
          <Link href="/" className="flex flex-col items-center justify-center w-full h-full text-primary">
            <Search className="h-5 w-5 mb-1" />
            <span className="text-[10px] font-medium">Explore</span>
          </Link>
          <Link href="/requests" className="flex flex-col items-center justify-center w-full h-full text-muted-foreground">
            <ShieldCheck className="h-5 w-5 mb-1" />
            <span className="text-[10px] font-medium">Rentals</span>
          </Link>
          <Link href="/profile" className="flex flex-col items-center justify-center w-full h-full text-muted-foreground">
            <div className="h-5 w-5 rounded-full bg-muted border border-border mb-1 overflow-hidden">
               <img src="https://i.pravatar.cc/150?u=current_user" alt="Profile" className="w-full h-full object-cover" />
            </div>
            <span className="text-[10px] font-medium">Profile</span>
          </Link>
        </div>
      </nav>
    </main>
  );
}
