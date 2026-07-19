export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={"flex items-center gap-2 " + className}>
      <div className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-hero shadow-soft">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 21s-7-4.5-7-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-7 11-7 11z" />
        </svg>
      </div>
      <div className="leading-tight">
        <div className="text-base font-bold tracking-tight text-foreground">DonateChain</div>
        <div className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">Transparent giving</div>
      </div>
    </div>
  );
}