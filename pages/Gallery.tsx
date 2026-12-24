import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';

interface GalleryImage {
  full: string;
  card: string;
  thumb: string;
  caption?: string;
}

interface GallerySection {
  title: string;
  description: string;
  images: GalleryImage[];
}

const Gallery: React.FC = () => {
  useDocumentMetadata(
    "Innovation Gallery & Event Highlights | CNEST TBI",
    "Explore CNEST's journey through our innovation gallery, including event highlights, incubated startups, ideation workshops, and infrastructure."
  );
  const [selectedSection, setSelectedSection] = useState<number>(0);
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);

  const galleryData: GallerySection[] = [
    {
      title: "Events & Collaborations",
      description: "Highlights from recent CNEST initiatives — including Student Orientation, HDB Techceleration 2026, Faculty Innovation Connect, Industry Collaborations, Resonance 2.0, Civilathon, and the CASPER Lab training program.",
      images: [
        {
          full: "/images/gallery/full/event-orientation-01.webp",
          card: "/images/gallery/cards/event-orientation-01.webp",
          thumb: "/images/gallery/thumbs/event-orientation-01.webp",
          caption: "Student Orientation — Introducing freshers to the CNEST innovation ecosystem"
        },
        {
          full: "/images/gallery/full/event-orientation-02.webp",
          card: "/images/gallery/cards/event-orientation-02.webp",
          thumb: "/images/gallery/thumbs/event-orientation-02.webp",
          caption: "Student Orientation — Engaged engineering students during the CNEST session"
        },
        {
          full: "/images/gallery/full/event-orientation-03.webp",
          card: "/images/gallery/cards/event-orientation-03.webp",
          thumb: "/images/gallery/thumbs/event-orientation-03.webp",
          caption: "Student Orientation — Interactive talk on entrepreneurship and startups"
        },
        {
          full: "/images/gallery/full/event-orientation-04.webp",
          card: "/images/gallery/cards/event-orientation-04.webp",
          thumb: "/images/gallery/thumbs/event-orientation-04.webp",
          caption: "Student Orientation — Welcoming speakers and faculty"
        },
        {
          full: "/images/gallery/full/event-techceleration-01.webp",
          card: "/images/gallery/cards/event-techceleration-01.webp",
          thumb: "/images/gallery/thumbs/event-techceleration-01.webp",
          caption: "HDB Techceleration 2026 — Team KLE-CNEST at KDEM's flagship regional event"
        },
        {
          full: "/images/gallery/full/event-techceleration-02.webp",
          card: "/images/gallery/cards/event-techceleration-02.webp",
          thumb: "/images/gallery/thumbs/event-techceleration-02.webp",
          caption: "HDB Techceleration 2026 — Conversations with founders and students at the CNEST booth"
        },
        {
          full: "/images/gallery/full/event-faculty-01.webp",
          card: "/images/gallery/cards/event-faculty-01.webp",
          thumb: "/images/gallery/thumbs/event-faculty-01.webp",
          caption: "CNEST Faculty Innovation Connect — Faculty members exploring research commercialization and IP"
        },
        {
          full: "/images/gallery/full/event-industry-01.webp",
          card: "/images/gallery/cards/event-industry-01.webp",
          thumb: "/images/gallery/thumbs/event-industry-01.webp",
          caption: "Industry Collaboration — Hosting leaders from TechCrafter.CPS and Tejas Networks"
        },
        {
          full: "/images/gallery/full/event-industry-02.webp",
          card: "/images/gallery/cards/event-industry-02.webp",
          thumb: "/images/gallery/thumbs/event-industry-02.webp",
          caption: "Industry Collaboration — Deep-tech discussions inside the CNEST incubation center"
        },
        {
          full: "/images/gallery/full/event-resonance-01.webp",
          card: "/images/gallery/cards/event-resonance-01.webp",
          thumb: "/images/gallery/thumbs/event-resonance-01.webp",
          caption: "Resonance 2.0 — Inauguration of the two-day hardware and innovation event"
        },
        {
          full: "/images/gallery/full/event-resonance-02.webp",
          card: "/images/gallery/cards/event-resonance-02.webp",
          thumb: "/images/gallery/thumbs/event-resonance-02.webp",
          caption: "Resonance 2.0 — Student teams showcasing hardware prototypes"
        },
        {
          full: "/images/gallery/full/event-resonance-03.webp",
          card: "/images/gallery/cards/event-resonance-03.webp",
          thumb: "/images/gallery/thumbs/event-resonance-03.webp",
          caption: "Resonance 2.0 — Technical mentoring and project evaluation"
        },
        {
          full: "/images/gallery/full/event-civilathon-01.webp",
          card: "/images/gallery/cards/event-civilathon-01.webp",
          thumb: "/images/gallery/thumbs/event-civilathon-01.webp",
          caption: "Civilathon — Student teams building engineering models and solutions"
        },
        {
          full: "/images/gallery/full/event-civilathon-02.webp",
          card: "/images/gallery/cards/event-civilathon-02.webp",
          thumb: "/images/gallery/thumbs/event-civilathon-02.webp",
          caption: "Civilathon — Felicitation and awards ceremony"
        },
        {
          full: "/images/gallery/full/event-casper-01.webp",
          card: "/images/gallery/cards/event-casper-01.webp",
          thumb: "/images/gallery/thumbs/event-casper-01.webp",
          caption: "CASPER Lab 3-Day Training — Real-Time Simulation of Electrical Systems with OPAL-RT Technologies"
        }
      ]
    },
    {
      title: "Innoverse - Innovation Showcase",
      description: "Innoverse brings together brilliant minds, cutting-edge ideas, and transformative solutions. This annual event showcases groundbreaking projects, fosters collaboration, and inspires the next generation of entrepreneurs and innovators.",
      images: [
        {
          full: "/images/gallery/full/innoverse-01.webp",
          card: "/images/gallery/cards/innoverse-01.webp",
          thumb: "/images/gallery/thumbs/innoverse-01.webp"
        },
        {
          full: "/images/gallery/full/innoverse-02.webp",
          card: "/images/gallery/cards/innoverse-02.webp",
          thumb: "/images/gallery/thumbs/innoverse-02.webp"
        },
        {
          full: "/images/gallery/full/innoverse-03.webp",
          card: "/images/gallery/cards/innoverse-03.webp",
          thumb: "/images/gallery/thumbs/innoverse-03.webp"
        },
        {
          full: "/images/gallery/full/innoverse-04.webp",
          card: "/images/gallery/cards/innoverse-04.webp",
          thumb: "/images/gallery/thumbs/innoverse-04.webp"
        },
        {
          full: "/images/gallery/full/innoverse-05.webp",
          card: "/images/gallery/cards/innoverse-05.webp",
          thumb: "/images/gallery/thumbs/innoverse-05.webp"
        },
        {
          full: "/images/gallery/full/innoverse-06.webp",
          card: "/images/gallery/cards/innoverse-06.webp",
          thumb: "/images/gallery/thumbs/innoverse-06.webp"
        },
        {
          full: "/images/gallery/full/innoverse-07.webp",
          card: "/images/gallery/cards/innoverse-07.webp",
          thumb: "/images/gallery/thumbs/innoverse-07.webp"
        },
        {
          full: "/images/gallery/full/innoverse-08.webp",
          card: "/images/gallery/cards/innoverse-08.webp",
          thumb: "/images/gallery/thumbs/innoverse-08.webp"
        },
        {
          full: "/images/gallery/full/innoverse-09.webp",
          card: "/images/gallery/cards/innoverse-09.webp",
          thumb: "/images/gallery/thumbs/innoverse-09.webp"
        },
        {
          full: "/images/gallery/full/innoverse-10.webp",
          card: "/images/gallery/cards/innoverse-10.webp",
          thumb: "/images/gallery/thumbs/innoverse-10.webp"
        },
        {
          full: "/images/gallery/full/innoverse-11.webp",
          card: "/images/gallery/cards/innoverse-11.webp",
          thumb: "/images/gallery/thumbs/innoverse-11.webp"
        },
        {
          full: "/images/gallery/full/innoverse-12.webp",
          card: "/images/gallery/cards/innoverse-12.webp",
          thumb: "/images/gallery/thumbs/innoverse-12.webp"
        },
        {
          full: "/images/gallery/full/innoverse-13.webp",
          card: "/images/gallery/cards/innoverse-13.webp",
          thumb: "/images/gallery/thumbs/innoverse-13.webp"
        },
        {
          full: "/images/gallery/full/innoverse-14.webp",
          card: "/images/gallery/cards/innoverse-14.webp",
          thumb: "/images/gallery/thumbs/innoverse-14.webp"
        },
        {
          full: "/images/gallery/full/innoverse-15.webp",
          card: "/images/gallery/cards/innoverse-15.webp",
          thumb: "/images/gallery/thumbs/innoverse-15.webp"
        },
        {
          full: "/images/gallery/full/innoverse-16.webp",
          card: "/images/gallery/cards/innoverse-16.webp",
          thumb: "/images/gallery/thumbs/innoverse-16.webp"
        }
      ]
    },
    {
      title: "Incubated Startups & Pitch Sessions",
      description: "Highlighting our vibrant ecosystem of incubated startups, initial pitch presentations, ideation workshops, and entrepreneurial programs — from IPYatra expeditions to Kimi Motors' innovations.",
      images: [
        {
          full: "/images/gallery/full/startups-pitch-01.webp",
          card: "/images/gallery/cards/startups-pitch-01.webp",
          thumb: "/images/gallery/thumbs/startups-pitch-01.webp",
          caption: "Initial Startup Pitch Presentation — Founders pitching before the evaluation panel"
        },
        {
          full: "/images/gallery/full/startups-pitch-02.webp",
          card: "/images/gallery/cards/startups-pitch-02.webp",
          thumb: "/images/gallery/thumbs/startups-pitch-02.webp",
          caption: "Initial Startup Pitch Presentation — Expert evaluation panel reviewing startup pitches"
        },
        {
          full: "/images/gallery/full/startups-ideation.webp",
          card: "/images/gallery/cards/startups-ideation.webp",
          thumb: "/images/gallery/thumbs/startups-ideation.webp"
        },
        {
          full: "/images/gallery/full/startups-ipyatra.webp",
          card: "/images/gallery/cards/startups-ipyatra.webp",
          thumb: "/images/gallery/thumbs/startups-ipyatra.webp"
        },
        {
          full: "/images/gallery/full/startups-kimi-motors.webp",
          card: "/images/gallery/cards/startups-kimi-motors.webp",
          thumb: "/images/gallery/thumbs/startups-kimi-motors.webp"
        },
        {
          full: "/images/gallery/full/startups-img-4500.webp",
          card: "/images/gallery/cards/startups-img-4500.webp",
          thumb: "/images/gallery/thumbs/startups-img-4500.webp"
        }
      ]
    },
    {
      title: "Infrastructure",
      description: "A glimpse into the world-class infrastructure at CNEST — state-of-the-art labs, collaborative workspaces, and cutting-edge facilities designed to empower the next generation of innovators and entrepreneurs at KLE Technological University.",
      images: [
        {
          full: "/images/gallery/full/infra-01.webp",
          card: "/images/gallery/cards/infra-01.webp",
          thumb: "/images/gallery/thumbs/infra-01.webp"
        },
        {
          full: "/images/gallery/full/infra-02.webp",
          card: "/images/gallery/cards/infra-02.webp",
          thumb: "/images/gallery/thumbs/infra-02.webp"
        },
        {
          full: "/images/gallery/full/infra-03.webp",
          card: "/images/gallery/cards/infra-03.webp",
          thumb: "/images/gallery/thumbs/infra-03.webp"
        },
        {
          full: "/images/gallery/full/infra-04.webp",
          card: "/images/gallery/cards/infra-04.webp",
          thumb: "/images/gallery/thumbs/infra-04.webp"
        },
        {
          full: "/images/gallery/full/infra-05.webp",
          card: "/images/gallery/cards/infra-05.webp",
          thumb: "/images/gallery/thumbs/infra-05.webp"
        },
        {
          full: "/images/gallery/full/infra-06.webp",
          card: "/images/gallery/cards/infra-06.webp",
          thumb: "/images/gallery/thumbs/infra-06.webp"
        }
      ]
    }
  ];

  const currentSection = galleryData[selectedSection];
  const totalImages = currentSection.images.length;
  const activeImage = currentSection.images[currentImageIndex];

  // Auto-play carousel sequentially when lightbox is closed
  useEffect(() => {
    if (isLightboxOpen) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % totalImages);
    }, 4500);

    return () => clearInterval(interval);
  }, [totalImages, isLightboxOpen]);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % totalImages);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + totalImages) % totalImages);
  };

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
  };

  return (
    <section className="pt-32 pb-20 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
            Gallery
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Explore the journey of innovation, collaboration, and entrepreneurship through our visual stories
          </p>
        </div>

        {/* Section Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {galleryData.map((section, index) => (
            <button
              key={section.title}
              type="button"
              onClick={() => {
                setSelectedSection(index);
                setCurrentImageIndex(0);
              }}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                selectedSection === index
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
              }`}
            >
              {section.title}
            </button>
          ))}
        </div>

        {/* Current Section Description */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-8 mb-8 border border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
            {currentSection.title}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            {currentSection.description}
          </p>
        </div>

        {/* Carousel */}
        <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden mb-12 border border-gray-200 dark:border-gray-700">
          <div className="relative aspect-[16/9] bg-gray-900 dark:bg-black group">
            <img
              src={activeImage.full}
              alt={activeImage.caption ?? `${currentSection.title} - Image ${currentImageIndex + 1}`}
              className="w-full h-full object-contain"
            />
            
            {activeImage.caption && (
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/75 via-black/40 to-transparent px-6 py-4 pointer-events-none">
                <p className="text-sm sm:text-base text-white font-medium">
                  {activeImage.caption}
                </p>
              </div>
            )}

            {/* Carousel Controls - Show on Hover */}
            <button
              type="button"
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm transform hover:scale-110 opacity-0 group-hover:opacity-100 cursor-pointer"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              type="button"
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm transform hover:scale-110 opacity-0 group-hover:opacity-100 cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Thumbnail Navigation */}
          <div className="bg-gray-100 dark:bg-gray-700 p-4 overflow-x-auto">
            <div className="flex gap-3 min-w-max">
              {currentSection.images.map((image, index) => (
                <button
                  key={image.thumb}
                  type="button"
                  onClick={() => setCurrentImageIndex(index)}
                  className={`flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                    currentImageIndex === index
                      ? 'border-blue-600 dark:border-blue-500 shadow-lg scale-105'
                      : 'border-transparent hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <img
                    src={image.thumb}
                    alt={image.caption ?? `${currentSection.title} Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Grid View of All Images */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">All Photos</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentSection.images.map((image, index) => (
              <button
                key={image.card}
                type="button"
                onClick={() => openLightbox(index)}
                className="relative group cursor-pointer overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-gray-100 dark:bg-gray-700 aspect-[4/3] text-left"
              >
                <img
                  src={image.card}
                  alt={image.caption ?? `${currentSection.title} - Image ${index + 1}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Lightbox Modal */}
        {isLightboxOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors cursor-pointer"
              aria-label="Close lightbox"
            >
              <X className="w-8 h-8" />
            </button>
            
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                prevImage();
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-4 rounded-full transition-all backdrop-blur-sm cursor-pointer"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            
            <img
              src={activeImage.full}
              alt={activeImage.caption ?? `${currentSection.title} - Image ${currentImageIndex + 1}`}
              onClick={(event) => event.stopPropagation()}
              className="max-h-[82vh] max-w-[90vw] object-contain"
            />
            
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                nextImage();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-4 rounded-full transition-all backdrop-blur-sm cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            <div
              onClick={(event) => event.stopPropagation()}
              className="mt-4 flex flex-col items-center gap-2 max-w-3xl text-center"
            >
              {activeImage.caption && (
                <p className="text-sm sm:text-base text-gray-200 font-medium">
                  {activeImage.caption}
                </p>
              )}
              <div className="bg-white/10 text-white px-5 py-1.5 rounded-full text-sm backdrop-blur-md">
                <span className="font-semibold">{currentImageIndex + 1}</span> / {totalImages}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;
