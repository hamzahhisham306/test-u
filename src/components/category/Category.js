import React, { useState, useEffect } from "react";
import CategoryCard from "./CategoryCard";
import style from "../../assets/style/SubCategory.module.css";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from 'react-redux';
import { servicesState, setCateDataAll, setCategServers, setCategShop } from '../../redux/OurServices/services';
import { setLoading } from '../../redux/slices/login';
import axios from 'axios';
import { domainURL } from "../../Utils/helper";

function Category() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const categoryData = useSelector(servicesState);
  const [t] = useTranslation();
  const [activeFilter, setActiveFilter] = useState();
  const { type } = useParams();
  const url_api = (type === 'all' ? `listings` : (type === 'services' ? `listings?type=service` : `listings?type=business`));

  const getDataCategory = async () => {
    const city_ID = process.env.REACT_APP_City_ID;
    const baseURL = `https://${process.env.REACT_APP_domain}/api/${process.env.REACT_APP_City}/${t("en")}/${city_ID}`;
    const token = localStorage.getItem("arab_user_token");
    
    if (
      categoryData?.categpryDataAll === null ||
      categoryData?.categoryDataServ === null ||
      categoryData?.categoryDataShop === null
    ) {
      dispatch(setLoading(true));
      try {
        const response = await axios.get(`${baseURL}/${url_api}`, {
          headers: { "Authorization": `Bearer ${token}` }
        });
        
        
        if (type === "all") {
          dispatch(setCateDataAll(response.data?.data));
        } else if (type === "services") {
          dispatch(setCategServers(response.data?.data));
        } else {
          dispatch(setCategShop(response.data?.data));
        }
        
        dispatch(setLoading(false));
      } catch (err) {
        console.log("errrrr", err);
        dispatch(setLoading(false));
      }
    }
  }

  
  useEffect(() => {
    setActiveFilter(type);
    Filter(type);
    getDataCategory();
  }, [type]);

  const Filter = (e) => {
    if (e === 'all') {
      navigate(`/Category/all`);
    } else if (e === 'shops') {
      navigate(`/Category/shops`);
    } else if (e === 'services') {
      navigate(`/Category/services`);
    }
    setActiveFilter(e);
  };
  

  return (
    <div className={`container`}>
      <div className={`${style.categoryBody} row`}>
        <div>
          <h1 className={style.categoryTitle}>
            <div className={`d-flex ${style.filterDiv}`}>
              <h3
                className={activeFilter === 'all' ? style.activeFilterBackground : ``}
                onClick={() => Filter('all')}
              >
                {t("All")}
              </h3>
              <h3
                className={activeFilter === 'shops' ? style.activeFilterBackground : ``}
                onClick={() => Filter('shops')}
              >
                {t("Shops")}
              </h3>
              <h3
                className={activeFilter === 'services' ? style.activeFilterBackground : ``}
                onClick={() => Filter('services')}
              >
                {t("Services")}
              </h3>
            </div>
          </h1>
        </div>

        <div className={style.categoryBussiness}>
          {type === "all" && categoryData?.categpryDataAll?.map((item, index) => (
            <CategoryCard key={index} data={item} />
          ))}
          {type === "services" && categoryData?.categoryDataServ?.map((item, index) => (
            <CategoryCard key={index} data={item} />
          ))}
          {type === "shops" && categoryData?.categoryDataShop?.map((item, index) => (
            <CategoryCard key={index} data={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Category;