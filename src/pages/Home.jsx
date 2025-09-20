import { useEffect, lazy, Suspense } from "react";
import { useTranslation } from "react-i18next";
import { Helmet } from 'react-helmet';
import { useDispatch, useSelector } from 'react-redux';
import { homeState } from '../redux/Home/home';
import { fetchHome } from '../redux/Home/home';

const CategoryList = lazy(() => import('../components/home/category/CategoryList'));
const TryApp = lazy(() => import('../components/home/tryApp/TryApp'));
const Blog = lazy(() => import('../components/home/blog/Blog'));
const Services = lazy(() => import('../components/home/jobs/Services'));
const AdvBanner = lazy(() => import('../components/common/AdvBanner'));
const BannerWInfo = lazy(() => import('../components/common/banner/BannerWInfo'));
const HomeTitle = lazy(() => import('../components/common/title/HomeTitle'));
// const PopUpAdver = lazy(() => import("../components/PopUp/PopUpAdver"));

function Home() {
  const dispatch = useDispatch();
  const { homeData, status } = useSelector(homeState);
  const [t] = useTranslation();

  useEffect(() => {
    if (!homeData && status === 'idle') dispatch(fetchHome());
  }, [dispatch, homeData, status]);

  return (
    <>
      <Helmet>
        <title>{homeData?.hero?.[0]?.title}</title>
        <meta name='description' content={homeData?.hero?.[0]?.description} />
      </Helmet>
      <Suspense fallback={<p>Loading...</p>}>
        <BannerWInfo />
        <HomeTitle title={t("Advertisement")} />
        <AdvBanner />
        <CategoryList />
        <Services />
        <TryApp />
        <Blog />
      </Suspense>
    </>
  );
}

export default Home;