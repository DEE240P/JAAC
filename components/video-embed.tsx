"use client"

interface VideoEmbedProps {
  src?: string
  youtubeId?: string
  title?: string
  articleUrl?: string
}

export function VideoEmbed({ 
  src, 
  youtubeId, 
  title = "JAACS Barbershop Video",
  articleUrl = "https://www.tmj4.com/news/local-news/barbershop-offers-free-haircuts-for-back-to-school-kids"
}: VideoEmbedProps) {
  // If YouTube ID is provided, use YouTube embed
  if (youtubeId) {
    return (
      <div className="w-full">
        <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border-2 border-gold/20">
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube.com/embed/${youtubeId}`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            frameBorder="0"
          />
        </div>
        <div className="text-center mt-4">
          <a
            href={articleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-navy transition-colors"
          >
            Watch full story on TMJ4 →
          </a>
        </div>
      </div>
    )
  }

  // If src is provided, use it directly
  if (src) {
    return (
      <div className="w-full">
        <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border-2 border-gold/20">
          <iframe
            className="absolute inset-0 w-full h-full"
            src={src}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            frameBorder="0"
          />
        </div>
        <div className="text-center mt-4">
          <a
            href={articleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-navy transition-colors"
          >
            Watch full story on TMJ4 →
          </a>
        </div>
      </div>
    )
  }

  // Fallback: link to article
  return (
    <div className="w-full">
      <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border-2 border-gold/20 bg-gradient-to-br from-navy/10 to-navy/5 flex items-center justify-center">
        <div className="text-center p-8">
          <p className="text-lg text-muted-foreground mb-4">
            Video embed will appear here
          </p>
          <a
            href={articleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-navy hover:text-gold transition-colors font-semibold"
          >
            Watch video on TMJ4 →
          </a>
        </div>
      </div>
    </div>
  )
}

