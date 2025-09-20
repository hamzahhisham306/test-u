import { React, useState, useRef } from "react";
import style from "../../assets/style/ourService.module.css";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import ResponiveSlider from "../Slider/ResponiveSlider";
import { LazyLoadImage } from 'react-lazy-load-image-component';
import { domainURL } from "../../Utils/helper";
function OurWebsite({ ourWebsiteData }) {
  const [t, i18n] = useTranslation();
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage, setPostsPerPage] = useState(3);
  const lastPostIndex = currentPage * postsPerPage;
  const firstPostIndex = lastPostIndex - postsPerPage;
  const currentPosts = ourWebsiteData?.slice(firstPostIndex, lastPostIndex);
  const placesToVisitId = useRef(null);

  const handleChangePage = () => {
    window.scrollTo(0, 0);
  };

  const renderCardContent = (item, index) => (
    <div key={`card-${item?.id || index}`} className={style.enhancedCard}>
      <a href={`${domainURL}${item?.link}`} target="_blank" rel="noopener noreferrer" onClick={handleChangePage}>
        <div className={style.enhancedCardImageDiv}>
          <LazyLoadImage 
            src={item.image} 
            alt={item?.title || "Card Image"}
            className={style.enhancedCardImage}
            effect="blur"
            loading="lazy"
          />
          <div className={style.enhancedCardOverlay}>
            <div className={style.enhancedCardOverlayContent}>
              <span className={style.enhancedVisitText}>{t("visit")}</span>
            </div>
          </div>
        </div>
        <div className={style.enhancedCardContent}>
          <h5 className={style.enhancedCardTitle}>{item?.title}</h5>
          <div className={style.enhancedCardFooter}>
            <Link
              key={`link-${item.id || index}`}
              to={`${domainURL}${item?.link}`}
              onClick={handleChangePage}
              target="_blank"
              rel="noopener noreferrer"
              className={style.enhancedVisitLink}
            >
              <div className={style.enhancedVisitButton}>
                <span>{t("visit")}</span>
                <svg className={style.enhancedVisitIcon} viewBox="0 0 24 24" fill="currentColor">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            </Link>
          </div>
        </div>
      </a>
    </div>
  );

  return (
    <>
      <div className={style.enhancedSectionHeader}>
        <h2 ref={placesToVisitId} className={style.enhancedTitle}>
          {t("Discover Other States")}
        </h2>
        <div className={style.enhancedTitleUnderline}></div>
      </div>
      
      <div className={style.enhancedSectionContainer}>
        <div className={style.enhancedContentWrapper}>
          {currentPosts && currentPosts.length > 0 ? (
            <>
              <div className={style.enhancedCardsGrid}>
                {currentPosts.map((item, index) => renderCardContent(item, index))}
              </div>
              
              <div className={style.enhancedSliderContainer}>
                <ResponiveSlider>
                  {currentPosts.map((item, index) => renderCardContent(item, index))}
                </ResponiveSlider>
              </div>
            </>
          ) : (
            <div className={style.enhancedNoContent}>
              <p>No content available</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default OurWebsite;