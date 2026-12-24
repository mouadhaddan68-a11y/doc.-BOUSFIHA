const cases = [
  {
    title: 'Taches pigmentaires',
    note: 'Traitement combiné.',
    image: '/avant-apres-taches.jpg',
  },
  {
    title: 'Rosacée',
    note: 'Traitement au laser Harmony XL Pro (Dye-VL).',
    image: '/avant-apres-rosacee.jpg',
    video: '/avant-apres-rosacee.mp4',
  },
  {
    title: 'Détatouage laser des bras',
    note: 'Exemple de traitement par laser.',
    image: '/detatouage-laser-bras.jpg',
    video: '/detatouage-laser-bras.mp4',
  },
];

export function BeforeAfterGallery() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-start">
      {cases.map((c) => (
        <figure key={c.title} className="bg-[#FCFBF9] rounded-2xl border border-[#14202b]/10 overflow-hidden">
          {c.video ? (
            <video
              src={c.video}
              poster={c.image}
              controls
              playsInline
              preload="metadata"
              className="w-full aspect-video object-cover"
            />
          ) : (
            <img src={c.image} alt={`${c.title} : avant et après`} loading="lazy" className="w-full h-auto" />
          )}
          <figcaption className="p-5">
            <h3 className="font-serif text-xl font-semibold text-[#14202b]">{c.title}</h3>
            <p className="text-sm text-[#14202b]/75">{c.note}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
