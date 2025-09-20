// src/pages/AboutPage.jsx
import { useEffect, lazy, Suspense } from "react";
import style from "../assets/style/about/about.module.css";
import { Helmet } from "react-helmet";
import { useDispatch, useSelector } from "react-redux";
import { aboutState } from "../redux/About/about";
import { fetchAbout } from "../redux/About/about";
const AboutImage = lazy(() => import("../components/aboutUs/AboutImage"));
const AboutParagraph = lazy(() => import("../components/aboutUs/AboutParagraph"));
const DiscoverService = lazy(() => import("../components/common/DiscoverService"));
const EasySearch = lazy(() => import("../components/aboutUs/EasySearch"));
const UserAnalytics = lazy(() => import("../components/aboutUs/UserAnalytics"));
const HeroBanner = lazy(() => import("../components/common/banner/HeroBanner"));

function AboutPage() {
  const dispatch = useDispatch();
  const { aboutData, status } = useSelector(aboutState);

  useEffect(() => {
    if (!aboutData && status === "idle") dispatch(fetchAbout());
  }, [aboutData, status, dispatch]);

  return (
    <>
      <Helmet>
        <title>{aboutData?.slider?.[0]?.title}</title>
        {aboutData?.about?.map((item, idx) => <meta key={idx} name="description" content={item?.description} />)}
      </Helmet>
      <Suspense fallback={<p>Loading....</p>}>
        <HeroBanner data={aboutData?.slider} />
        <div className={style.aboutUsMain}>
          <div className="container">
            <div className={style.aboutTitle}></div>
            <div className="row">
              <AboutParagraph />
              <AboutImage aboutData={aboutData} />
            </div>
          </div>
        </div>
        <UserAnalytics />
        <DiscoverService />
        <EasySearch />
      </Suspense>
    </>
  );
}

export default AboutPage;
