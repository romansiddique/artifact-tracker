import { createBrowserRouter } from "react-router";
import ErrorPage from "../Components/ErrorPage";
import Loading from "../Components/Loading";
import MainLayout from "../Layouts/MainLayout";
import AboutUs from "../Pages/AboutUs";
import AddArtifacts from "../Pages/AddArtifacts";
import AllArtifacts from "../Pages/AllArtifacts";
import ArtifactDetails from "../Pages/ArtifactDetails";
import LikedArtifacts from "../Pages/LikedArtifacts";
import Login from "../Pages/Login";
import MyArtifacts from "../Pages/MyArtifacts";
import MyArtifactUpdate from "../Pages/MyArtifactUpdate";
import Register from "../Pages/Register";
import Root from "../Root/Root";
import PrivateRoute from "./ProvateRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Root,
      },
      {
        path: "register",
        Component: Register,
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "all-artifacts",
        Component: AllArtifacts,
      },
      {
        path: "add-artifacts",
        element: (
          <PrivateRoute>
            <AddArtifacts></AddArtifacts>
          </PrivateRoute>
        ),
      },
      {
        path: "about-us",
        Component: AboutUs,
      },
      {
        path: "my-artifacts",
        element: (
          <PrivateRoute>
            <MyArtifacts></MyArtifacts>
          </PrivateRoute>
        ),
      },
      {
        path: "liked-artifacts",
        element: (
          <PrivateRoute>
            <LikedArtifacts></LikedArtifacts>
          </PrivateRoute>
        ),
      },
      {
        path: "artifact-details/:id",
        loader: ({ params }) =>
          fetch(
            `https://artifacts-tracker-server-six.vercel.app/artifact-details/${params.id}`
          ),
        hydrateFallbackElement: <Loading></Loading>,
        element: (
          <PrivateRoute>
            <ArtifactDetails></ArtifactDetails>
          </PrivateRoute>
        ),
      },
      {
        path: "my-artifact-update/:id",
        loader: ({ params }) =>
          fetch(
            `https://artifacts-tracker-server-six.vercel.app/my-artifact-update/${params.id}`
          ),
        hydrateFallbackElement: <Loading></Loading>,
        element: (
          <PrivateRoute>
            <MyArtifactUpdate></MyArtifactUpdate>
          </PrivateRoute>
        ),
      },
    ],
  },

  {
    path: "*",
    element: <ErrorPage></ErrorPage>,
  },
]);
