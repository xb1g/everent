import Link from "next/link";
import { Camera, ClipboardList, ShieldCheck, User } from "lucide-react";
import { mockGearListings } from "@/data/mock-gear";

export default function DashboardPage() {
  const activeRentals = [
    { id: "req-1", gear: mockGearListings[0], status: "Pending Approval", dates: "Jun 25 - Jun 27", type: "renter" },
    { id: "req-2", gear: mockGearListings[3], status: "Active - Return Tomorrow", dates: "Jun 23 - Jun 26", type: "renter" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 glass">
        <div className="container flex h-16 items-center px-4">
          <h1 className="text-xl font-bold tracking-tight">Dashboard</h1>
        </div>
      </header>

      <main className="container max-w-2xl px-4 py-6 space-y-8">
        
        {/* Profile Snippet */}
        <div className="flex items-center gap-4">
          <img src="https://i.pravatar.cc/150?u=current_user" alt="You" className="w-16 h-16 rounded-full border-2 border-border" />
          <div>
            <h2 className="text-lg font-bold">Gunther T.</h2>
            <div className="flex items-center text-sm text-emerald-500 font-medium">
               <ShieldCheck size={14} className="mr-1" /> ID Verified
            </div>
          </div>
        </div>

        {/* Tabs mock */}
        <div className="flex border-b border-border">
          <button className="px-4 py-2 text-sm font-medium border-b-2 border-primary text-foreground">My Rentals</button>
          <button className="px-4 py-2 text-sm font-medium border-b-2 border-transparent text-muted-foreground hover:text-foreground">My Gear (Owner)</button>
        </div>

        {/* Active Rentals List */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Active Rentals</h3>
          {activeRentals.map((req) => (
            <Link key={req.id} href={`/rentals/${req.id}/checklist`} className="block bg-card border border-border rounded-2xl p-4 active:scale-[0.99] transition-transform">
              <div className="flex justify-between items-start mb-3">
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                  req.status.includes('Pending') ? 'bg-amber-500/10 text-amber-500' : 'bg-emerald-500/10 text-emerald-500'
                }`}>
                  {req.status}
                </span>
                <span className="text-xs text-muted-foreground font-medium">{req.dates}</span>
              </div>
              <div className="flex gap-3">
                <img src={req.gear.images[0]} className="w-16 h-16 rounded-lg object-cover bg-muted" alt={req.gear.title} />
                <div>
                  <h4 className="font-semibold text-sm line-clamp-1">{req.gear.title}</h4>
                  <p className="text-muted-foreground text-xs mt-1">Owner: {req.gear.owner.name}</p>
                  
                  {/* Action prompt if active */}
                  {req.status.includes('Active') && (
                    <p className="text-primary text-xs font-medium mt-2 flex items-center gap-1">
                      <ClipboardList size={12} /> Go to Return Checklist →
                    </p>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>

      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 glass border-t border-border/40 sm:hidden">
        <div className="flex items-center justify-around h-16 px-4">
          <Link href="/" className="flex flex-col items-center justify-center w-full h-full text-muted-foreground">
            <Camera className="h-5 w-5 mb-1" />
            <span className="text-[10px] font-medium">Explore</span>
          </Link>
          <Link href="/dashboard" className="flex flex-col items-center justify-center w-full h-full text-primary">
            <ClipboardList className="h-5 w-5 mb-1" />
            <span className="text-[10px] font-medium">Rentals</span>
          </Link>
          <div className="flex flex-col items-center justify-center w-full h-full text-muted-foreground">
            <User className="h-5 w-5 mb-1" />
            <span className="text-[10px] font-medium">Profile</span>
          </div>
        </div>
      </nav>
    </div>
  );
}
