import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App';
import Home from './pages/Home';
import UserProfile from './pages/UserProfile';
import UserProfileWithPortfolio from './pages/UserProfileWithPortfolio';
import CreatePortfolio from './pages/CreatePortfolio';
import PortfolioEditor from './pages/PortfolioEditor';
import PortfolioTemplates from './pages/PortfolioTemplates';
import PostAJob from './pages/PostAJob';
import Gigs from './pages/Gigs';
import JobDetails from './pages/JobDetails';
import Collaborations from './pages/Collaborations';
import CollaborationDetails from './pages/CollaborationDetails';
import Dashboard from './pages/Dashboard';
import Messaging from './pages/Messaging';
import Welcome from './pages/Welcome';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Welcome />,
      },
      {
        path: 'dashboard',
        element: <Dashboard />,
      },
      {
        path: 'profile',
        element: <UserProfile />,
      },
      {
        path: 'profile-with-portfolio',
        element: <UserProfileWithPortfolio />,
      },
      {
        path: 'create-portfolio',
        element: <CreatePortfolio />,
      },
      {
        path: 'portfolio-editor',
        element: <PortfolioEditor />,
      },
      {
        path: 'portfolio-templates',
        element: <PortfolioTemplates />,
      },
      {
        path: 'post-a-job',
        element: <PostAJob />,
      },
      {
        path: 'gigs',
        element: <Gigs />,
      },
      {
        path: 'job-details',
        element: <JobDetails />,
      },
      {
        path: 'collaborations',
        element: <Collaborations />,
      },
      {
        path: 'collaboration-details',
        element: <CollaborationDetails />,
      },
      {
        path: 'messaging',
        element: <Messaging />,
      },
    ],
  },
]);

const Routes = () => <RouterProvider router={router} />;

export default Routes;
