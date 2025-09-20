import style from "../../../assets/style/common/marketPlaceCard.module.css";
import { useDispatch } from 'react-redux';
import { setCategoryId } from '../../../redux/CategoryRedux';
import { setSubCategoryId } from '../../../redux/CategoryRedux';
import { setCategoryTitle } from '../../../redux/CategoryRedux';
import { setSubCategoryTitle } from '../../../redux/CategoryRedux';
import { Link } from "react-router-dom";
import { LazyLoadImage } from 'react-lazy-load-image-component'
import { domainURL } from "../../../Utils/helper";

function SquareMarketPlaceCategoryCard({ data }) {
  const dispatch = useDispatch();

  const handleClick = () => {
    dispatch(setCategoryId(data.id));
    dispatch(setSubCategoryId(''));
    dispatch(setCategoryTitle(data.name));
    dispatch(setSubCategoryTitle(''));
    localStorage.setItem('mainCategoryId', data.id);
    localStorage.removeItem('subCategoryId');
    localStorage.setItem('mainCategoryTitle', data.name);
    localStorage.removeItem('subCategoryTitle');
  }

  return (
    <>
      <div className={style.mainCircleDiv}>
        <Link to={`${domainURL}/market-place/subCategory`} onClick={handleClick} className={style.cardBody}>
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

export default SquareMarketPlaceCategoryCard;