import { useState, useEffect } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { setLoading } from "../redux/slices/login";

function useAxios(url, loading) {
  const [t] = useTranslation();
  const [Data, setData] = useState([]);
  const token = localStorage.getItem("arab_user_token");
  const dispatch = useDispatch();
  const cityId = localStorage.getItem("cityId");
  const city_ID = process.env.REACT_APP_City_ID;

  const loadingStatus = loading === "false" ? false : true;

  const baseURL = `https://${process.env.REACT_APP_domain}/api/${process.env.REACT_APP_City}/${t(
    "en"
  )}/${cityId || city_ID}`;
  useEffect(() => {
    if (!url) return;

    dispatch(setLoading(loadingStatus));

    axios
      .get(`${baseURL}/${url}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => {
        setData(response.data);
        dispatch(setLoading(false));
      })
      .catch((error) => {
        console.log("error Ren>>>>>", error);
        dispatch(setLoading(false));
      });
  }, [url, baseURL, token, dispatch, loadingStatus]);

  return [Data, setData];
}

export default useAxios;
