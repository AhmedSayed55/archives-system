import { Outlet } from "react-router-dom";
import { AppHeader } from "./shared/header";
import 'bootstrap-icons/font/bootstrap-icons.css';

export function App() {
  return (
    <>
    <AppHeader/>
      <Outlet />
    </>
  );
}
