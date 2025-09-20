// src/pages/LookingForRentPage.jsx
import HeroNav from '../components/common/HeroNav';
import LookingFor from '../components/common/lookingFor/LookingFor';
import { Helmet } from 'react-helmet';
import { useSelector, useDispatch } from 'react-redux';
import { rentState } from '../redux/Rent/rent';
import { fetchRentLooking } from '../redux/Rent/rent';
import { useEffect } from 'react';

const LookingForRentPage = () => {
  const dispatch = useDispatch();
  const { rentData, rentStatus } = useSelector(rentState);

  useEffect(() => {
    if (!rentData && rentStatus === 'idle') dispatch(fetchRentLooking());
  }, [dispatch, rentData, rentStatus]);

  return (
    <div>
      <Helmet>
        <title>{rentData?.slider?.main?.title}</title>
        <meta name='description' content={rentData?.slider?.main?.description} />
      </Helmet>
      <HeroNav mainData={rentData?.slider} subData={rentData?.slider?.model} />
      <LookingFor pageType='rent' />
    </div>
  );
};

export default LookingForRentPage;
