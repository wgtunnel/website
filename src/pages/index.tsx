import type {ReactNode} from 'react';
import clsx from 'clsx';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Differentiator from '@site/src/components/Differentiator';
import Sponsors from '@site/src/components/Sponsors';
import Heading from '@theme/Heading';
import { useHistory } from '@docusaurus/router';



import styles from './index.module.css';
import OutlinedIconButton from "@site/src/components/buttons/OutlinedIconButton";

function HomepageSponsors() {
    const history = useHistory();
    return (
        <section className={styles.featuresSection}>
            <div className="container">
                <div className="row">
                    <div className="col col--12">
                        <h2 className={styles.subHeader}>Sponsors</h2>
                    </div>
                </div>
                <div className={styles.sponsorsBody}>
                    <p className={styles.sponsorsIntro}>
                        WG Tunnel would not be possible without the sponsors that keep it going. Thank you so much to everyone who supports the project, publicly and privately! ❤️
                    </p>
                    <Sponsors compact />
                    <OutlinedIconButton
                        onClick={() => { history.push('/sponsors'); }}
                        label="Become a sponsor"
                    />
                </div>
            </div>
        </section>
    );
}

function HomepageHeader() {
    const history = useHistory();
    const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
            <OutlinedIconButton
                onClick={() => { history.push('/download'); }}
                label="Download"
                large
            />
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`${siteConfig.title}`}
      description={`${siteConfig.tagline}`}>
      <HomepageHeader />
      <main>
          <Differentiator />
          <section className={styles.featuresSection}>
              <div className="container">
                  <div className="row">
                      <div className="col col--12">
                          <h2 className={styles.subHeader}>Features</h2>
                      </div>
                  </div>
                  <HomepageFeatures />
              </div>
          </section>
          <HomepageSponsors />
      </main>
    </Layout>
  );
}
