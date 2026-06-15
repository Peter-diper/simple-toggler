import useTheme from "../store";

export default function TogglerBody() {
  const theme = useTheme((s) => s.theme);
  const toggleTheme = useTheme((s) => s.toggleTheme);

  const btnColor =
    theme == "dark" ? "bg-gray-200" : "bg-gray-900/90 text-white";

  return (
    <button onClick={toggleTheme} className={"px-4 py-2 btn-theme " + btnColor}>
      {theme === "dark" ? "Light" : "Dark"}
    </button>
  );
}
