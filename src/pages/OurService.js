// src/pages/ServicesPage.jsx
import { lazy, useEffect } from "react";
import style from "../assets/style/ourService.module.css";
import { Helmet } from "react-helmet";
import { useDispatch, useSelector } from "react-redux";
import { servicesState } from "../redux/OurServices/services";
import { fetchServices } from "../redux/OurServices/services";

const ServiceCard = lazy(() => import("../components/ourService/ServiceCard"));
const OurWebsite = lazy(() => import("../components/ourService/OurWebsite"));
const ServiceLetter = lazy(() => import("../components/ourService/ServiceLetter"));
const ServiceImage = lazy(() => import("../components/ourService/ServiceImage"));
const HeroBanner = lazy(() => import("../components/common/banner/HeroBanner"));

function ServicesPage() {
  const dispatch = useDispatch();
  const { servicesData, status } = useSelector(servicesState);

  useEffect(() => {
    if (!servicesData && status === "idle") dispatch(fetchServices());
  }, [servicesData, status, dispatch]);

  return (
    <>
      <Helmet>
        <title>{servicesData?.main?.title}</title>
        {servicesData?.services?.map((item, idx) => <meta key={idx} name="description" content={item?.description} />)}
      </Helmet>
      <div className={style.blogPageStyle}>
        <HeroBanner data={servicesData?.slider} />
        <div className={style.firstConBackground}>
          <div className="container">
            <div className={`row ${style.rowBlog}`}>
              <div className={`col-lg-7 col-md-12 col-sm-12 ${style.blogLetterPaddingTop}`}>
                <ServiceLetter mainServiceData={servicesData?.main} />
              </div>
              <div className={`col-lg-5 col-md-12 col-sm-12 pt-4 ${style.SearchEventContainer}`}>
                <div>
                  <ServiceImage serviceImageData={servicesData?.main?.image} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={style.lastConBackground}>
          <div className="container">
            <div className={style.columnCardsMainDiv}>
              <ServiceCard serviceCardData={servicesData?.services} />
            </div>
          </div>
          <div className="container">
            <div className="pt-5">
              <OurWebsite ourWebsiteData={servicesData?.other_website} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default ServicesPage;
