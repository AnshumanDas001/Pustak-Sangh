import {createBrowserRouter} from "react-router-dom";
import App from "../App";
import Home from "../pages/home/Home";
import Nearby from "../pages/donations/Nearby";
import Donate from "../pages/donations/Donate";
import DonationDetails from "../pages/donations/DonationDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
    children: [
      { path: "/", element: <Home/> },
      { path: "/nearby", element: <Nearby/> },
      { path: "/donate", element: <Donate/> },
      { path: "/donations/:id", element: <DonationDetails/> }
    ]
  }
]);

export default router;
