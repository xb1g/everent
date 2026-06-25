import Link from "next/link";
import { ArrowLeft, Camera as CameraIcon, CheckCircle2, AlertTriangle } from "lucide-react";
import { mockGearListings } from "@/data/mock-gear";

export default function ChecklistPage() {
  const gear = mockGearListings[3]; // Aputure Light

  return (
    <div className="flex flex-col min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-50 w-full flex items-center p-4 glass">
        <Link href="/dashboard" className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-accent text-muted-foreground transition-colors mr-3">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-lg font-semibold leading-tight">Return Checklist</h1>
          <p className="text-xs text-muted-foreground">Rental: {gear.title}</p>
        </div>
      </header>

      <main className="container max-w-xl px-4 py-6 flex-1 space-y-8">
        
        {/* Progress Alert */}
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 flex gap-3">
          <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={20} />
          <div>
            <h3 className="text-amber-600 font-semibold text-sm">Return verification required</h3>
            <p className="text-amber-600/80 text-xs mt-1">Please confirm the item is returned in the same condition to release the ฿{gear.deposit} deposit.</p>
          </div>
        </div>

        {/* Form sections */}
        <div className="space-y-6">
          <section className="space-y-4">
            <h2 className="text-base font-bold">1. Upload Condition Photos</h2>
            <p className="text-sm text-muted-foreground">Take photos of the item body and any included accessories to verify condition.</p>
            
            <div className="grid grid-cols-2 gap-3">
              <button className="flex flex-col items-center justify-center gap-2 aspect-square rounded-xl border-2 border-dashed border-border/60 bg-accent/10 hover:bg-accent/30 text-muted-foreground transition-colors">
                <CameraIcon size={24} />
                <span className="text-xs font-medium">Add Photo</span>
              </button>
              <button className="flex flex-col items-center justify-center gap-2 aspect-square rounded-xl border-2 border-dashed border-border/60 bg-accent/10 hover:bg-accent/30 text-muted-foreground transition-colors">
                <CameraIcon size={24} />
                <span className="text-xs font-medium">Add Photo</span>
              </button>
            </div>
          </section>

          <section className="space-y-4 pt-4 border-t border-border/40">
            <h2 className="text-base font-bold">2. Verify Accessories</h2>
            <div className="space-y-2">
              {gear.accessoriesIncluded.map((acc, idx) => (
                <label key={idx} className="flex items-center gap-3 p-3 rounded-xl border border-border bg-card">
                  <input type="checkbox" className="w-5 h-5 rounded border-border text-primary focus:ring-primary accent-primary" />
                  <span className="text-sm font-medium">{acc}</span>
                </label>
              ))}
            </div>
          </section>

          <section className="space-y-4 pt-4 border-t border-border/40">
            <h2 className="text-base font-bold">3. Report Issues (Optional)</h2>
            <textarea 
              placeholder="Describe any new scratches, missing items, or functional issues..."
              className="w-full h-24 p-3 text-sm rounded-xl border border-border bg-accent/20 focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/60 resize-none"
            />
          </section>
        </div>

      </main>

      <div className="fixed bottom-0 left-0 right-0 z-40 bg-background border-t border-border/50 p-4 sm:p-6 pb-safe">
        <div className="container max-w-xl mx-auto flex gap-3">
          <button className="flex-1 h-12 rounded-xl bg-accent text-accent-foreground font-semibold text-sm hover:bg-accent/80 active:scale-[0.98] transition-transform">
            Report Issue
          </button>
          <button className="flex-[2] flex items-center justify-center gap-2 h-12 rounded-xl bg-emerald-500 text-white font-semibold hover:bg-emerald-600 active:scale-[0.98] transition-transform">
            <CheckCircle2 size={18} /> Confirm Return
          </button>
        </div>
      </div>
    </div>
  );
}
