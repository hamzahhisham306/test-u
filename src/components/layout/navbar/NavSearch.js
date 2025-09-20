import React, { useState } from "react";
import style from "../../../assets/style/layout/navbar.module.scss";
import { useNavigate } from 'react-router-dom';
import { useTranslation } from "react-i18next";
import { FaSearch } from "react-icons/fa";

function NavSearch() {
  const [searchQuery, setSearchQuery] = useState("");
  const [t] = useTranslation();
  const navigate = useNavigate();
  const [showInput, setShowInput] = useState(false);

  const handleSearchInput = (event) => {
    setSearchQuery(event.target.value);
  };

  function handleKeyDown(event) {
    if (event.key === "Enter" && event.target.value !== "") {
      handleSearchSubmit(event.target.value);
    }
  }

  const handleSearchSubmit = (event) => {
    setShowInput(!showInput);
    if (event !== "") {
      navigate(`/search-result/${event}`);
      setSearchQuery("");
    }
  }

  return (
    <div className={style.navSearchDiv}>
      <div className={style.searchInputContainer}>
        <input
          className={`${style.searchText} ${showInput ? style.searchVisible : style.searchHidden}`}
          type="text"
          placeholder={t("Search Anything")}
          onChange={handleSearchInput}
          onKeyDown={handleKeyDown}
          value={searchQuery}
        />
      </div>
      <button 
        className={style.searchButton}
        onClick={() => { handleSearchSubmit(searchQuery) }}
        aria-label={t("Search")}
      >
        <FaSearch className={`fa fa-search ${style.searchIcon}`} />
      </button>
    </div>
  );
}

export default NavSearch;