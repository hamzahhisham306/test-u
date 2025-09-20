// src/pages/ContactUs.jsx
import MainContact from "../components/contactUs/MainContact";
import HeroBanner from '../components/common/banner/HeroBanner';
import { Helmet } from "react-helmet";
import { useSelector, useDispatch } from 'react-redux';
import { contactState } from '../redux/ContactUs/contact';
import { fetchContact } from '../redux/ContactUs/contact';
import { useEffect } from "react";

function ContactUs() {
  const dispatch = useDispatch();
  const { contactData, status } = useSelector(contactState);

  useEffect(() => {
    if (!contactData && status === 'idle') dispatch(fetchContact());
  }, [dispatch, contactData, status]);

  return (
    <>
      <Helmet>
        <title>{contactData?.contact?.title}</title>
        <meta name="description" content={contactData?.contact?.description} />
      </Helmet>
      <HeroBanner data={contactData?.slider} />
      <MainContact data={contactData} />
    </>
  );
}

export default ContactUs;
