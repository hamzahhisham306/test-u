import React from "react";
import style from "../../assets/style/PlacesToVisitSection.module.css";
import { useTranslation } from "react-i18next";
import ResponiveSlider from "./Slider";
import Card from "./Card";

function PlacesToVisitSection({ data }) {
  const [t] = useTranslation();

  const handleChangePage = () => {
    window.scrollTo(0, 0);
  };

  return (
    <div className={style.sliderSection}>
      <h2 className={style.sliderTitle}>
        {data?.title}
      </h2>
      <div className={style.sliderContainer}>
        {data?.model && data?.model.length > 0 ? (
          <ResponiveSlider
            slidesToShow={3}
            responsive={[
              {
                breakpoint: 1024,
                settings: {
                  slidesToShow: 2,
                  slidesToScroll: 2
                }
              },
              {
                breakpoint: 768,
                settings: {
                  slidesToShow: 1,
                  slidesToScroll: 1
                }
              }
            ]}
          >
            {data?.model?.map((item) => (
              <div key={item.id} className={style.slideItem}>
                <Card 
                  item={item} 
                  handleChangePage={handleChangePage}
                />
              </div>
            ))}
          </ResponiveSlider>
        ) : (
          <p className={style.emptyState}>No blog posts available</p>
        )}
      </div>
    </div>
  );
}

export default PlacesToVisitSection;