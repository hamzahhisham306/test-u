import React, { useState } from "react";
import style from "../../assets/style/SubCategory.module.css";
import { LazyLoadImage } from 'react-lazy-load-image-component'
import { Link, useNavigate } from "react-router-dom";
import Alert from "../../components/common/alert/Alert";
import { useTranslation } from "react-i18next";
import { domainURL } from "../../Utils/helper";

function SubCategoryCard({ data }) {
  const [count, setCount] = useState(4);
  const [showAlert, setShowAlert] = useState(false);
  const [t] = useTranslation();
  const navigate = useNavigate();

  const navigateFunction = (navUrl) => {

    navigate(navUrl);

  }
  return (
    <>
      <div className={`${style.cardDiv} col-lg-4 col-md-6 col-sm-6`}>
        <Link to={`${domainURL}/Marketprofile/${data.slug}/${data?.id}`}>
        
       
        <div
          className={`${style.subCategoryCardLink} `}
        >
          <div className={style.verifiedIcon}>
            {data.is_verified && (
              <svg width="30" height="30" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
                <circle cx="12" cy="12" r="10" fill="#1877F2" />
                <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </div>
          <LazyLoadImage className={`${style.categoryImage}`} src={data.image} height={215} alt="catergoryImage" />
          <p className={`${style.cardTitle} `}>{data.name}</p>
        </div>
        </Link>
      </div>
      {
        showAlert && (
          <Alert type="warning" message={t("Please login first.")} showAlert={showAlert} setShowAlert={setShowAlert} time='5000' count={count}
            setCount={setCount} />
        )}
    </>
  );
}
export default SubCategoryCard;
