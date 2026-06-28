import { Outlet } from "react-router-dom";

function WriterLayout() {
  return (
    <>
      <h2>Writer Panel</h2>
      <Outlet />
    </>
  );
}

export default WriterLayout;