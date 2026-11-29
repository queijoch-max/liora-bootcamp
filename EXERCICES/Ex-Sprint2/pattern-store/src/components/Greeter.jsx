import { useLocale } from "../contexts/LocaleContext";

export default function Greeter() {
  const { t } = useLocale();

  return <p className="greeting">{t("greeting")}</p>;
}