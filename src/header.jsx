import React from "react";
import { useTranslation } from "react-i18next";
import { useState } from "react";

export default function Header() {
  const { t, i18n } = useTranslation();

  const [dark, setDark] = useState(true);
  const [light, setLight] = useState(false);

  const changeLanguage = (e) => {
    const newLang = e.target.value;
    i18n.changeLanguage(newLang);
    localStorage.setItem("appLanguage", newLang);
  };

  const darkMode = () => {
    setDark(false);
    setLight(true);
    localStorage.setItem("mode", "dark");
  };

  const lightMode = () => {
    setDark(true);
    setLight(false);
    localStorage.setItem("mode", "light");
  };

  function changeColor() {
    let mode = localStorage.getItem("mode");
    if (mode === "dark") {
      document.querySelector("body").style.backgroundColor = "black";
    } else {
      document.querySelector("body").style.backgroundColor = "white";
    }
  }
  changeColor();

  return (
    <header style={{ padding: "10px" }}>
      <h1>{t("headerTitle")}</h1>
      <ul>
        <li>
          <a href="#">{t("headerLink1")}</a>
        </li>
        <li>
          <a href="#">{t("headerLink2")}</a>
        </li>
        <li>
          <a href="#">{t("headerLink3")}</a>
        </li>
      </ul>
      <label>
        {t("selectLanguage")}
        <select onChange={changeLanguage} value={i18n.language}>
          <option value="uz">Uzbek</option>
          <option value="en">English</option>
          <option value="ru">Русский</option>
        </select>
        {dark && <button onClick={darkMode}>darkMode</button>}
        {light && <button onClick={lightMode}>LighMode</button>}
      </label>
    </header>
  );
}
