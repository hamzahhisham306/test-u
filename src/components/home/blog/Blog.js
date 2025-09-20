import style from "../../../assets/style/homePage/blog.module.css";
import BlogCard from "./BlogCardHome";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import { useSelector } from 'react-redux';
import { homeState } from '../../../redux/Home/home'
import { domainURL } from "../../../Utils/helper";
function Blog() {
  const stateHome = useSelector(homeState);
  const homeStateBlog = stateHome?.homeData?.blogs_new;
  
  const handleChangePage = () => {
    window.scrollTo(0, 0);
  };

  let cards = homeStateBlog?.model?.map((item, index) => (
    <BlogCard
      key={index}
      description={item.description}
      image={item.image}
      title={item.title}
      slug={item.slug}
      id={item.id}
    />
  ));

  function SampleNextArrow(props) {
    const { onClick } = props;
    return (
      <div className={style.customNextArrow} onClick={onClick}>
        <i className="fas fa-chevron-right"></i>
      </div>
    );
  }

  function SamplePrevArrow(props) {
    const { onClick } = props;
    return (
      <div className={style.customPrevArrow} onClick={onClick}>
        <i className="fas fa-chevron-left"></i>
      </div>
    );
  }

  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    swipeToSlide: true,
    centerPadding: "0px",
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          centerPadding: "0px",
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          centerPadding: "0px",
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          centerPadding: "0px",
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerPadding: "0px",
          arrows: false,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerPadding: "0px",
          arrows: false,
        },
      },
    ],
  };

  return (
    <>
      <div className={style.mainDiv}>
        <div className="container-fluid px-3">
          <div className="container">
            <Link to={`${domainURL}/Blog`} className={style.blogTitleLink} onClick={handleChangePage}>
              <div className={style.titleDiv}>
                <h1 className={style.mainTitle}>{homeStateBlog?.sub_title}</h1>
              </div>
            </Link>
          </div>
          <div className="container">
            <div className={`${style.cardsRowCenter}`}>
              <Slider {...settings}>
                {cards}
              </Slider>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Blog;