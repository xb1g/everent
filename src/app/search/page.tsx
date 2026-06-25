import Link from "next/link";
import { ArrowLeft, Filter, Search as SearchIcon } from "lucide-react";
import { mockGearListings, GearCategory } from "@/data/mock-gear";

const categories: ("All" | GearCategory)[] = ["All", "Cameras", "Lenses", "Lighting", "Audio", "Accessories"];

export default function SearchPage() {
  return (
    <div className="flex-1 pb-24 bg-background min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 glass">
        <div className="container flex h-14 items-center gap-3 px-4">
          <Link href="/" className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-accent text-muted-foreground transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search cameras, lenses..." 
              className="w-full h-9 bg-accent/50 border border-border/50 rounded-full pl-9 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground"
            />
          </div>
          <button className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/50 border border-border/50 text-foreground">
            <Filter size={18} />
          </button>
        </div>
        
        {/* Horizontal Category Scroll */}
        <div className="w-full overflow-x-auto no-scrollbar border-t border-border/20">
          <div className="flex px-4 py-3 gap-2">
            {categories.map((cat) => (
              <button 
                key={cat}
                className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  cat === "All" 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-accent/30 text-muted-foreground hover:bg-accent hover:text-foreground border border-border/50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Results Grid */}
      <main className="container px-4 py-6">
        <p className="text-sm text-muted-foreground mb-4 font-medium">{mockGearListings.length} items found in Bangkok</p>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {mockGearListings.map((gear) => (
            <Link key={gear.id} href={`/gear/${gear.id}`} className="group flex flex-col gap-2">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-border bg-muted">
                <img 
                  src={gear.images[0]} 
                  alt={gear.title}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="space-y-0.5">
                <div className="flex items-start justify-between gap-1">
                  <h3 className="font-semibold text-sm line-clamp-1 leading-tight">{gear.title}</h3>
                </div>
                <p className="font-medium text-sm">
                  ฿{gear.dailyPrice}<span className="text-muted-foreground text-xs font-normal">/d</span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
