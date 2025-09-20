import Accordion from 'react-bootstrap/Accordion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import style from "../../../assets/style/layout/navbar.module.scss";
import { domainURL } from '../../../Utils/helper';

function AccordionComponent({handleCloseModal, data, serviceLinks}) {
  const [t] = useTranslation();

  return (
    <div className={style.accordionWrapper}>
      <Accordion defaultActiveKey="0">
        <Accordion.Item 
          className={`${style.accordionItemMobile} accordion-public-class`} 
          eventKey={''}
        >
          <Accordion.Header className={style.mainTitle}>
            <p>{t("Our Services")}</p>
          </Accordion.Header>
          <Accordion.Body className={style.accordionBodyMobile}>
            <div className={style.accordionLinksContainer}>
              {serviceLinks?.service_provider?.id && (
                <Link 
                  className={`${style.linkColor} ${style.linkBlock}`} 
                  onClick={handleCloseModal} 
                  to={`${domainURL}/Category/services`} 
                  state={({ id: serviceLinks?.service_provider?.id })}
                >
                  {t("Service Provider")}
                </Link>
              )}

              {serviceLinks?.shops?.id && (
                <Link 
                  className={`${style.linkColor} ${style.linkBlock}`} 
                  onClick={handleCloseModal}  
                  to={`${domainURL}/Category/shops`} 
                  state={({ id: serviceLinks?.shops?.id })}
                >
                  {t("Shops")}
                </Link>
              )}

              {serviceLinks?.market_place?.id && (
                <Link 
                  className={`${style.linkColor} ${style.linkBlock}`} 
                  onClick={handleCloseModal} 
                  to={`${domainURL}/market-place`} 
                  state={({ id: serviceLinks?.market_place?.id })}
                >
                  {t("Marketplace")}
                </Link>
              )}

              {serviceLinks?.rent?.id && (
                <Link 
                  className={`${style.linkColor} ${style.linkBlock}`} 
                  onClick={handleCloseModal} 
                  to={`${domainURL}/rent`} 
                  state={({ id: serviceLinks?.rent?.id })}
                >
                  {t("Rent")}
                </Link>
              )}

              {serviceLinks?.jobs?.id && (
                <Link 
                  className={`${style.linkColor} ${style.linkBlock}`} 
                  onClick={handleCloseModal} 
                  to={`${domainURL}/job`} 
                  state={({ id: serviceLinks?.jobs?.id })}
                >
                  {t("Jobs")}
                </Link>
              )}
            </div>
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
    </div>
  );
}

export default AccordionComponent;