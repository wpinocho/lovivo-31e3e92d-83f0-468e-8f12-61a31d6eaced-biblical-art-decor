export const BrandLogoLeft = () => {
  return (
    <a href="/" aria-label="Home" className="ml-2 flex items-center gap-3">
      <img 
        src="https://ptgmltivisbtvmoxwnhd.supabase.co/storage/v1/object/public/product-images/31e3e92d-83f0-468e-8f12-61a31d6eaced/logo.jpg" 
        alt="Arte Bíblico"
        className="h-10 w-10 object-contain rounded-lg" 
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />
      <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
        Arte Bíblico
      </span>
    </a>
  )
}