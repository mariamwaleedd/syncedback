import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import SideMenu from './common/SideMenu';
import NavBar from './common/NavBar';
import PreLoader from './common/PreLoader';

const Home = lazy(() => import('./pages/Home'));
const Login = lazy(() => import('./pages/Login'));
const Signup = lazy(() => import('./pages/Signup'));
const ForgetPass = lazy(() => import('./pages/ForgetPass'));
const ChoosePlatform = lazy(() => import('./pages/ChoosePlatform'));
const Analytics = lazy(() => import('./pages/Analytics'));
const Services = lazy(() => import('./pages/Services'));
const AboutPage = lazy(() => import('./pages/About'));
const MediaLibrary = lazy(() => import('./pages/MediaLibrary'));
const ManagePages = lazy(() => import('./pages/ManagePages'));
const UIElements = lazy(() => import('./pages/UIElements'));
const Messages = lazy(() => import('./pages/Messages'));
const ComposeMessage = lazy(() => import('./pages/ComposeMessage'));
const HelpPage = lazy(() => import('./pages/HelpPage'));
const Settings = lazy(() => import('./pages/Settings'));
const MessageDetail = lazy(() => import('./pages/MessageDetail'));
const Profile = lazy(() => import('./pages/Profile'));
const AddFeature = lazy(() => import('./pages/AddFeature'));
const AddPage = lazy(() => import('./pages/AddPage'));
const Activities = lazy(() => import('./pages/Activities'));
const Family = lazy(() => import('./pages/Family'));
const FamilyProfile = lazy(() => import('./pages/FamilyProfile'));
const ErrorPage = lazy(() => import('./pages/ErrorPage'));

const Routing = () => {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [loading, setLoading] = useState(true);
    const location = useLocation();

    const isAuthPage = ['/', '/login', '/signup', '/forget-password', '/choose-platform'].includes(location.pathname);

    useEffect(() => {
        document.title = `Synced | ${getPageTitle(location.pathname)}`;
    }, [location.pathname]);

    useEffect(() => {
        // Brand intro on first open only. Later pages show the loader just while they download.
        const timer = setTimeout(() => setLoading(false), 1200);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    useEffect(() => {
        const handleResize = () => {
            const mobile = window.innerWidth <= 768;
            setIsMobile(mobile);
            if (!mobile) setIsMobileOpen(false);
        };
        
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const getPageTitle = (path) => {
        const routes = {
            '/': 'Sign In',
            '/dashboard': 'Dashboard',
            '/compose-message': 'Compose Message',
            '/analytics': 'Analytics',
            '/services': 'Services',
            '/manage-pages': 'Manage Pages',
            '/activities': 'Activity Tracking',
            '/family': 'Family Members',
            '/about': 'About',
            '/media-library': 'Media Library',
            '/ui-elements': 'UI Elements',
            '/messages': 'Messages Inbox',
            '/settings': 'Settings',
            '/help': 'Help Center',
            '/profile': 'User Profile',
            '/add-feature': 'Add New Feature',
            '/add-page': 'Create New Page',
            '/login': 'Sign In',
            '/signup': 'Sign Up',
            '/forget-password': 'Reset Password',
            '/choose-platform': 'Choose Platform'
        };
        
        if (path.startsWith('/messages/')) return 'Message Details';
        if (path.startsWith('/family-profile/')) return 'Family Profile';
        return routes[path] || 'Synced Backend';
    };



    const toggleNav = () => {
        if (isMobile) {
            setIsMobileOpen(!isMobileOpen);
        } else {
            setIsCollapsed(!isCollapsed);
        }
    };

    return (
        <>
            {loading && <PreLoader pageTitle={getPageTitle(location.pathname)} />}
            {!isAuthPage && (
                <SideMenu 
                    isCollapsed={isCollapsed} 
                    isMobileOpen={isMobileOpen} 
                    isMobile={isMobile} 
                    toggleNav={toggleNav} 
                    closeMobile={() => setIsMobileOpen(false)}
                />
            )}
            {!isAuthPage && (
                <NavBar 
                    isCollapsed={isCollapsed} 
                    toggleNav={toggleNav}
                />
            )}
            <Suspense fallback={<PreLoader pageTitle={getPageTitle(location.pathname)} />}>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/dashboard" element={<Home isCollapsed={isCollapsed} />} />
                <Route path="/preloader" element={<PreLoader />} />
                <Route path="/add-feature" element={<AddFeature isCollapsed={isCollapsed} />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/forget-password" element={<ForgetPass />} />
                <Route path="/choose-platform" element={<ChoosePlatform />} />
                <Route path="/analytics" element={<Analytics isCollapsed={isCollapsed} />} />
                <Route path="/services" element={<Services isCollapsed={isCollapsed} />} />
                <Route path="/about" element={<AboutPage isCollapsed={isCollapsed} />} />
                <Route path="/media-library" element={<MediaLibrary isCollapsed={isCollapsed} />} />
                <Route path="/manage-pages" element={<ManagePages isCollapsed={isCollapsed} />} />
                <Route path="/ui-elements" element={<UIElements isCollapsed={isCollapsed} />} />
                <Route path="/messages" element={<Messages isCollapsed={isCollapsed} />} />
                <Route path="/messages/:id" element={<MessageDetail isCollapsed={isCollapsed} />} />
                <Route path="/compose-message" element={<ComposeMessage isCollapsed={isCollapsed} />} />
                <Route path="/help" element={<HelpPage isCollapsed={isCollapsed} />} />
                <Route path="/settings" element={<Settings isCollapsed={isCollapsed} />} />
                <Route path="/add-page" element={<AddPage isCollapsed={isCollapsed} />} />
                <Route path="/profile" element={<Profile isCollapsed={isCollapsed} />} />
                <Route path="/activities" element={<Activities isCollapsed={isCollapsed} />} />
                <Route path="/family" element={<Family isCollapsed={isCollapsed} />} />
                <Route path="/family-profile/:id" element={<FamilyProfile isCollapsed={isCollapsed} />} />
                <Route path="*" element={<ErrorPage type="404" />} />
            </Routes>
            </Suspense>
        </>
    );
};

export default Routing;