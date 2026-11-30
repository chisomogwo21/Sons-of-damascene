import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { settings } from '../content/settings'

interface LegalSection {
  heading: string
  body: string
}

export default function Privacy() {
  const { t } = useTranslation()
  const sections = t('legal.privacy.sections', { returnObjects: true }) as LegalSection[]
  const email = settings.contact_email || 'hello@sonsofdamascene.com'
  const phone = settings.contact_phone || '+250 783 710 430'
  const address = settings.address || 'KG 12 Ave, Kigali, Rwanda'

  return (
    <>
      <SEO title={t('seo.privacy_title')} description={t('seo.privacy_desc')} canonical="/privacy" />
      <div className="pt-[112px] md:pt-[128px]">
        <section className="section-gap">
          <div className="content-max max-w-3xl">
            <p className="text-xs text-[#8a7060] uppercase tracking-widest mb-3">
              {t('legal.label')}
            </p>
            <h1 className="section-heading font-display mb-3">
              {t('legal.privacy.heading')}
            </h1>
            <p className="text-xs text-[#8a7060] mb-8">
              {t('legal.privacy.updated')}
            </p>
            <p className="text-[#5c4434] leading-relaxed mb-10">
              {t('legal.privacy.intro')}
            </p>

            <div className="divide-y divide-[#E6DFCF] border-y border-[#E6DFCF]">
              {Array.isArray(sections) &&
                sections.map((sec, idx) => (
                  <div key={idx} className="py-6">
                    <h2 className="text-base font-normal text-[#3B2418] mb-2">
                      {sec.heading}
                    </h2>
                    <p className="text-sm text-[#5c4434] leading-relaxed">{sec.body}</p>
                  </div>
                ))}
            </div>

            <div className="mt-10 pt-6 border-t border-[#E6DFCF] text-sm text-[#5c4434] space-y-1">
              <p className="text-[#3B2418]">{t('legal.contact_title')}</p>
              <p>
                Sons of Damascene — {address}
              </p>
              <p>
                <a href={`mailto:${email}`} className="underline underline-offset-4 hover:text-[#D9541E]">
                  {email}
                </a>{' '}
                · {phone}
              </p>
              <p className="pt-4">
                <Link to="/terms" className="underline underline-offset-4 hover:text-[#D9541E]">
                  {t('footer.terms')}
                </Link>
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

