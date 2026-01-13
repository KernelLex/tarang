import Section from '@/components/Section'

// Placeholder image URLs - replace with actual images
const galleryImages = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  src: `https://via.placeholder.com/400x300/233031/D7AC54?text=Event+${i + 1}`,
  alt: `Gallery image ${i + 1}`,
}))

export default function GalleryPreview() {
  return (
    <Section id="gallery" className="py-16 md:py-24 bg-rvu-navy">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-rvu-gold mb-4">
            Gallery
          </h2>
          <p className="text-rvu-muted-gray text-lg">
            Relive the moments from previous editions
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="relative aspect-[4/3] overflow-hidden rounded-lg border border-rvu-gold/20 hover:border-rvu-gold/40 transition-colors group"
            >
              <div className="w-full h-full bg-rvu-black/50 flex items-center justify-center">
                <span className="text-rvu-muted-gray text-sm">
                  {image.alt}
                </span>
              </div>
              {/* In production, replace with: */}
              {/* <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              /> */}
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
