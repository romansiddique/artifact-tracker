import { createBrowserRouter } from "react-router";
import MainLayout from "../Layouts/MainLayout";
import Root from "../Root/Root";
import Register from "../Pages/Register";
import Login from "../Pages/Login";
import AllArtifacts from "../SharedPages/AllArtifacts";
import AboutUs from "../Pages/AboutUs";
import MyArtifacts from "../Pages/MyArtifacts";
import LikedArtifacts from "../Pages/LikedArtifacts";
import AddArtifacts from "../Pages/AddArtifacts";

export const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Root
      },
      {
        path: 'register',
        Component: Register
      },
      {
        path: 'login',
        Component: Login
      },
      {
        path: 'all-artifacts',
        Component: AllArtifacts
      },
      {
        path: 'add-artifacts',
        element:<AddArtifacts></AddArtifacts>
      },
      {
        path: 'about-us',
        Component: AboutUs
      },
      {
        path: 'my-artifacts',
        Component: MyArtifacts
      },
      {
        path: 'liked-artifacts',
        Component: LikedArtifacts
      },
    ]
  }
])