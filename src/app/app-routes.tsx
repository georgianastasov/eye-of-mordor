import NavLayout from './shared/nav-layout';
import Home from './home/home';
import Army from './army/army';
import OrgChart from './org-chart/org-chart';
import Food from './food/food';
import Armory from './armory/armory';
import SpyReports from './spy-reports/spy-reports';

export const routes = [
  {
    element: <NavLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/army', element: <Army /> },
      { path: '/org-chart', element: <OrgChart /> },
      { path: '/food', element: <Food /> },
      { path: '/armory', element: <Armory /> },
      { path: '/spy-reports', element: <SpyReports /> },
    ],
  },
];
