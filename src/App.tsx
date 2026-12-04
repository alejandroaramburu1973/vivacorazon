import React, { useState } from 'react';
import { KitConfiguration, FootwearModel } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StorytellingBanner } from './components/StorytellingBanner';
import { CatalogShowcase } from './components/CatalogShowcase';
import { KitConfigurator } from './components/KitConfigurator';
import { MeasurementForm } from './components/MeasurementForm';
import { GiftCardSection } from './components/GiftCardSection';
import { OrderSummary } from './components/OrderSummary';
import { ProductZoomModal } from './components/ProductZoomModal';
import { UserProfileModal } from './components/UserProfileModal';
import { ReviewsSection } from './components/ReviewsSection';
import { Footer } from './components/Footer';
import { calculateKitTotal, formatCurrency } from './utils/orderCalculator';
import { ShoppingBag, Send, User } from 'lucide-react';

export default function App() {
  // Configuration State
  const [config, setConfig] = useState<KitConfiguration>({
    model: 'fities',
    capelladaColor: 'carbon',
    talonColor: 'seda',
    vivosColor: 'terracota',
    suelaColor: 'negro',
    selectedAddons: ['toalla'],
    measurements: {
      lengthCm: 24.5,
      widthCm: 9.3,
      instepCm: 22.0,
      isCustomFitSelected: false,
    },
    customerName: '',
    customerPhone: '',
    paymentMethod: 'mercadopago',
    shippingProvince: '',
    shippingCity: '',
    notes: '',
    isGiftCard: false,
    giftCardData: undefined,
  });

  // Modal States
  const [isSummaryModalOpen, setIsSummaryModalOpen] = useState<boolean>(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);
  const [zoomModal, setZoomModal] = useState<{
    isOpen: boolean;
    imageSrc: string | null;
    title: string;
    subtitle: string;
  }>({
    isOpen: false,
    imageSrc: null,
    title: '',
    subtitle: '',
  });

  const { total } = calculateKitTotal(
    config.model,
    config.selectedAddons,
    config.measurements.isCustomFitSelected
  );

  // Helper actions
  const setModel = (model: FootwearModel) => {
    setConfig((prev) => ({ ...prev, model }));
  };

  const setCapelladaColor = (capelladaColor: string) => {
    setConfig((prev) => ({ ...prev, capelladaColor }));
  };

  const setTalonColor = (talonColor: string) => {
    setConfig((prev) => ({ ...prev, talonColor }));
  };

  const setVivosColor = (vivosColor: string) => {
    setConfig((prev) => ({ ...prev, vivosColor }));
  };

  const setSuelaColor = (suelaColor: string) => {
    setConfig((prev) => ({ ...prev, suelaColor }));
  };

  const toggleAddon = (addonId: string) => {
    setConfig((prev) => {
      const exists = prev.selectedAddons.includes(addonId);
      return {
        ...prev,
        selectedAddons: exists
          ? prev.selectedAddons.filter((id) => id !== addonId)
          : [...prev.selectedAddons, addonId],
      };
    });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectModelFromCatalog = (model: FootwearModel) => {
    setModel(model);
    scrollToSection('configurador');
  };

  const handleOpenZoom = (imageSrc: string, title: string, subtitle: string) => {
    setZoomModal({
      isOpen: true,
      imageSrc,
      title,
      subtitle,
    });
  };

  const handleActivateGiftCard = (
    recipient: string,
    sender: string,
    message: string,
    model: FootwearModel
  ) => {
    setConfig((prev) => ({
      ...prev,
      model,
      isGiftCard: true,
      giftCardData: {
        recipientName: recipient,
        senderName: sender,
        customMessage: message,
      },
    }));
    scrollToSection('resumen');
  };

  return (
    <div className="min-h-screen bg-[#EFEFE8] text-[#1A2822] font-sans flex flex-col selection:bg-[#1A2822] selection:text-[#EFEFE8] pb-20 md:pb-0">
      
      {/* Navigation Header */}
      <Navbar
        cartItemCount={1 + config.selectedAddons.length}
        onOpenOrderSummary={() => setIsSummaryModalOpen(true)}
        onNavigateToConfigurator={() => scrollToSection('configurador')}
        onOpenUserProfile={() => setIsProfileModalOpen(true)}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onStartCustomizing={(selectedModel) => {
            if (selectedModel) {
              setModel(selectedModel);
            }
            scrollToSection('configurador');
          }}
          onOpenMeasurements={() => scrollToSection('calce-3d')}
        />

        {/* Narrative / Storytelling Truths */}
        <StorytellingBanner />

        {/* Stock Catalog Showcase with Texture Inspection */}
        <CatalogShowcase
          onSelectModelToCustomize={handleSelectModelFromCatalog}
          onOpenZoomImage={handleOpenZoom}
        />

        {/* Section 1: Incremental Kit Configurator */}
        <KitConfigurator
          model={config.model}
          setModel={setModel}
          capelladaColor={config.capelladaColor}
          setCapelladaColor={setCapelladaColor}
          talonColor={config.talonColor}
          setTalonColor={setTalonColor}
          vivosColor={config.vivosColor}
          setVivosColor={setVivosColor}
          suelaColor={config.suelaColor}
          setSuelaColor={setSuelaColor}
          selectedAddons={config.selectedAddons}
          toggleAddon={toggleAddon}
          onProceedToMeasurements={() => scrollToSection('calce-3d')}
          onOpenOrderSummary={() => scrollToSection('resumen')}
        />

        {/* Section 2: 3D Measurements Form & Fitting Guide */}
        <MeasurementForm
          measurements={config.measurements}
          setMeasurements={(val) => {
            if (typeof val === 'function') {
              setConfig((prev) => ({ ...prev, measurements: val(prev.measurements) }));
            } else {
              setConfig((prev) => ({ ...prev, measurements: val }));
            }
          }}
          onProceedToSummary={() => scrollToSection('resumen')}
        />

        {/* Section: Reviews & Customer Feedback */}
        <ReviewsSection />

        {/* Section 3: Dedicated Gift Card Flow */}
        <GiftCardSection 
          onActivateGiftCard={handleActivateGiftCard} 
          onExitSection={() => scrollToSection('configurador')}
        />

        {/* Section 4: Final Summary & WhatsApp Connection */}
        <OrderSummary
          config={config}
          setConfig={setConfig}
          onNavigateToConfigurator={() => scrollToSection('configurador')}
          onNavigateToMeasurements={() => scrollToSection('calce-3d')}
        />
      </main>

      {/* Footer */}
      <div className="pb-20 md:pb-0">
        <Footer />
      </div>

      {/* Mobile Sticky Quick-Action Bar (< 15% mobile viewport height) */}
      <aside aria-label="Resumen rápido de compra" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF9F5]/95 backdrop-blur-md border-t border-[#DFDDD3] px-4 py-3 flex items-center justify-between shadow-[0_-8px_24px_rgba(26,40,34,0.08)]">
        <div>
          <span className="text-[10px] uppercase tracking-wider text-[#51615A] block font-mono">
            {config.model === 'fities' ? 'Kit Fities' : 'Kit Buties'} ({1 + config.selectedAddons.length} items)
          </span>
          <span className="text-base font-bold text-[#1A2822] tabular-nums">
            {formatCurrency(total)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsProfileModalOpen(true)}
            className="p-2.5 rounded-full border border-[#D4D1C5] bg-white text-[#1A2822] hover:bg-[#DCE8E2]/50 transition-all shadow-xs"
            aria-label="Ver mi perfil e historial"
            title="Mi Perfil"
          >
            <User className="w-4 h-4 text-[#1A2822]" />
          </button>

          <button
            onClick={() => setIsSummaryModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#f58da6] text-[#1A2822] text-xs font-bold tracking-wider uppercase hover:bg-[#ed5e83] transition-all shadow-sm"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#1A2822]" />
            <span>Ver & Pedir</span>
          </button>
        </div>
      </aside>

      {/* Slide-over / Modal Order Summary */}
      {isSummaryModalOpen && (
        <OrderSummary
          config={config}
          setConfig={setConfig}
          isOpenModal={true}
          onCloseModal={() => setIsSummaryModalOpen(false)}
          onNavigateToConfigurator={() => {
            setIsSummaryModalOpen(false);
            scrollToSection('configurador');
          }}
          onNavigateToMeasurements={() => {
            setIsSummaryModalOpen(false);
            scrollToSection('calce-3d');
          }}
        />
      )}

      {/* User Profile & Order History Modal */}
      {isProfileModalOpen && (
        <UserProfileModal
          isOpen={isProfileModalOpen}
          onClose={() => setIsProfileModalOpen(false)}
          customerName={config.customerName}
          setCustomerName={(name) => setConfig((prev) => ({ ...prev, customerName: name }))}
          customerPhone={config.customerPhone}
          setCustomerPhone={(phone) => setConfig((prev) => ({ ...prev, customerPhone: phone }))}
          measurements={config.measurements}
        />
      )}

      {/* High-Resolution Zoom Lightbox Modal */}
      {zoomModal.isOpen && zoomModal.imageSrc && (
        <ProductZoomModal
          imageSrc={zoomModal.imageSrc}
          title={zoomModal.title}
          subtitle={zoomModal.subtitle}
          onClose={() => setZoomModal({ isOpen: false, imageSrc: null, title: '', subtitle: '' })}
        />
      )}

    </div>
  );
}
