import React from "react";
import style from "../../assets/style/PlacesToVisitSection.module.css";
import { Link } from "react-router-dom";
import { LazyLoadImage } from 'react-lazy-load-image-component';
import ButtonThree from "../Button/ButtonThree";
import { useTranslation } from "react-i18next";
import { domainURL } from "../../Utils/helper";
const Card = ({ item, handleChangePage }) => {
  const [t] = useTranslation();
  
  return (
    <div className={style.sliderCard}>
      <Link
        to={`${domainURL}/show-blog/${item.slug}/${item?.id}`}
        state={{ id: item?.id }}
        onClick={handleChangePage}
        className={style.cardLink}
      >
        <div className={style.cardImageWrapper}>
          <LazyLoadImage 
            src={item.image} 
            alt={item.title}
            className={style.cardImage}
          />
        </div>
        <div className={style.cardContent}>
          <h5 className={style.cardTitle}>{item.title}</h5>
          <p className={style.cardDescription}>
            {item.description}
          </p>
          <div className={style.cardButtonWrapper}>
            <ButtonThree>
              {t("Read More")}
            </ButtonThree>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default Card;