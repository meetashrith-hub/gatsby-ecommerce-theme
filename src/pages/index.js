import * as React from 'react';

import AttributeGrid from '../components/AttributeGrid';
import Container from '../components/Container';
import Hero from '../components/Hero';
import BlogPreviewGrid from '../components/BlogPreviewGrid';
import Highlight from '../components/Highlight';
import Layout from '../components/Layout/Layout';
import ProductCollectionGrid from '../components/ProductCollectionGrid';
import ProductCardGrid from '../components/ProductCardGrid';
import Quote from '../components/Quote';
import Title from '../components/Title';

import { generateMockBlogData, generateMockProductData } from '../helpers/mock';

import * as styles from './index.module.css';
import { Link, navigate } from 'gatsby';
import { toOptimizedImage } from '../helpers/general';

const IndexPage = () => {
  const [activeFlip, setActiveFlip] = React.useState(null);

  // const newArrivals = generateMockProductData(3, 'shirt');
  // const blogData = generateMockBlogData(3);

  const goToShop = () => {
    navigate('/shop');
  };

  return (
    <Layout disablePaddingBottom>

      {/* Scrolling Images Section */}
      <div className={styles.scrollingImageSection}>
        <div className={styles.scrollingImageTrack}>
          {/* First set */}
          <div className={styles.scrollingImageItem}>
            <img src={toOptimizedImage('/Eye1.jpeg')} alt="social 1" />
            <div className={styles.imageText}>Eye Care</div>
          </div>
          <div className={styles.scrollingImageItem}>
            <img src={toOptimizedImage('/Dental1.jpeg')} alt="social 2" />
            <div className={styles.imageText}>Dental</div>
          </div>
          <div className={styles.scrollingImageItem}>
            <img src={toOptimizedImage('/Health1.jpeg')} alt="social 3" />
            <div className={styles.imageText}>Body-Checkup</div>
            </div>
                <div className={styles.scrollingImageItem}>
            <img src={toOptimizedImage('/Eye1.jpeg')} alt="social 1" />
            <div className={styles.imageText}>Eye Care</div>
          </div>
          <div className={styles.scrollingImageItem}>
            <img src={toOptimizedImage('/Dental1.jpeg')} alt="social 2" />
            <div className={styles.imageText}>Dental</div>
          </div>
          <div className={styles.scrollingImageItem}>
            <img src={toOptimizedImage('/Health1.jpeg')} alt="social 3" />
            <div className={styles.imageText}>Body-Checkup</div>
            </div>
        </div>
        
      </div>
<div className="w-full flex justify-center p-4">
      {/* The 'Surgical Container': 
         - Mobile: 90% width so the eye/health icons are clear.
         - Web (md and up): 30% width to stay professional and aligned.
      */}
      <div className="w-[90%] md:w-[30%] transition-all duration-300 ease-in-out">
        <Hero
             image={'/Vision2.jpg'}
          /* Force-applying styles via the style prop to bypass 
             any internal component 'silos' 
          */
        />
      </div>
    </div>
      {/* Hero Container */}
      {/* <Hero
        className="w-full max-w-xs md:max-w-sm lg:max-w-[40%] h-auto rounded-lg shadow-xl"
        image={'/Health1.jpeg'}
        //title={'Essentials for a cold winter'}
        //subtitle={'Discover Autumn Winter 2021'}
        //ctaText={'shop now'}
        ctaAction={goToShop}
      /> */}

      {/* Flip Widgets Section */}
      <div className={styles.flipWidgetSection}>
        <FlipCard
          key={1}
          front="Eye Screening"
          isFlipped={activeFlip === 1}
          onToggle={() => setActiveFlip(activeFlip === 1 ? null : 1)}
          back={
            <>
              <div>• Vision test</div>
              <div>• Computer vision syndrome check</div>
            </>
          }
        />
        <FlipCard
          key={2}
          front="Dental Screening"
          isFlipped={activeFlip === 2}
          onToggle={() => setActiveFlip(activeFlip === 2 ? null : 2)}
          back={
            <>
              <div>• Oral health examination</div>
              <div>• Gum and cavity check</div>
            </>
          }
        />
        <FlipCard
          key={3}
          front="Basic Health Screening"
          isFlipped={activeFlip === 3}
          onToggle={() => setActiveFlip(activeFlip === 3 ? null : 3)}
          back={
            <>
              <div>• Blood sugar screening</div>
              <div>• BMI measurement</div>
              <div>• General health consultation</div>
            </>
          }
        />
      </div>

    </Layout>
  );
}

function FlipCard({ front, back, isFlipped, onToggle }) {
  return (
    <div
      className={isFlipped ? styles.flipCard + ' ' + styles.flipped : styles.flipCard}
      onClick={onToggle}
      tabIndex={0}
      role="button"
      aria-pressed={isFlipped}
    >
      <div className={styles.flipCardInner}>
        <div className={styles.flipCardFront}>{front}</div>
        <div className={styles.flipCardBack}>{back}</div>
      </div>
    </div>
  );
}

export default IndexPage;
