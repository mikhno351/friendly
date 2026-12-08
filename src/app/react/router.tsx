import { createBrowserRouter } from "react-router";

import PageAuth from "../../pages/PageAuth";

const router = createBrowserRouter([
  {
    path: "*",
    element: <PageAuth />,
  },
]);

export default router;
