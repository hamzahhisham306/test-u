import React, { useEffect, useState } from "react";
import style from "../../../assets/style/homePage/tryApp.module.css";
import { useTranslation } from "react-i18next";
import { useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import ReactHtmlParser from "html-react-parser";
import { homeState } from '../../../redux/Home/home';
import { useSelector } from 'react-redux';
import { FaGooglePlay } from "react-icons/fa";
import { IoLogoApple } from "react-icons/io";
import ConeAdsens from "../../Adsens/ConeAdsens";

function TryAppSkeleton({ isArabic }) {
  return (
    <div className={style.tryAppMainContainer}>
      <div className={`${style.skeletonContainer} ${isArabic ? style.rtl : style.ltr}`}>
        <div className={style.skeletonContent}>
          <div className={`${style.skeletonTitle} ${style.animate}`}></div>
          
          <div className={style.skeletonParagraph}>
            <div className={`${style.skeletonLine} ${style.animate}`}></div>
            <div className={`${style.skeletonLine} ${style.animate}`}></div>
            <div className={`${style.skeletonLineShort} ${style.animate}`}></div>
          </div>
          
          <div className={style.skeletonButtons}>
            <div className={`${style.skeletonButton} ${style.animate}`}></div>
            <div className={`${style.skeletonButton} ${style.animate}`}></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TryApp() {
  const stateHome = useSelector(homeState);
  const homeStateTry = stateHome?.homeData?.try_app;
  const { i18n } = useTranslation();
  const control = useAnimation();
  const [inView] = useInView();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const isDataLoaded = homeStateTry && Object.keys(homeStateTry).length > 0;
  const isArabic = i18n.language === "ar";

  useEffect(() => {
    if (inView) {
      control.start("visible");
    } else {
      control.start("hidden");
    }
  }, [control, inView]);

  useEffect(() => {
    if (homeStateTry?.image) {
      const img = new Image();
      img.onload = () => setImageLoaded(true);
      img.onerror = () => setImageError(true);
      img.src = homeStateTry.image;
    }
  }, [homeStateTry?.image]);

  if (!isDataLoaded) {
    return <TryAppSkeleton isArabic={isArabic} />;
  }

  const backgroundStyle = {
    backgroundImage: imageLoaded && !imageError ? `url(${homeStateTry.image})` : 'none',
    backgroundColor: !imageLoaded || imageError ? 'var(--secondary-bg-color, #f5f5f5)' : 'transparent'
  };

  return (
    <>
      <div 
        style={backgroundStyle}
        className={`${style.tryAppMainContainer} ${imageLoaded ? style.imageLoaded : style.imageLoading}`}
      >
        <div className={isArabic ? style.tryAppContainerAr : style.tryAppContainer}>
          <div className={isArabic ? style.tryAppSubDivAr : style.tryAppSubDiv}>
            <div className={style.tryAppInfo}>
              <div className={style.tryAppInfoTitle}>
                <h3 
                  className={isArabic ? style.titleArTry : ""}
                  style={{ minHeight: '60px' }} 
                >
                  {homeStateTry?.title || ''}
                </h3>
              </div>

              <div className={style.tryAppBtnDiv}>
                <div 
                  className={style.tryAppParagraph}
                  style={{ minHeight: '80px' }} 
                >
                  {homeStateTry?.web_description && ReactHtmlParser(homeStateTry.web_description)}
                </div>

                <div className={style.BtnDiv} style={{ minHeight: '90px' }}>
                  <a 
                    href={homeStateTry?.android?.link} 
                    target="_blank" 
                    rel="noreferrer"
                    className={style.storeLink}
                  >
                    <div className={style.googlePlayContainer}>
                      <div className={style.googlePlayDiv}>
                        <FaGooglePlay className={style.appIcon} aria-hidden="true" />
                        <p className={isArabic ? style.googleTryAr : ""}>
                          Available on the Google Play
                        </p>
                      </div>
                    </div>
                  </a>

                  <a 
                    className={`${style.appleContainer} ${style.storeLink}`}
                    href={homeStateTry?.ios?.link} 
                    target="_blank" 
                    rel="noreferrer"
                  >
                    <div className={style.playStoreContainer}>
                      <div className={style.playStoreDiv}>
                        <IoLogoApple className={style.appIcon} aria-hidden="true" />
                        <p className={isArabic ? style.playStoreAr : ""}>
                          Available on the App Store
                        </p>
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className={style.adContainer}>
        <ConeAdsens />
      </div>
    </>
  );
}

export default TryApp;