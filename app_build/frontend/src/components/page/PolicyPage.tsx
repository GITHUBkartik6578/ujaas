import Link from 'next/link';
import { apiOrNull } from '@/lib/api';
import { Arrow, PenIcon } from '../home/Ornament';
import { InviteBand, SectionHead } from './Blocks';
import { GoldBand, PageHero } from './PageHero';

type PolicyKey = 'privacy' | 'terms' | 'copyright';

const POLICIES: Record<PolicyKey, { title: string; href: string; text: string }> = {
  privacy: { title: 'गोपनीयता नीति', href: '/niti/gopniyata', text: 'हम आपकी जानकारी कैसे लेते, उपयोग करते और सुरक्षित रखते हैं।' },
  terms: { title: 'उपयोग की शर्तें', href: '/niti/upyog-ki-sharten', text: 'शब्दलोक की साइट और उसकी सामग्री के उपयोग के नियम।' },
  copyright: { title: 'कॉपीराइट एवं प्रकाशन नीति', href: '/niti/copyright-aur-rachna-niti', text: 'रचनाओं के अधिकार, मौलिकता और प्रकाशन की शर्तें।' },
};

/** The date the policy text was last changed; update it together with the text in content/pages.ts. */
const UPDATED = '११ दिसंबर २०२६';

interface Props {
  policy: PolicyKey;
  /** Short id prefix for headings and section anchors (pv, tm, cp). */
  prefix: string;
  eyebrow: string;
  lead: string;
  /** The thing the text is: नीति or शर्तें (used in the button and the draft note). */
  noun: 'नीति' | 'शर्तें';
  paragraphs: readonly string[];
  closing: string;
  submitOpen: boolean;
}

/**
 * The three policy pages: a compact hero, a draft notice, the text as short paragraphs and links to the other
 * policies. The official e-mail is the one in the site settings; until the owner enters it, readers are sent to
 * the contact page.
 */
export async function PolicyPage({ policy, prefix, eyebrow, lead, noun, paragraphs, closing, submitOpen }: Props) {
  const p = POLICIES[policy];
  const settings = await apiOrNull<Record<string, string>>('/settings/public').catch(() => null);
  const email = settings?.contact_email;
  return (
    <>
      <div className="pol-hero">
        <PageHero
          art={policy} id={`${prefix}-h1`} size="sm" title={p.title} eyebrow={eyebrow} lead={lead}
          crumbs={[{ label: 'मुख्य पृष्ठ', href: '/' }, { label: 'नीतियाँ' }, { label: p.title }]}
          meta={[`अंतिम अद्यतन: ${UPDATED}`]}
        >
          <div className="ph-ctas">
            <a className="cta-btn cta-primary" href={`#${prefix}-text`}>{noun === 'शर्तें' ? 'शर्तें पढ़ें' : 'नीति पढ़ें'} <Arrow /></a>
            <Link className="cta-btn cta-outline" href="/sampark">हमसे संपर्क करें</Link>
          </div>
        </PageHero>
      </div>
      <GoldBand />

      <section id={`${prefix}-text`} className="pg-sec-tight" aria-label={`${p.title} का पाठ`}>
        <div className="pg-wrap pol-wrap">
          <p className="pg-note" role="note">
            <span><strong>प्रारूप:</strong> {noun === 'शर्तें' ? 'ये शर्तें प्रारूप रूप में हैं।' : 'यह नीति प्रारूप रूप में है।'} अंतिम पाठ कानूनी समीक्षा के बाद प्रकाशित होगा।</span>
          </p>
          <article className="pg-sheet pg-policy-body">
            {paragraphs.map((text) => <p key={text}>{text}</p>)}
            <p className="pol-contact">
              {email
                ? <>ई-मेल: <a href={`mailto:${email}`}>{email}</a></>
                : <>आधिकारिक ई-मेल शीघ्र उपलब्ध होगा; तब तक <Link href="/sampark">संपर्क पृष्ठ</Link> से लिखें।</>}
            </p>
            <p className="pol-closing">{closing}</p>
          </article>
        </div>
      </section>

      {policy === 'copyright' && submitOpen && (
        <InviteBand id={`${prefix}-ready`} title="अपनी रचना भेजने के लिए तैयार?" text="अपनी मौलिक रचना भेजिए। हर रचना संपादकीय समीक्षा के बाद ही प्रकाशित होती है, और उसका कॉपीराइट आपके पास सुरक्षित रहता है।">
          <Link className="cta-btn cta-light" href="/rachna-bhejein"><PenIcon /> रचना भेजें</Link>
        </InviteBand>
      )}

      <section className="pg-sec pg-tint" aria-labelledby={`${prefix}-rel`}>
        <div className="pg-wrap">
          <SectionHead kicker="नीतियाँ" title="अन्य नीतियाँ भी पढ़ें" id={`${prefix}-rel`} />
          <div className="pg-grid cols-3">
            {(Object.keys(POLICIES) as PolicyKey[]).map((k) => {
              const r = POLICIES[k];
              const here = k === policy;
              return (
                <Link key={k} className="pg-card pg-rel" href={r.href} aria-current={here ? 'page' : undefined}>
                  <span className="pg-rel-top"><span className="pg-rel-title">{r.title}</span><span className={here ? 'pg-tag pg-tag-wine' : 'pg-tag'}>{here ? 'आप यहाँ हैं' : 'नीति'}</span></span>
                  <span className="pg-rel-text">{r.text}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
