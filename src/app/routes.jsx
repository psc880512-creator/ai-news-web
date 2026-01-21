import { createBrowserRouter } from "react-router-dom";
import AuthPage from "../pages/Auth/AuthPage.jsx";
import OnboardingPage from "../pages/Onboarding/OnboardingPage.jsx";
import HomePage from "../pages/Home/HomePage.jsx";
import ChatPage from "../pages/Chat/ChatPage.jsx";


export const router = createBrowserRouter([
  { path: "/", element: <AuthPage /> },
  { path: "/auth", element: <AuthPage /> },

  { path: "/onboarding", element: <OnboardingPage /> },
  { path: "/home", element: <HomePage /> },
  { path: "/chat", element: <ChatPage /> },

]);
