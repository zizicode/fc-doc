import { lazy, Suspense } from 'react';
import PrivateRoute from '../utils/PrivateRoute';
import AnonymousRoute from '../utils/AnonymousRoute';
import LoadingPage from '../components/loading';
import NotFoundRoute from '../utils/NotFound.Route';
import Layout from '../components/layout'; // tu componente layout

// Lazy loaded pages
const HomePage = lazy(() => import('../pages/HomePage'));
const PlansPage = lazy(() => import('../pages/PlansPage'))
const AuthPages = lazy(() => import('../pages/AuthPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

// Route configuration
export const routeConfig = [
    {
        path: '/',
        label: "Dashboard",
        element: (
            <Layout>
                <Suspense fallback={<LoadingPage show />}>
                    <HomePage />
                </Suspense>
            </Layout>
        ),
        guard: PrivateRoute,
    },
    {
        path: '/planes',
        element: (
            <Layout>
                <Suspense fallback={<LoadingPage show />}>
                    <PlansPage />
                </Suspense>
            </Layout>
        ),
        guard: PrivateRoute,
    },
    {
        path: '/auth',
        element: (
            <Suspense fallback={<LoadingPage show />}>
                <AuthPages />
            </Suspense>
        ),
        guard: AnonymousRoute,
    },
    {
        path: '*',
        element: (
            <Suspense fallback={<LoadingPage show />}>
                <NotFoundPage />
            </Suspense>
        ),
        guard: NotFoundRoute,
    },
];
