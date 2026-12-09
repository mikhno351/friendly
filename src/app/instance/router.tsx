import { createHashRouter } from "react-router";

import PageAuth from "@src/pages/page-auth";

const router = createHashRouter([
  {
    path: "*",
    element: <PageAuth />,
  },
]);

export default router;
