import { createHashRouter } from "react-router";

import PageAuth from "../../pages/page-auth";

const router = createHashRouter([
  {
    path: "*",
    element: <PageAuth />,
  },
]);

export default router;
