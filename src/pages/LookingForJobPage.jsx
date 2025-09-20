// src/pages/JobPage.jsx
import HeroNav from '../components/common/HeroNav';
import LookingFor from '../components/common/lookingFor/LookingFor';
import { Helmet } from 'react-helmet';
import { useSelector, useDispatch } from 'react-redux';
import { rentState } from '../redux/Rent/rent';
import { fetchJobLooking } from '../redux/Rent/rent';
import { useEffect } from 'react';

function JobPage() {
  const dispatch = useDispatch();
  const { jobData, jobStatus } = useSelector(rentState);

  useEffect(() => {
    if (!jobData && jobStatus === 'idle') dispatch(fetchJobLooking());
  }, [dispatch, jobData, jobStatus]);

  return (
    <div>
      <Helmet>
        <title>{jobData?.slider?.main?.title}</title>
        <meta name="description" content={jobData?.slider?.main?.description} />
      </Helmet>
      <HeroNav mainData={jobData?.slider} subData={jobData?.slider?.model} />
      <LookingFor pageType='job' />
    </div>
  );
}

export default JobPage;
