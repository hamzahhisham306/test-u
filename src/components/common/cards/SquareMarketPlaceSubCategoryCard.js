import style from "../../../assets/style/common/marketPlaceCard.module.css";
import { useDispatch } from 'react-redux';
import { setCategoryId } from '../../../redux/CategoryRedux';
import { setSubCategoryId } from '../../../redux/CategoryRedux';
import { setCategoryTitle } from '../../../redux/CategoryRedux';
import { setSubCategoryTitle } from '../../../redux/CategoryRedux';
import { Link } from "react-router-dom";
import { LazyLoadImage } from 'react-lazy-load-image-component'
import { domainURL } from "../../../Utils/helper";

function SquareMarketPlaceSubCategoryCard({ data }) {
  const dispatch = useDispatch();

  const handleClick = () => {
    dispatch(setCategoryId(data.id));
    dispatch(setSubCategoryId(''));
    dispatch(setCategoryTitle(data.name));
    dispatch(setSubCategoryTitle(''));
    localStorage.setItem('mainCategoryId', data.main_id);
    localStorage.setItem('subCategoryId', data.id);
    localStorage.setItem('mainCategoryTitle', data.main_category);
    localStorage.setItem('subCategoryTitle', data.name);
  }

  return (
    <>
      <div className={style.mainCircleDiv}>
        <Link to={`${domainURL}/market-place/products`} onClick={handleClick} className={style.cardBody}>
          <LazyLoadImage
            className={style.listImg}
            src={`${data.image}`}
            alt={`list ${data.name}`}
          />
          <h3 className={style.cardListTitle}>{data.name}</h3>
        </Link>
      </div>
    </>
  );
}

export default SquareMarketPlaceSubCategoryCard;