import style from "../../../assets/style/homePage/blogCard.module.css";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LazyLoadImage } from 'react-lazy-load-image-component'
import ButtonThree from "../../Button/ButtonThree";
import { domainURL } from "../../../Utils/helper";
function BlogCardHome(props, urlId) {
  const [t] = useTranslation();

  return (
    <>
      <div className={`${style.card}`}>
        <Link
          to={`${domainURL}/show-blog/${props.slug}/${props?.id}`}
          state={(urlId = { id: props?.id })}
        >
          <div className={style.cardBody}>
            <div className={style.imgDiv}>
              <LazyLoadImage
                className={style.img}
                src={props.image}
                alt={`about ${props.title}`}
              />
            </div>
            <div className={style.aboutArticle}>
              <h1 className={style.aboutDisc}>{props.title}</h1>
              <div className={style.description}>
                <p className={style.blogParagraph}>
                  {props.description}
                </p>
              </div>
              <div className={style.readMoreContainer}>
                <small className={style.readMoreText}>
                  <ButtonThree>
                    {t("Read More")}
                  </ButtonThree>
                </small>
              </div>
            </div>
          </div>
        </Link>
      </div>
    </>
  );
}

export default BlogCardHome;