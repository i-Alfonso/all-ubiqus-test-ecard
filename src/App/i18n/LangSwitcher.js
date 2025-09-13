import { useContext } from "react";
import { locales } from "./i18n-config";
import { LocaleContext } from "./LocaleContext";

export default function LangSwitcher({callback}) {
  // Pull in the top-level locale and its setter.
  const { locale, setLocale } = useContext(LocaleContext);

  return (
      <div>
        <select
            className={"lang-switcher"}
            value={locale}
            // Update the op-level active locale.
            onChange={(e) => {
              setLocale(e.target.value)
              callback && callback()
            }}
        >
          {Object.keys(locales).map((loc) => (
              <option value={loc} key={loc}>
                {locales[loc].label}
              </option>
          ))}
        </select>
      </div>
  );
}
