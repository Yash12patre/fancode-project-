import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { SportCategory } from '@/types/video';
import { Home, Menu } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const SPORT_CATEGORIES: SportCategory[] = ['Cricket', 'Football', 'Basketball', 'Kabaddi'];

export const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleCategoryClick = (category: SportCategory) => {
    setIsMobileMenuOpen(false);
    
    // If on home page, scroll to section; otherwise navigate to category page
    if (location.pathname === '/') {
      const sectionId = `category-${category.toLowerCase()}`;
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      navigate(`/category/${category.toLowerCase()}`);
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo/Brand */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              FanCode
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/">
              <Button variant={location.pathname === '/' ? 'default' : 'ghost'}>
                <Home className="w-4 h-4 mr-2" />
                Home
              </Button>
            </Link>
            <Link to="/category">
              <Button variant={location.pathname === '/category' ? 'default' : 'ghost'}>
                Category
              </Button>
            </Link>
            
            <div className="flex items-center space-x-2">
              {SPORT_CATEGORIES.map((category) => (
                <Button
                  key={category}
                  variant="ghost"
                  onClick={() => handleCategoryClick(category)}
                  className={cn(
                    "capitalize",
                    location.pathname.startsWith(`/category/${category.toLowerCase()}`) && "bg-primary/10"
                  )}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu className="w-5 h-5" />
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t py-4 space-y-2">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>
              <Button variant={location.pathname === '/' ? 'default' : 'ghost'} className="w-full justify-start">
                <Home className="w-4 h-4 mr-2" />
                Home
              </Button>
            </Link>
            <Link to="/category" onClick={() => setIsMobileMenuOpen(false)}>
              <Button variant={location.pathname === '/category' ? 'default' : 'ghost'} className="w-full justify-start">
                Category
              </Button>
            </Link>
            {SPORT_CATEGORIES.map((category) => (
              <Button
                key={category}
                variant="ghost"
                onClick={() => handleCategoryClick(category)}
                className="w-full justify-start capitalize"
              >
                {category}
              </Button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

