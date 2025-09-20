import style from "../../../assets/style/layout/footer.module.css";
import useAxios from "../../../hooks/useAxiosGet";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SubscribeFooter from "./SubscribeFooter";
import { IoLogoYoutube } from "react-icons/io";
import { CgInstagram } from "react-icons/cg";
import { FaFacebook, FaTiktok, FaTwitter, FaPinterest } from "react-icons/fa";
import { domainURL } from "../../../Utils/helper";
import { LazyLoadImage } from "react-lazy-load-image-component";

function Footer({ logoImage, logoWidth = 180, logoHeight = 98 }) {
  const location = useLocation();
  const [t] = useTranslation();
  const [footer] = useAxios("general-setting");
  const footerData = footer?.data?.footer;

  const hideFooter =
    location.pathname === "/Login" ||
    location.pathname === "/Register" ||
    location.pathname === "/Forget-password" ||
    location.pathname.toLocaleLowerCase() === "/privacy-policy" ||
    location.pathname.toLocaleLowerCase() === "/terms-conditions" ||
    location.pathname.toLocaleLowerCase() === "/eula";

  const SocialMediaIcon = ({ type }) => {
    switch (type) {
      case "youtube":
        return <IoLogoYoutube />;
      case "instagram":
        return <CgInstagram />;
      case "facebook":
        return <FaFacebook />;
      case "tiktok":
        return <FaTiktok />;
      case "twitter":
        return <FaTwitter />;
      case "pinterest":
        return <FaPinterest />;
      default:
        return null;
    }
  };

  if (hideFooter) return null;

  return (
    <footer className={style.footer} role="contentinfo">
      <div className={style.footerContainer}>
        <div className={style.footerGrid}>
          <div className={style.firstSection}>

            <div className={style.logoWrap} aria-label="Brand logo">
              <LazyLoadImage
                src={logoImage}
                alt="logo"
                width={logoWidth}
                height={logoHeight}
                className={style.logoImage}
                effect="opacity"
                threshold={100}
                placeholderSrc={`data:image/svg+xml;charset=utf-8,%3Csvg width='${logoWidth}' height='${logoHeight}' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='100%25' height='100%25' fill='%23f5f5f5'/%3E%3C/svg%3E`}
                visibleByDefault={true}
                style={{ width: logoWidth, height: logoHeight }}
              />
            </div>

            <nav className={style.linksDivMobile} aria-label="Footer navigation (mobile)">
              <div className={style.firstLinksDiv}>
                <Link to={`${domainURL}`}>{t("Home")}</Link> |
                <Link to={`${domainURL}/Our-Service`}>{t("Our Services")}</Link> |
                <Link to={`${domainURL}/Blog`}>{t("Blog")}</Link>|
                <Link to={`${domainURL}/User-Guide`}>{t("User Guide")}</Link>
              </div>
              <div className={style.secondLinksDiv}>
                <Link to={`${domainURL}/Contact`}>{t("Contact")}</Link> |
                <Link to={`${domainURL}/About`}>{t("About")}</Link>|
                <Link to={`${domainURL}/Terms-conditions`}>{t("Terms & Condition")}</Link> |
                <Link to={`${domainURL}/Privacy-Policy`}>{t("Privacy & Policy")}</Link>
              </div>
            </nav>

            <div className={style.footerIcon} aria-label="Social profiles">
              {(footerData?.social_media?.length ? footerData.social_media : Array(5).fill({}))
                .slice(0, 6)
                .map((item, index) =>
                  item?.url ? (
                    <Link to={`${domainURL}${item.url}`} target="_blank" key={index} aria-label={item?.type || "social"}>
                      <SocialMediaIcon type={item?.type} />
                    </Link>
                  ) : (
                    <span className={style.iconSkeleton} key={`sk-${index}`} aria-hidden />
                  )
                )}
            </div>

            <div className={style.subscribeParagraph}>
              <p>{footerData?.subscribe || "\u00A0"}</p>
            </div>

            <div className={style.subscribeSlot}>
              <SubscribeFooter />
            </div>
          </div>

          <div className={style.secondSection}>
            <nav className={style.linksDiv} aria-label="Footer navigation (desktop)">
              <div className={style.firstLinksDiv}>
                <Link to={`${domainURL}`}>{t("Home")}</Link> |
                <Link to={`${domainURL}/Our-Service`}>{t("Our Services")}</Link> |
                <Link to={`${domainURL}/Blog`}>{t("Blog")}</Link>|
                <Link to={`${domainURL}/User-Guide`}>{t("User Guide")}</Link>
              </div>
              <div className={style.secondLinksDiv}>
                <Link to={`${domainURL}/Contact`}>{t("Contact")}</Link> |
                <Link to={`${domainURL}/About`}>{t("About")}</Link>|
                <Link to={`${domainURL}/Terms-conditions`}>{t("Terms & Condition")}</Link> |
                <Link to={`${domainURL}/Privacy-Policy`}>{t("Privacy & Policy")}</Link>
              </div>
            </nav>

            <div className={style.copyRightDiv}>
              <p>
                {t("Email")}: {footerData?.email || "\u00A0"}

              </p>
              <p>
                {t("Phone")}: <span className={style.footerNumber}>{footerData?.phone || "\u00A0"}</span>
              </p>
              <p className={style.copyRightParagraph}>{footerData?.Copyright || "\u00A0"}</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;