import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from '../views/Home';
import About from '../views/About';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/about',
    element: <About />,
  },
]);

function Router() {
  return <RouterProvider router={router} />;
}

export default Router;
