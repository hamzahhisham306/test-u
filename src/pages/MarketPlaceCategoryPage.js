// src/pages/MarketPlaceCategory.jsx
import React, { useState, useEffect, lazy, Suspense } from "react";
import filterStyle from "../assets/style/common/filteredPage.module.css";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { Helmet } from "react-helmet";
import { marketState } from "../redux/Market/market";
import { fetchMarketPlace } from "../redux/Market/market";

const CategoryNav = lazy(() => import("../components/common/marketPlace/marketNav/CategoryNav"));
const CategorySection = lazy(() => import("../components/marketPlace/MarketPlaceCategorySection"));
const AdvBanner = lazy(() => import("../components/common/banner/Banner"));
const HeroMobileButtons = lazy(() => import("../components/common/marketPlace/HeroMobileButtons/HeroMobileButtons"));
const Alert = lazy(() => import("../components/common/alert/Alert"));
const ButtonFour = lazy(() => import("../components/Button/ButtonFour"));

function MarketPlaceCategory() {
  const [t] = useTranslation();
  const { marketPlace, status } = useSelector(marketState);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const token = typeof localStorage !== "undefined" ? localStorage.getItem("arab_user_token") : null;

  const [openMobileCategory, setOpenMobileCategory] = useState(false);
  const [categoryState, setCategoryState] = useState({ mainId: "", subId: "", activeFilterTitle: "", activeSubFilterTitle: "" });
  const [showAlert, setShowAlert] = useState(false);
  const [count, setCount] = useState();

  const showAlertFunction = () => { setShowAlert(true); setCount(4); };
  const navigateFunction = () => { if (token) navigate("/market-place/new-product"); else showAlertFunction(); };

  useEffect(() => {
    dispatch(fetchMarketPlace({ mainId: categoryState.mainId, subId: categoryState.subId }));
  }, [dispatch, categoryState.mainId, categoryState.subId]);

  return (
    <>
      <Helmet>
        <title>marketPlace</title>
        <meta name="description" content="this page for marketPlace" />
      </Helmet>
      <Suspense fallback={<p>Loading...</p>}>
        <div className={filterStyle.bannerMarketPlace}>
          <AdvBanner bannerUrl="sliders/page?page=App\Models\MarketMainCategoryPage" />
          <HeroMobileButtons setOpenMobileCategory={setOpenMobileCategory} />
        </div>

        <CategoryNav
          openMobileCategory={openMobileCategory}
          setOpenMobileCategory={setOpenMobileCategory}
          categoryState={categoryState}
          setCategoryState={setCategoryState}
        />

        <div className={`row ${filterStyle.pageContainer}`}>
          <div className={`col-sm-12 col-md-12 col-lg-12 ${filterStyle.pageRow}`}>
            <div className={filterStyle.addProductBtnDiv} onClick={navigateFunction}>
              <h1 className="px-4 mt-3">{t("market category")}</h1>
              <ButtonFour>{t("Post your product")}</ButtonFour>
            </div>
            <CategorySection data={marketPlace} status={status} />
          </div>
        </div>

        {showAlert && (
          <Alert
            type="warning"
            message={t("Please login first.")}
            showAlert={showAlert}
            setShowAlert={setShowAlert}
            time="5000"
            count={count}
            setCount={setCount}
          />
        )}
      </Suspense>
    </>
  );
}

export default MarketPlaceCategory;
