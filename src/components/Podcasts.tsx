import podcastsData from '../data/podcasts.json'
import type { Podcast } from '../types'

const podcasts = podcastsData as Podcast[]

function PodcastCard({ podcast }: { podcast: Podcast }) {
  return (
    <article aria-label={podcast.title} className="rounded-2xl border border-lavender/20 bg-night-card p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wide text-mint uppercase">
            {podcast.source}
            {podcast.duration && ` · ${podcast.duration}`}
          </p>
          <h3 className="font-display mt-1 text-lg font-bold text-slate-50">{podcast.title}</h3>
          {podcast.description && <p className="mt-1 text-sm text-slate-300">{podcast.description}</p>}
        </div>
        {!podcast.embedUrl && (
          <a
            href={podcast.url}
            target="_blank"
            rel="noreferrer"
            className="font-display min-h-10 shrink-0 rounded-full border border-lavender/30 bg-night px-4 py-2 text-sm font-semibold text-lavender hover:bg-lavender/10 focus-visible:outline-2 focus-visible:outline-lavender"
          >
            🎧 Listen
          </a>
        )}
      </div>

      {podcast.embedUrl && (
        <div className="mt-4 overflow-hidden rounded-xl border border-white/5">
          <iframe
            src={podcast.embedUrl}
            title={podcast.title}
            className="aspect-video w-full"
            allow="autoplay; encrypted-media"
            loading="lazy"
          />
        </div>
      )}
    </article>
  )
}

export function Podcasts() {
  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-lavender/20 bg-night-card p-4 sm:p-5">
        <h2 className="font-display text-xl font-bold text-slate-50">Podcasts</h2>
        <p className="mt-1 text-sm text-slate-300">
          AI-generated audio deep dives on system design topics, made with tools like NotebookLM.
        </p>
      </section>

      {podcasts.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-white/10 bg-night-card/40 px-6 py-12 text-center">
          <p className="font-display text-lg text-slate-200">No podcasts yet 🎙️</p>
          <p className="mt-1 text-sm text-slate-400">Check back once the first one is added.</p>
        </section>
      ) : (
        podcasts.map((podcast) => <PodcastCard key={podcast.id} podcast={podcast} />)
      )}
    </div>
  )
}
