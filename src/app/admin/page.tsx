import Link from "next/link";
import { AlertCircle, CheckCircle2, ShieldAlert, Users } from "lucide-react";
import { mockGearListings } from "@/data/mock-gear";

export default function AdminDashboardPage() {
  const disputes = [
    { id: "dsp-1", gear: mockGearListings[1], status: "Review Required", issue: "Late Return", renter: "Mike T.", owner: "Natcha S." }
  ];

  const pendingListings = [
    { id: "list-1", gear: mockGearListings[2], status: "Pending Verification", owner: "Alex P." }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 glass">
        <div className="container flex h-16 items-center px-4">
          <ShieldAlert className="text-primary mr-2" size={24} />
          <h1 className="text-xl font-bold tracking-tight">Admin Console</h1>
        </div>
      </header>

      <main className="container max-w-4xl px-4 py-8 space-y-10">
        
        {/* Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl border border-border bg-card">
            <p className="text-sm text-muted-foreground font-medium mb-1">Active Rentals</p>
            <p className="text-3xl font-bold">12</p>
          </div>
          <div className="p-4 rounded-2xl border border-border bg-card">
            <p className="text-sm text-muted-foreground font-medium mb-1">Unverified Users</p>
            <p className="text-3xl font-bold text-amber-500">8</p>
          </div>
          <div className="p-4 rounded-2xl border border-amber-500/50 bg-amber-500/10">
            <p className="text-sm text-amber-600 font-medium mb-1">Pending Listings</p>
            <p className="text-3xl font-bold text-amber-600">3</p>
          </div>
          <div className="p-4 rounded-2xl border border-red-500/50 bg-red-500/10">
            <p className="text-sm text-red-600 font-medium mb-1">Open Disputes</p>
            <p className="text-3xl font-bold text-red-600">1</p>
          </div>
        </div>

        {/* Action Items */}
        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Action Required: Disputes */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <AlertCircle size={20} className="text-red-500" /> Action Required
            </h2>
            
            <div className="space-y-3">
              {disputes.map((dsp) => (
                <div key={dsp.id} className="p-4 rounded-xl border border-red-500/30 bg-card">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-semibold px-2 py-1 rounded-full bg-red-500/10 text-red-500">
                      {dsp.issue}
                    </span>
                    <span className="text-xs text-muted-foreground">{dsp.id}</span>
                  </div>
                  <h3 className="font-semibold text-sm">{dsp.gear.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">Owner: {dsp.owner} | Renter: {dsp.renter}</p>
                  
                  <div className="mt-4 flex gap-2">
                    <button className="flex-1 h-9 rounded-lg bg-accent text-xs font-medium hover:bg-accent/80 transition-colors">View Details</button>
                    <button className="flex-1 h-9 rounded-lg bg-red-500 text-white text-xs font-medium hover:bg-red-600 transition-colors">Resolve</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Required: Pending Verification */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <CheckCircle2 size={20} className="text-amber-500" /> Pending Approval
            </h2>
            
            <div className="space-y-3">
              {pendingListings.map((list) => (
                <div key={list.id} className="p-4 rounded-xl border border-border bg-card">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-semibold px-2 py-1 rounded-full bg-amber-500/10 text-amber-500">
                      {list.status}
                    </span>
                  </div>
                  <h3 className="font-semibold text-sm">{list.gear.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">Owner: {list.owner}</p>
                  
                  <div className="mt-4 flex gap-2">
                    <button className="flex-1 h-9 rounded-lg bg-accent text-xs font-medium hover:bg-accent/80 transition-colors">Review Listing</button>
                    <button className="flex-1 h-9 rounded-lg bg-emerald-500 text-white text-xs font-medium hover:bg-emerald-600 transition-colors">Approve</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </main>
    </div>
  );
}
