import { useTranslation } from "react-i18next";

export default function Section() {
  const { t } = useTranslation();
  return (
    <section style={{ padding: "20px" }}>
      <div className="section-left">
        <h2>{t("sectionHeading")}</h2>
        <p>{t("sectionSubtitle")}</p>
        <button>{t("sectionButton")}</button>
      </div>
      <div className="section-right"></div>
    </section>
  );
}
