import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import ProductPage from '../pages/ProductPage';
import ErrorPage from '../pages/ErrorPage';
import ProductFormPage from '../pages/ProductFormPage';
import DashboardPage from '../pages/DashboardPage';


const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        errorElement: <ErrorPage />,
        children: [
            {index: true, element: <DashboardPage/>},
            { path: 'products', element: <ProductPage /> },
            { path: 'products/new',      element: <ProductFormPage /> },
            { path: 'products/:id/edit', element: <ProductFormPage /> }
        ]
    },
    /*
    {

        path: "/auth",
        element: <AuthLayout />,
        children: [
            { path: "login", element: <LoginPage /> },
            { path: "register", element: <RegisterPage /> },
        ]
    },//*/
]);

export default router;
