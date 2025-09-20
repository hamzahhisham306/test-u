import { useTranslation } from "react-i18next";
import style from '../../assets/style/advertusments.module.css';
import { useLocation } from 'react-router-dom'
import { useEffect, useState } from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import Glyphs from '../../assets/Images/logoGlyphs.png';
import { useSelector } from 'react-redux';
import { homeState } from '../../redux/Home/home';

const AdvertusmentsSkeleton = ({ isArabic }) => {
    return (
        <div className={`${style.adverContainer} ${isArabic ? style.rtl : style.ltr}`}>
            <div className={style.contentWrapper}>
                <div className={style.brandSection}>
                    <div className={style.skeletonLogo}></div>
                    <div className={style.skeletonText}>
                        <div className={style.skeletonLine}></div>
                    </div>
                </div>
                
                <div className={style.appSection}>
                    <div className={style.skeletonText}>
                        <div className={style.skeletonLine}></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

function Advertusments() {
    const stateHome = useSelector(homeState);
    const homeStateTry = stateHome?.homeData?.try_app;
    const [t, i18n] = useTranslation();
    const location = useLocation();
    const [adverShow, setAdverShow] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);
    const [isInitialized, setIsInitialized] = useState(false);
    
    const isArabic = i18n.language === 'ar';
    const isDataLoaded = homeStateTry && Object.keys(homeStateTry).length > 0;
    
    useEffect(() => {
        const isHomePage = location.pathname === "/" || location.pathname === "/home";
        setAdverShow(isHomePage);
        setIsInitialized(true);
    }, [location]);

    useEffect(() => {
        const img = new Image();
        img.onload = () => setImageLoaded(true);
        img.src = Glyphs;
    }, []);
    
    if (!isInitialized) {
        return <div className={style.adverContainer} style={{ minHeight: '60px' }}></div>;
    }

    if (!adverShow) {
        return null;
    }

    if (!isDataLoaded) {
        return <AdvertusmentsSkeleton isArabic={isArabic} />;
    }
    
    return (
        <div className={`${style.adverContainer} ${isArabic ? style.rtl : style.ltr}`}>
            <div className={style.contentWrapper}>
                <div className={style.brandSection}>
                    <div className={style.logoContainer}>
                        <LazyLoadImage 
                            src={Glyphs} 
                            alt="Glyphs Marketing Logo" 
                            className={style.logoGlyphs}
                            width="40"
                            height="32"
                            onLoad={() => setImageLoaded(true)}
                            placeholder={<div className={style.logoPlaceholder}></div>}
                        />
                    </div>
                    <div className={style.brandText}>
                        {t("For More Services Visit Our website")}: {" "}
                        <a 
                            href="https://glyphsmarketing.com" 
                            target="_blank" 
                            rel="noreferrer"
                            className={style.brandLink}
                        >
                            {t("Visit")}
                        </a>
                    </div>
                </div>
                
                <div className={style.appSection}>
                    <div className={style.appText}>
                        {t("Download Our App in")} {" "}
                        <a 
                            href={homeStateTry?.ios?.link || '#'} 
                            target="_blank" 
                            rel="noreferrer"
                            className={style.appLink}
                        > 
                            iOS
                        </a>
                        <span className={style.separator}>{t("or")}</span>
                        <a 
                            rel="noreferrer" 
                            target="_blank" 
                            href={homeStateTry?.android?.link || '#'}
                            className={style.appLink}
                        >
                            Android
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Advertusments;