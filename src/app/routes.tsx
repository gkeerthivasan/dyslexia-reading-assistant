import { createBrowserRouter } from "react-router";
import SplashScreen from "./screens/splash-screen";
import OnboardingScreen from "./screens/onboarding-screen";
import LoginScreen from "./screens/login-screen";
import HomeScreen from "./screens/home-screen";
import TextUploadScreen from "./screens/text-upload-screen";
import ReadingAssistanceScreen from "./screens/reading-assistance-screen";
import PracticeExercisesScreen from "./screens/practice-exercises-screen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SplashScreen,
  },
  {
    path: "/onboarding",
    Component: OnboardingScreen,
  },
  {
    path: "/login",
    Component: LoginScreen,
  },
  {
    path: "/home",
    Component: HomeScreen,
  },
  {
    path: "/upload",
    Component: TextUploadScreen,
  },
  {
    path: "/reading",
    Component: ReadingAssistanceScreen,
  },
  {
    path: "/practice",
    Component: PracticeExercisesScreen,
  },
]);
