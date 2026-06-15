import useTheme from "../store";
import TogglerBody from "./TogglerBody";

export default function Header() {
  const theme = useTheme((s) => s.theme);
  const themeColor = theme === "dark" ? "text-white" : "text-black";

  return (
    <header className=" max-w-255 mx-auto cneter-header ">
      <h1 className={"text-center " + themeColor}> theme toggle </h1>
      <TogglerBody />
    </header>
  );
}
