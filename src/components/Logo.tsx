export function Logo({ isScrolled }: { isScrolled: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <svg width="24" height="32" viewBox="0 0 24 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[24px] h-[32px]">
        <defs>
          <linearGradient id="dropGradient" x1="12" y1="0" x2="12" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF4B4B" />
            <stop offset="1" stopColor="#B21818" />
          </linearGradient>
        </defs>
        <path 
          d="M12 0C12 0 0 13.7143 0 22.8571C0 27.9067 5.37258 32 12 32C18.6274 32 24 27.9067 24 22.8571C24 13.7143 12 0Z" 
          fill="url(#dropGradient)" 
        />
      </svg>
      <div className="text-2xl font-bold tracking-tight">
        <span className="text-[var(--color-brand-accent)]">Nabys</span>
        <span className={isScrolled ? 'text-[var(--color-brand-primary)]' : 'text-white'}>Petrol</span>
      </div>

    </div>
  );
}
