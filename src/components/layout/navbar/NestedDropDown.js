import React, { useState } from 'react';
import style from "../../../assets/style/layout/navbar.module.scss";
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";
import { domainURL } from '../../../Utils/helper';

function NestedDropDown({ data, serviceLinks }) {
  const [t, i18n] = useTranslation();
  const [isDropdownOpen, setDropdownOpen] = useState();
  let urlId;

  const handleMouseEnter = (title) => {
    setDropdownOpen(title);
  };

  const handleMouseLeave = () => {
    setDropdownOpen();
  };

  return (
    <div className={style.nestedDropDownDiv}>
      <ul>
        {serviceLinks?.service_provider?.id && (
          <li 
            className={`${style.nestedDropDownLi}`} 
            onMouseEnter={() => handleMouseEnter('service')} 
            onMouseLeave={handleMouseLeave}
          >
            <Link 
              className={style.linkColor} 
              to={`${domainURL}/Category/services`} 
              state={({ id: serviceLinks?.service_provider?.id })}
            >
              <span>{t("Service Providers")}</span>
              {i18n.language === "en" ? 
                <IoIosArrowForward className={style.nestedDropDownArrowDirEn} /> : 
                <IoIosArrowBack className={style.nestedDropDownArrowDirAr} />
              }
            </Link>
          </li>
        )}
        
        {serviceLinks?.shops?.id && (
          <li 
            className={style.nestedDropDownLi} 
            onMouseEnter={() => handleMouseEnter('business')} 
            onMouseLeave={handleMouseLeave}
          >
            <Link 
              className={style.linkColor} 
              to={`${domainURL}/Category/shops`} 
              state={({ id: serviceLinks?.shops?.id })}
            >
              {t("Shops")}
              {i18n.language === "en" ? 
                <IoIosArrowForward className={style.nestedDropDownArrowDirEn} /> : 
                <IoIosArrowBack className={style.nestedDropDownArrowDirAr} />
              }
            </Link>
          </li>
        )}

        {serviceLinks?.market_place?.id && (
          <li className={style.nestedDropDownLi}>
            <Link 
              className={style.linkColor} 
              to={`${domainURL}/market-place`} 
              state={({ id: serviceLinks?.market_place?.id })}
            >
              {t("Marketplace")}
            </Link>
          </li>
        )}
        
        {serviceLinks?.rent?.id && (
          <li className={style.nestedDropDownLi}>
            <Link 
              className={style.linkColor} 
              to={`${domainURL}/rent`} 
              state={({ id: serviceLinks?.rent?.id })}
            >
              {t("Rent")}
            </Link>
          </li>
        )}
        
        {serviceLinks?.jobs?.id && (
          <li className={style.nestedDropDownLi}>
            <Link 
              className={style.linkColor} 
              to={`${domainURL}/job`} 
              state={({ id: serviceLinks?.jobs?.id })}
            >
              {t("Jobs")}
            </Link>
          </li>
        )}
      </ul>

      <div className={`${style.subDropDownSpace} ${isDropdownOpen ? style.visible : ''}`}>
        {isDropdownOpen && (
          <ul 
            className={style.subDropDown}
            onMouseEnter={() => handleMouseEnter(isDropdownOpen)}
            onMouseLeave={handleMouseLeave}
          >
            {data?.map((list, index) => (
              <div key={index}>
                {isDropdownOpen === list?.type && (
                  <li 
                    className={style.nestedDropDownLi} 
                    onClick={() => { handleMouseLeave(); }}
                  >
                    <Link
                      to={`${domainURL}/SubCategory/${list.name?.replaceAll(' ', '')}/${list?.id}/?Page=${list.type === "business" ? "shops" : "service"}`}
                      state={(urlId = { id: list?.id })}
                    >
                      <p className={style.linkColor}>{list.name}</p>
                    </Link>
                  </li>
                )}
              </div>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default NestedDropDown