import React, { useEffect, useMemo, useState } from 'react';
import { Menu as HeadlessMenu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { ChevronDown, ShoppingBag, Menu, User, Coins, Heart, X } from 'lucide-react';
import { useCart } from '../CartContext';
import { useCategory } from '../CategoryContext';
import { useUI } from '../UIContext';
import { useLoyalty } from '../LoyaltyContext';
import { useSite } from '../SiteContext';
import { useProducts } from '../ProductContext';
import { useWishlist } from '../WishlistContext';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { SearchBar } from './SearchBar';
import { getShopHref, withProductCounts } from '../data/categories';

export function Header() {
  const { setIsCartOpen, cartCount } = useCart();
  const { scrollToShopAndFilter, activeCategory } = useCategory();
  const { setIsMenuOpen, setIsLoginOpen } = useUI();
  const { coins } = useLoyalty();
  const { siteName, bannerText, isBannerActive, currentUser, settings } = useSite();
  const { productsList } = useProducts();
  const { wishlist } = useWishlist();
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const [showBannerLocal, setShowBannerLocal] = useState(() => {
    return localStorage.getItem('aura_banner_closed') !== 'true';
  });
  const [isLoyaltyOpen, setIsLoyaltyOpen] = useState(false);
  const navCategories = withProductCounts(productsList);
  const announcementMessages = useMemo(() => {
    const adminMessage = isBannerActive && bannerText.trim() ? bannerText.trim() : '';
    return [
      adminMessage,
      ...((settings.announcementMessages || []).map((message) =>
        message.replace('{threshold}', Number(settings.freeShippingThreshold).toFixed(0))
      )),
    ].filter(Boolean);
  }, [bannerText, isBannerActive, settings.announcementMessages, settings.freeShippingThreshold]);
  const [announcementIndex, setAnnouncementIndex] = useState(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  useEffect(() => {
    if (announcementMessages.length < 2) return undefined;
    const timer = window.setInterval(() => {
      setAnnouncementIndex((current) => (current + 1) % announcementMessages.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [announcementMessages.length]);

  useEffect(() => {
    if (announcementIndex >= announcementMessages.length) {
      setAnnouncementIndex(0);
    }
  }, [announcementIndex, announcementMessages.length]);

  const announcementText = announcementMessages[announcementIndex] || announcementMessages[0] || '';
  const showBanner = showBannerLocal && settings.enableAnnouncementBar !== false && announcementMessages.length > 0;

  const handleNav = (category: string, subcategory?: string) => {
    scrollToShopAndFilter(category, subcategory);
  };

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate="visible"
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 inset-x-0 z-[100] transition-colors duration-300 flex flex-col ${
        isScrolled ? 'bg-[#fffaf7]/92 backdrop-blur-md border-b border-[#2c2826]/10 shadow-sm' : 'bg-[#fffaf7] border-b border-[#2c2826]/10'
      }`}
    >
      {showBanner && (
        <div className="w-full bg-[#2c2826] text-[#faf6f1] py-2 px-6 flex items-center justify-center relative">
          <p key={announcementText} className="animate-slide-in-right font-sans text-[10px] uppercase tracking-[0.2em] font-medium text-center text-[#ede0c8]">
            {announcementText}
          </p>
          <button 
            onClick={() => {
              setShowBannerLocal(false);
              localStorage.setItem('aura_banner_closed', 'true');
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded-full transition-colors cursor-pointer"
            aria-label="Close announcement"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}
      <div className={`max-w-7xl mx-auto px-5 sm:px-6 w-full flex items-center justify-between transition-[height] duration-300 ${isScrolled ? 'h-14' : 'h-16'}`}>
        {/* Mobile Menu */}
        <div className="flex-1 lg:hidden">
          <button className="p-2 -ml-2 hover:bg-[#2c2826]/5 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a4f48] focus-visible:ring-offset-2" aria-label="Menu" onClick={() => setIsMenuOpen(true)}>
            <Menu className="w-5 h-5 text-[#2c2826]" />
          </button>
        </div>

        {/* Desktop Nav */}
        <nav className="flex-1 hidden lg:flex items-center gap-4 font-sans text-[10px] font-medium tracking-[0.16em] uppercase text-[#2c2826]">
          {navCategories.map(cat => {
            const isActive = activeCategory === cat.name;
            return (
              <HeadlessMenu as="div" className="relative" key={cat.name}>
                <MenuButton
                  className={`inline-flex items-center gap-1 border-b py-1 transition-colors ${
                    isActive
                      ? 'border-[#c9847a] text-[#2c2826]'
                      : 'border-transparent text-[#6f625c] hover:border-[#c9847a] hover:text-[#2c2826]'
                  }`}
                >
                  {cat.name}
                  <ChevronDown className="h-3 w-3" aria-hidden="true" />
                </MenuButton>
                <MenuItems className="absolute left-0 top-full z-50 mt-3 w-64 rounded-[8px] border border-[#2c2826]/10 bg-[#fffaf7] p-2 shadow-2xl outline-none">
                  <MenuItem>
                    {({ focus }) => (
                      <Link
                        to={getShopHref(cat.name)}
                        onClick={() => handleNav(cat.name)}
                        className={`flex items-center justify-between rounded-[6px] px-3 py-2.5 font-sans text-[10px] font-bold uppercase tracking-[0.16em] ${
                          focus ? 'bg-[#F9F7F2] text-[#8a4f48]' : 'text-[#2c2826]'
                        }`}
                      >
                        All {cat.name}
                        <span className="text-[#6f625c]">{cat.count}</span>
                      </Link>
                    )}
                  </MenuItem>
                  {cat.subcategories.map((subcategory) => (
                    <MenuItem key={subcategory.name}>
                      {({ focus }) => (
                        <Link
                          to={getShopHref(cat.name, subcategory.name)}
                          onClick={() => handleNav(cat.name, subcategory.name)}
                          className={`flex items-center justify-between rounded-[6px] px-3 py-2.5 font-sans text-[10px] font-bold uppercase tracking-[0.16em] ${
                            focus ? 'bg-[#F9F7F2] text-[#8a4f48]' : 'text-[#5f5650]'
                          }`}
                        >
                          {subcategory.name}
                          <span className="text-[#6f625c]">{subcategory.count}</span>
                        </Link>
                      )}
                    </MenuItem>
                  ))}
                  {cat.isSale && (
                    <MenuItem>
                      {({ focus }) => (
                        <Link
                          to="/live-sale"
                          className={`mt-1 flex items-center justify-between rounded-[6px] border-t border-[#2c2826]/10 px-3 py-2.5 font-sans text-[10px] font-bold uppercase tracking-[0.16em] ${
                            focus ? 'bg-[#2c2826] text-white' : 'text-[#8a4f48]'
                          }`}
                        >
                          Live Sale Page
                        </Link>
                      )}
                    </MenuItem>
                  )}
                </MenuItems>
              </HeadlessMenu>
            );
          })}
        </nav>

        {/* Logo */}
        <div className="flex-1 flex justify-center">
          <Link 
            to="/" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="group flex flex-col items-center justify-center outline-none select-none transition-transform duration-200 active:scale-98"
          >
            <span className="font-serif text-[22px] sm:text-2xl font-normal tracking-[0.16em] text-[#2c2826] group-hover:text-[#c9847a] transition-colors duration-300 uppercase leading-none">
              {siteName}
            </span>
            <span className="font-sans text-[7px] tracking-[0.55em] font-bold text-[#c9847a] uppercase mt-1 leading-none mr-[-0.55em] group-hover:text-[#8a4f48] transition-colors duration-300">
              beaute
            </span>
          </Link>
        </div>

        {/* Actions */}
        <div className="flex-1 flex justify-end items-center gap-2 md:gap-6">
          {settings.enableLoyaltyWidget !== false && (
          <button 
            type="button"
            onClick={() => setIsLoyaltyOpen(true)}
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-[#ede0c8]/60 hover:bg-[#ede0c8] rounded-full cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a4f48] focus-visible:ring-offset-2"
            title={`You have ${coins} Aabnoor Coins. Click to learn how to redeem!`} 
            aria-label={`${siteName} Coins`}
          >
            <Coins className="w-4 h-4 text-[#b8975a]" />
            <span className="font-sans text-[11px] font-bold tracking-[0.1em] text-[#2c2826]">{coins}</span>
          </button>
          )}

          {settings.enableWishlistFeature !== false && (
          <button
            className="relative flex p-2 hover:bg-[#2c2826]/5 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a4f48] focus-visible:ring-offset-2"
            aria-label="Wishlist"
            onClick={() => navigate('/wishlist')}
          >
            <Heart className="w-5 h-5 text-[#2c2826]" />
            {wishlist.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#c97a82] px-1 font-sans text-[9px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </button>
          )}

          <button
            onClick={() => currentUser ? navigate('/profile') : setIsLoginOpen(true)}
            className="hidden md:flex p-2 hover:bg-[#2c2826]/5 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a4f48] focus-visible:ring-offset-2"
            aria-label="User Account"
          >
            <User className="w-5 h-5 text-[#2c2826]" />
          </button>

          <button 
            className="flex items-center gap-2 hover:bg-[#2c2826]/5 p-2 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a4f48] focus-visible:ring-offset-2"
            aria-label="Cart"
            onClick={() => setIsCartOpen(true)}
          >
            <span className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#2c2826] hidden xl:block">Cart ({cartCount})</span>
            <div className="w-5 h-5 md:w-4 md:h-4 bg-[#2c2826] rounded-full flex items-center justify-center relative">
              <ShoppingBag className="w-3 h-3 md:w-2 md:h-2 text-[#faf6f1]" />
               {/* Mobile Cart Count Badge */}
               {cartCount > 0 && (
                <span className="xl:hidden absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#FF4C4C] text-white text-[8px] flex items-center justify-center rounded-full font-bold">
                  {cartCount}
                </span>
               )}
            </div>
          </button>
        </div>
      </div>

      {settings.enableHeaderSearch !== false && (
      <div className="border-t border-[#2c2826]/8 bg-[#fffaf7]/95">
        <div className={`mx-auto flex max-w-7xl items-center px-5 sm:px-6 transition-[height] duration-300 ${isScrolled ? 'h-12' : 'h-14'}`}>
          <SearchBar />
        </div>
      </div>
      )}

      {/* Loyalty Coins Info Modal */}
      {isLoyaltyOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-[2px]" onClick={() => setIsLoyaltyOpen(false)}>
          <div 
            className="bg-[#F9F7F2] border border-[#1A1A1A]/10 p-8 max-w-md w-full relative outline-none shadow-2xl animate-slide-in-right pointer-events-auto"
            onClick={(e) => e.stopPropagation()}
            style={{
              boxShadow: '0 20px 40px -15px rgba(0,0,0,0.3)'
            }}
          >
            <button 
              onClick={() => setIsLoyaltyOpen(false)}
              className="absolute top-4 right-4 text-[#1A1A1A]/60 hover:text-[#1A1A1A] text-sm cursor-pointer p-1"
              aria-label="Close loyalty info modal"
            >
              x
            </button>
            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-[#CDA185]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Coins className="w-6 h-6 text-[#CDA185]" />
              </div>
              <h3 className="font-display text-base font-bold uppercase tracking-wider text-[#1A1A1A]">
                Aabnoor Loyalty Rewards
              </h3>
              <p className="font-serif italic text-sm text-[#1A1A1A]/60 mt-1">
                Your luxury beauty coin balance: {coins} Aabnoor Coins
              </p>
            </div>
            
            <div className="space-y-4 font-sans text-[11px] text-[#1A1A1A]/70 leading-relaxed uppercase tracking-wider">
              <div className="border-b border-[#1A1A1A]/10 pb-3">
                <p className="font-bold text-[#1A1A1A] mb-1">Earn Aabnoor Coins</p>
                <p className="normal-case tracking-normal text-xs text-[#1A1A1A]/60">
                  You automatically earn <strong className="text-[#1A1A1A]">1 Aabnoor Coin for every Rs. 10</strong> spent during checkout. Place orders or leave product reviews to collect more!
                </p>
              </div>
              <div className="border-b border-[#1A1A1A]/10 pb-3">
                <p className="font-bold text-[#1A1A1A] mb-1">How to redeem</p>
                <p className="normal-case tracking-normal text-xs text-[#1A1A1A]/60">
                  On specific product detail pages, you will see a <strong className="text-[#CDA185]">"Redeem with Coins"</strong> button. If you have enough coins, you can checkout a product variant completely free!
                </p>
              </div>
              <div>
                <p className="font-bold text-[#1A1A1A] mb-1">Member tiers</p>
                <p className="normal-case tracking-normal text-xs text-[#1A1A1A]/60">
                  Silver Member: Under 500 Coins<br />
                  Gold Elite Member: 500+ Coins (Unlock exclusive custom luxury products and priority early access!)
                </p>
              </div>
            </div>
            
            <button
              onClick={() => setIsLoyaltyOpen(false)}
              className="mt-8 w-full bg-[#1A1A1A] text-[#F9F7F2] py-2.5 font-sans text-[10px] uppercase font-bold tracking-widest hover:bg-[#1A1A1A]/80 transition-all cursor-pointer"
            >
              Acknowledged
            </button>
          </div>
        </div>
      )}
    </motion.header>
  );
}
