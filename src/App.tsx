import { useState, useEffect } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './views/HomeView';
import { AboutView } from './views/AboutView';
import { ConnectView } from './views/ConnectView';
import { GalleryModal } from './components/GalleryModal';
import { GalleryImage, PageView } from './types';
import { GALLERY_IMAGES } from './data';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const handleSelectImage = (img: GalleryImage) => {
    setSelectedImage(img);
  };

  const handlePrevImage = () => {
    if (!selectedImage) return;
    const currentIndex = GALLERY_IMAGES.findIndex(img => img.id === selectedImage.id);
    if (currentIndex > 0) {
      setSelectedImage(GALLERY_IMAGES[currentIndex - 1]);
    } else {
      setSelectedImage(GALLERY_IMAGES[GALLERY_IMAGES.length - 1]);
    }
  };

  const handleNextImage = () => {
    if (!selectedImage) return;
    const currentIndex = GALLERY_IMAGES.findIndex(img => img.id === selectedImage.id);
    if (currentIndex < GALLERY_IMAGES.length - 1) {
      setSelectedImage(GALLERY_IMAGES[currentIndex + 1]);
    } else {
      setSelectedImage(GALLERY_IMAGES[0]);
    }
  };

  return (
    <div className="bg-[#F4F5F7] text-[#1c1b1f] font-sans min-h-screen flex flex-col antialiased">
      <Navbar 
        currentPage={currentPage} 
        onPageChange={setCurrentPage} 
      />

      <main className="flex-grow">
        {currentPage === 'home' && (
          <HomeView 
            onSelectImage={handleSelectImage}
            onPageChange={setCurrentPage}
          />
        )}

        {currentPage === 'about' && (
          <AboutView />
        )}

        {currentPage === 'connect' && (
          <ConnectView />
        )}
      </main>

      <Footer 
        onPageChange={setCurrentPage}
      />

      <GalleryModal 
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
        onPrev={handlePrevImage}
        onNext={handleNextImage}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
