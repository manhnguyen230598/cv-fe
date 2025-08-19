import Login from '../page/Login';
import Home from '../page/Home';
import PrivateRoute from '../routes/PrivateRoute';


const routes = [
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/home',
    element: (
      <PrivateRoute>
        <Home />
      </PrivateRoute>
    ),
  },

];

export default routes;