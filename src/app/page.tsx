import Image from 'next/image'
import styles from './page.module.css'

const eventUrl = 'https://luma.com/0pvwewwb'
const venueUrl =
  'https://www.google.com/maps/search/?api=1&query=Microsoft+Philippines+One+Ayala+West+Tower'

export default function Home() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <a
          className={styles.brand}
          href="#top"
          aria-label="MSC Intramuros home"
        >
          <span className={styles.brandMark}>MSC</span>
          <span className={styles.brandName}>
            Microsoft Student Community
            <span>Intramuros</span>
          </span>
        </a>
        <a className={styles.headerLink} href="#venue">
          Event details <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className={styles.hero} id="top">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>
            <span className={styles.statusDot} />
            MSC · INTRAMUROS
          </p>
          <h1>
            Interconnect
            <span>General Assembly 2026</span>
          </h1>
          <p className={styles.intro}>
            A gathering of the MSC Intramuros community to connect, share ideas,
            and look toward what we can create together.
          </p>

          <div className={styles.dateBlock}>
            <span className={styles.dateIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <rect x="3.5" y="5.5" width="17" height="15" rx="2" />
                <path d="M7.5 3.5v4M16.5 3.5v4M3.5 10h17" />
                <path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" />
              </svg>
            </span>
            <span>
              <span className={styles.dateLabel}>Save the date</span>
              <strong>December 14, 2026</strong>
            </span>
          </div>

          <a
            className={styles.primaryButton}
            href={eventUrl}
            target="_blank"
            rel="noreferrer"
          >
            Register on Luma <span aria-hidden="true">↗</span>
          </a>
          <p className={styles.approvalNote}>
            Registration is subject to host approval.
          </p>
        </div>

        <figure className={styles.artwork}>
          <Image
            src="/msc-general-assembly-2026.png"
            alt="General Assembly poster with a glowing star against a blue, starry sky"
            fill
            priority
            sizes="(max-width: 760px) 100vw, 48vw"
            className={styles.poster}
          />
          <figcaption className={styles.artworkCaption}>
            <span>One community</span>
            <span className={styles.captionLine} />
            <span>Connected by possibility</span>
          </figcaption>
        </figure>
      </section>

      <section className={styles.details} id="venue" aria-label="Event details">
        <div className={styles.detailItem}>
          <span className={styles.detailLabel}>When</span>
          <strong>December 14, 2026</strong>
          <span>Monday</span>
        </div>
        <div className={styles.detailItem}>
          <span className={styles.detailLabel}>Where</span>
          <strong>Microsoft Philippines, Inc.</strong>
          <span>One Ayala West Tower · Makati City</span>
        </div>
        <div className={styles.detailItem}>
          <span className={styles.detailLabel}>Hosted by</span>
          <strong>MSC-Intramuros Events</strong>
          <span>Microsoft Student Community - Intramuros</span>
        </div>
      </section>

      <section className={styles.partners} aria-labelledby="partners-title">
        <div className={styles.partnersHeading}>
          <p className={styles.eyebrow}>OUR PARTNERS</p>
          <h2 id="partners-title">Building together.</h2>
        </div>
        <div className={styles.partnerGrid}>
          <article className={styles.partnerCard}>
            <div className={styles.partnerLogo}>
              <Image
                src="/microsoft-azure-community-philippines.png"
                alt="Microsoft Azure Community Philippines"
                width={1024}
                height={1024}
              />
            </div>
            <h3>Microsoft Azure Community Philippines</h3>
          </article>
          <article className={styles.partnerCard}>
            <div className={styles.partnerLogo}>
              <Image
                src="/microsoft.png"
                alt="Microsoft"
                width={960}
                height={960}
              />
            </div>
            <h3>Microsoft</h3>
          </article>
          <article className={styles.partnerCard}>
            <div className={styles.partnerLogo}>
              <Image
                src="/microsoft-student-community-philippines.png"
                alt="Microsoft Student Community Philippines"
                width={2000}
                height={2000}
              />
            </div>
            <h3>Microsoft Student Community Philippines</h3>
          </article>
        </div>
      </section>

      <section className={styles.venue}>
        <div>
          <p className={styles.eyebrow}>MEET US THERE</p>
          <h2>See you at One Ayala.</h2>
          <p>
            11F, One Ayala West Tower, Ayala Avenue, corner EDSA, Makati City,
            Metro Manila, Philippines.
          </p>
        </div>
        <a
          className={styles.mapLink}
          href={venueUrl}
          target="_blank"
          rel="noreferrer"
        >
          Get directions <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer className={styles.footer}>
        <span>MSC · INTRAMUROS</span>
        <a href={eventUrl} target="_blank" rel="noreferrer">
          Questions or registration? Visit the Luma event page{' '}
          <span aria-hidden="true">↗</span>
        </a>
      </footer>
    </main>
  )
}
