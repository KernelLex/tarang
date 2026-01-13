import PageShell from '@/components/PageShell'
import Section from '@/components/Section'

// Placeholder images - replace with actual images
const galleryImages = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  src: `https://via.placeholder.com/400x300/233031/D7AC54?text=Gallery+${i + 1}`,
  alt: `Gallery image ${i + 1} from RVU Fest`,
  category: ['Cultural', 'Technical', 'Sports', 'Arts'][i % 4],
}))

export default function GalleryPage() {
  return (
    <PageShell
      title="Gallery"
      description="Relive the moments from RVU Fest - capturing the spirit of celebration, innovation, and excellence"
    >
      <Section className="py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="relative aspect-[4/3] overflow-hidden rounded-lg border border-rvu-gold/20 hover:border-rvu-gold/40 transition-all group cursor-pointer"
            >
              <div className="w-full h-full bg-rvu-navy/50 flex flex-col items-center justify-center p-4">
                <div className="text-center mb-2">
                  <span className="text-xs text-rvu-muted-gold uppercase tracking-wide">
                    {image.category}
                  </span>
                </div>
                <span className="text-rvu-muted-gray text-sm text-center">{image.alt}</span>
              </div>
              {/* In production, replace with: */}
              {/* <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              /> */}
              {/* Optional: Add overlay on hover */}
              <div className="absolute inset-0 bg-rvu-black/0 group-hover:bg-rvu-black/20 transition-colors"></div>
            </div>
          ))}
        </div>

        {/* Load More Placeholder */}
        <div className="mt-12 text-center">
          <p className="text-rvu-muted-gray text-sm">
            More photos will be added after the event. Check back soon!
          </p>
        </div>
      </Section>
    </PageShell>
  )
}
