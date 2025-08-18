import { useState } from "react";
import { Button } from "@/components/ui/button";
interface NavigatorIcons {
  marketplace: {
    default: string;
    selected: string;
  };
  tools: {
    default: string;
    selected: string;
  };
  academy: {
    default: string;
    selected: string;
  };
}
interface MarketplaceHeaderProps {
  currentPage?: 'marketplace' | 'tools' | 'academy';
}
export const MarketplaceHeader: React.FC<MarketplaceHeaderProps> = ({
  currentPage = 'marketplace'
}) => {
  const [activePage] = useState<'marketplace' | 'tools' | 'academy'>(currentPage);

  // Icon URLs from Supabase storage (as per mock requirements)
  const navigatorIcons: NavigatorIcons = {
    marketplace: {
      default: "https://skcgcvlajekzhppchzsa.supabase.co/storage/v1/object/public/icons.2/marketplace.page_pages.navigator_non.selected_icon.marketplace.page.svg",
      selected: "https://skcgcvlajekzhppchzsa.supabase.co/storage/v1/object/public/icons.2/marketplace.page_pages.navigator_selected_icon.marketplace.page.svg"
    },
    tools: {
      default: "https://skcgcvlajekzhppchzsa.supabase.co/storage/v1/object/public/icons.2/marketplace.page_pages.navigator_non.selected_icon.tools.page.svg",
      selected: "https://skcgcvlajekzhppchzsa.supabase.co/storage/v1/object/public/icons.2/marketplace.page_pages.navigator_selected_icon.tools.page.svg"
    },
    academy: {
      default: "https://skcgcvlajekzhppchzsa.supabase.co/storage/v1/object/public/icons.2/marketplace.page_pages.navigator_non.selected_icon.academy.page.svg",
      selected: "https://skcgcvlajekzhppchzsa.supabase.co/storage/v1/object/public/icons.2/marketplace.page_pages.navigator_selected_icon.academy.page.svg"
    }
  };

  // Logo URLs by page
  const logoUrls = {
    marketplace: "https://skcgcvlajekzhppchzsa.supabase.co/storage/v1/object/public/icons.2/marketplace.page_main.top.bar_icon.LOGO.marketplace.yellow.svg",
    tools: "https://skcgcvlajekzhppchzsa.supabase.co/storage/v1/object/public/icons.2/marketplace.page_main.top.bar_icon.LOGO.tools.blue.svg",
    academy: "https://skcgcvlajekzhppchzsa.supabase.co/storage/v1/object/public/icons.2/marketplace.page_main.top.bar_icon.LOGO.academy.red.svg"
  };
  const uploadIcon = "https://skcgcvlajekzhppchzsa.supabase.co/storage/v1/object/public/icons.2/marketplace.page_main.top.bar_icon.upload.product.svg";
  return <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-[1400px] mx-auto px-8 h-14 flex items-center relative">
        
        {/* Left Navigator */}
        <nav className="flex items-center gap-4">
          {Object.entries(navigatorIcons).map(([page, icons]) => {
          const isSelected = page === activePage;
          const iconSrc = isSelected ? icons.selected : icons.default;
          return <a key={page} href={`/${page}`} className="inline-block transition-all duration-200 hover:-translate-y-0.5 focus:outline-none" aria-current={isSelected ? 'page' : undefined}>
                <img src={iconSrc} alt={`${page} page`} width="36" height="36" className="transition-opacity duration-200 hover:opacity-80" loading="eager" />
              </a>;
        })}
        </nav>

        {/* Centered Logo - Absolute positioning, larger and links to homepage */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <a href="/" className="pointer-events-auto transition-opacity duration-200 hover:opacity-90">
            <img src={logoUrls[activePage]} alt="PromptEmpire" loading="eager" className="h-10 transition-transform duration-200 hover:scale-100 " />
          </a>
        </div>

        {/* Right Upload Button */}
        <div className="ml-auto">
          <Button className="bg-gradient-marketplace hover:opacity-90 transition-opacity duration-200 px-3 py-1.5 h-auto rounded-lg border-0">
            <img src={uploadIcon} alt="Upload" className="h-5 w-5" loading="eager" />
          </Button>
        </div>
      </div>
    </header>;
};