import { ArtSvg } from '../ArtSvg';
import { SafeLink } from '../SafeLink';
import { HeroArtwork } from './HeroArtwork';
import { Arrow, BookIcon, LotusRule, PenIcon } from './Ornament';

/**
 * First screen: copy on a parchment ground at the left, the live quill scene at the right.
 * Copy is from the approved homepage brief; the submit button follows the form's open state (D-03).
 */
export function HomeHero({ submitOpen }: { submitOpen: boolean }) {
  return (
    <section className="hero" aria-labelledby="hero-h">
      <HeroArtwork
        back={<ArtSvg file="hero-back.svg" scope="hb" className="hero-layer" slice />}
        front={<ArtSvg file="hero-front.svg" scope="hf" className="hero-layer" slice />}
        feather={<ArtSvg file="hero-quill.svg" scope="hq" />}
        neck={<ArtSvg file="hero-inkneck.svg" scope="hn" />}
      />
      <ArtSvg file="leaves-top.svg" scope="lt" className="hero-leaves uj-leaves uj-leaves-top" />
      <ArtSvg file="leaves-low.svg" scope="ll" className="hero-leaves hero-leaves-low uj-leaves uj-leaves-low" />

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">हिंदी साहित्य की समकालीन डिजिटल पत्रिका</p>
          <div className="hero-title">
            <h1 id="hero-h">शब्दलोक</h1>
            <svg className="hero-swash" viewBox="0 0 640 70" aria-hidden="true">
              <defs>
                <linearGradient id="heroSwash" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" className="swash-1" />
                  <stop offset=".35" className="swash-2" />
                  <stop offset=".75" className="swash-3" />
                  <stop offset="1" className="swash-4" />
                </linearGradient>
              </defs>
              <path d="M4 44 C120 78 330 70 636 4 C350 62 140 68 4 48Z" fill="url(#heroSwash)" />
            </svg>
          </div>
          <LotusRule width={420} />
          <p className="hero-lead">
            विचार, संवेदना और सृजन की वह साहित्यिक जगह, जहाँ हर रचनाकार को अपनी बात कहने का स्वतंत्र और सम्मानजनक मंच मिलता है।
          </p>
          <div className="hero-ctas">
            <SafeLink className="cta-btn cta-primary" href="/e-patrika">
              <BookIcon /> ई-पत्रिका पढ़ें <Arrow />
            </SafeLink>
            {submitOpen && (
              <SafeLink className="cta-btn cta-outline" href="/rachna-bhejein">
                <PenIcon /> अपनी रचना भेजें <Arrow />
              </SafeLink>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
