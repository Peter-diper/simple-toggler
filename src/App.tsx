import Header from "./components/Header";
import useTheme from "./store";

export default function App() {
  const theme = useTheme((s) => s.theme);
  const themeBg = theme === "dark" && "bg-gray-900";

  return (
    <div
      className={`bg-gray-600/40 min-h-screen transition-colors pt-5 px-4 duration-150  ${themeBg}`}
    >
      {/* pannel */}
      <Header />
    </div>
  );
}
