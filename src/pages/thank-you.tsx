import { Btn, Container, Display, Eyebrow, Lead, Section } from '../components/ui'
import { CANONICAL_IDENTITY } from '../data/identity'
import { useSeo } from '../lib/seo'

export default function ThankYou() {
  useSeo({
    title: 'Livrable momentanément indisponible | Hervé Nanfang',
    description: `Le formulaire d’inscription et le téléchargement de ${CANONICAL_IDENTITY.deliverableTitle} sont temporairement suspendus.`,
    path: '/thank-you',
    robots: 'noindex, follow',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Livrable momentanément indisponible',
        description: `Le téléchargement de ${CANONICAL_IDENTITY.deliverableTitle} est temporairement suspendu.`,
      },
    ],
  })

  return (
    <Section tone="dark" className="min-h-[75vh] flex items-center pt-28 pb-20">
      <Container className="max-w-2xl text-center">
        <Eyebrow>Livrable momentanément indisponible</Eyebrow>
        <Display as="h1" size="lg" className="mt-6 text-ivory">
          Téléchargement temporairement suspendu
        </Display>
        <Lead className="mt-6 text-ivory/80">
          {CANONICAL_IDENTITY.deliverableTitle} est momentanément indisponible.
        </Lead>

        <div className="mt-10 rounded-2xl border border-gold/30 bg-ink-2 p-8 shadow-2xl">
          <p className="text-sm text-ivory/65 leading-relaxed">
            Le formulaire d’inscription et le téléchargement seront réactivés lorsque le livrable sera disponible.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Btn to="/" variant="ghost">
              Retour à l’accueil
            </Btn>
            <Btn to="/journal" variant="ghost">
              Découvrir le Journal →
            </Btn>
          </div>
        </div>

        <div className="mt-10 text-xs text-ivory/50">
          <p>Une question ou un projet particulier ? <a href="/contact" className="text-gold underline underline-offset-4">Écrire à Hervé Nanfang</a></p>
        </div>
      </Container>
    </Section>
  )
}
