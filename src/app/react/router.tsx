import { createBrowserRouter } from "react-router";

import PageLogin from "../../pages/PageLogin.tsx";

const router = createBrowserRouter([
  {
    path: "*",
    element: <PageLogin />,
  },
]);

export default router;
