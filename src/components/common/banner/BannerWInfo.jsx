import { useTranslation } from "react-i18next";
import style from "../../../assets/style/common/bannerWInfo.module.css";
import { Link } from 'react-router-dom';
import ReactHtmlParser from "html-react-parser";
import ButtonThree from "../../Button/ButtonThree";
import { useSelector } from 'react-redux'
import { homeState } from '../../../redux/Home/home';
import { domainURL } from "../../../Utils/helper";
import { LazyLoadImage } from 'react-lazy-load-image-component'
import { useState, useEffect } from 'react';

const BannerSkeleton = ({ isArabic }) => {
  return (
    <div className={style.mainDiv}>
      <div className={style.skeletonHero}></div>
      <div className={style.infoDiv}>
        <div className={`${style.skeletonSquare} ${isArabic ? style.squareAr : ''}`}></div>
        <div className={style.articleDiv}>
          <div className={style.skeletonTitle}></div>
          <div className={style.skeletonDescription}>
            <div className={style.skeletonLine}></div>
            <div className={style.skeletonLine}></div>
            <div className={style.skeletonLineShort}></div>
          </div>
          <div className={`${style.skeletonButton} ${isArabic ? style.btnLinkAr : style.btnLink}`}></div>
        </div>
      </div>
    </div>
  );
};

const BannerWInfo = () => {
  const [t, i18n] = useTranslation();
  const stateHome = useSelector(homeState);
  const [heroImageLoaded, setHeroImageLoaded] = useState(false);
  const [squareImageLoaded, setSquareImageLoaded] = useState(false);

  const heroData = stateHome?.homeData?.hero?.[0];
  const isDataLoaded = heroData && Object.keys(heroData).length > 0;
  const isArabic = i18n.language === 'ar';

  useEffect(() => {
    if (heroData?.media) {
      const img = new Image();
      img.onload = () => setHeroImageLoaded(true);
      img.src = heroData.media;
    }
  }, [heroData?.media]);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setSquareImageLoaded(true);
    img.src = require('../../../assets/Images/common/heroSquare.png');
  }, []);

  if (!isDataLoaded) {
    return <BannerSkeleton isArabic={isArabic} />;
  }

  return (
    <div className={style.mainDiv}>
      <div className={style.heroContainer}>
        <LazyLoadImage
          className={style.hero}
          src={heroData.media}
          alt='Hero'
          width="100%"
          height="750"
          onLoad={() => setHeroImageLoaded(true)}
          placeholder={<div className={style.heroPlaceholder}></div>}
        />
      </div>

      <div className={style.infoDiv}>
        <div className={style.squareContainer}>
          <LazyLoadImage
            className={`${style.square} ${isArabic ? style.squareAr : ''}`}
            src={require('../../../assets/Images/common/heroSquare.png')}
            alt="Square"
            width="100%"
            height="456"
            onLoad={() => setSquareImageLoaded(true)}
            placeholder={<div className={style.squarePlaceholder}></div>}
          />
        </div>

        <div className={style.articleDiv}>
          <h2 className={style.mainTitle} style={{ minHeight: '72px' }}>
            {heroData.title}
          </h2>

          <div className={style.description} style={{ minHeight: '150px' }}>
            {heroData.description && ReactHtmlParser(`${heroData.description}`)}
          </div>

          <div className={style.buttonContainer} style={{ minHeight: '60px' }}>
            <Link className={isArabic ? style.btnLinkAr : style.btnLink} to={`${domainURL}/about`}>
              <ButtonThree>
                {t('Read More')}
              </ButtonThree>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BannerWInfo