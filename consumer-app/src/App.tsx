import { useDataClient, useAuthState, useMutation, useQuery } from "@/mock/dataClient";
import { lazy, Suspense, useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router";
import { api } from "@/generated/api";
import { claimPendingMigration } from "@/lib/guestMigration";
import { AppShell } from "./components/AppShell";
import { ScanQueueFlusher } from "./components/ScanQueueFlusher";
import { PhoneFrame } from "./components/PhoneFrame";
import { SplashScreen } from "./components/SplashScreen";
import { FullScreenLoader } from "./components/ui/spinner";

/**
 * Route-level code-splitting (phase #18): every page is a lazy chunk, so the
 * initial bundle carries only the shell + the first route the user lands on.
 * Named exports → `{ default: m.X }`. A Suspense fallback covers the brief
 * chunk fetch on navigation.
 */
const page = <M extends Record<string, React.ComponentType>>(
  loader: () => Promise<M>,
  name: keyof M,
) => lazy(() => loader().then((m) => ({ default: m[name] })));

const AdoptPage = page(() => import("./pages/AdoptPage"), "AdoptPage");
const AuthPage = page(() => import("./pages/AuthPage"), "AuthPage");
const BookingChatPage = page(() => import("./pages/BookingChatPage"), "BookingChatPage");
const BreedDetailPage = page(() => import("./pages/BreedDetailPage"), "BreedDetailPage");
const BreedsPage = page(() => import("./pages/BreedsPage"), "BreedsPage");
const ChampionshipPage = page(() => import("./pages/ChampionshipPage"), "ChampionshipPage");
const ChatPage = page(() => import("./pages/ChatPage"), "ChatPage");
const ChatThreadPage = page(() => import("./pages/ChatThreadPage"), "ChatThreadPage");
const DogDetailPage = page(() => import("./pages/DogDetailPage"), "DogDetailPage");
const EventsPage = page(() => import("./pages/EventsPage"), "EventsPage");
const HomePage = page(() => import("./pages/HomePage"), "HomePage");
const KennelPage = page(() => import("./pages/KennelPage"), "KennelPage");
const LegalPage = page(() => import("./pages/LegalPage"), "LegalPage");
const MarketplacePage = page(() => import("./pages/MarketplacePage"), "MarketplacePage");
const MyBookingsPage = page(() => import("./pages/MyBookingsPage"), "MyBookingsPage");
const MyDogsPage = page(() => import("./pages/MyDogsPage"), "MyDogsPage");
const OnboardingPage = page(() => import("./pages/OnboardingPage"), "OnboardingPage");
const PlacesPage = page(() => import("./pages/PlacesPage"), "PlacesPage");
const PremiumPage = page(() => import("./pages/PremiumPage"), "PremiumPage");
const ProfilePage = page(() => import("./pages/ProfilePage"), "ProfilePage");
const ScanDetailPage = page(() => import("./pages/ScanDetailPage"), "ScanDetailPage");
const SupportPage = page(() => import("./pages/SupportPage"), "SupportPage");
const SupportThreadPage = page(() => import("./pages/SupportThreadPage"), "SupportThreadPage");
const ScanPage = page(() => import("./pages/ScanPage"), "ScanPage");
const TasksPage = page(() => import("./pages/TasksPage"), "TasksPage");
const TipDetailPage = page(() => import("./pages/TipDetailPage"), "TipDetailPage");
const TipsPage = page(() => import("./pages/TipsPage"), "TipsPage");
const ToursPage = page(() => import("./pages/ToursPage"), "ToursPage");
const VetPage = page(() => import("./pages/VetPage"), "VetPage");

const ONBOARDED_KEY = "dogid.onboarded";

/** Creates the user's profile row on first sign-in. */
function ProfileBootstrap() {
  const ensure = useMutation(api.profiles.ensure);
  useEffect(() => {
    void ensure({});
  }, [ensure]);
  return null;
}

/**
 * Claims a pending guest→account migration once a REAL account is signed
 * in (no-op otherwise). The token was written by Profile → "Create
 * account & keep data" during the guest session (lib/guestMigration.ts).
 */
function MigrationClaimer() {
  const client = useDataClient();
  const me = useQuery(api.profiles.me);
  useEffect(() => {
    if (me && !me.isAnonymous) void claimPendingMigration(client);
  }, [me, client]);
  return null;
}

/** Minimum splash display so the brand moment never flashes. */
const SPLASH_MIN_MS = 1600;

export default function App() {
  const { isLoading, isAuthenticated } = useAuthState();
  const [splashElapsed, setSplashElapsed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSplashElapsed(true), SPLASH_MIN_MS);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading || !splashElapsed) {
    return (
      <PhoneFrame>
        <SplashScreen />
      </PhoneFrame>
    );
  }

  if (!isAuthenticated) {
    const onboarded = localStorage.getItem(ONBOARDED_KEY) === "1";
    return (
      <Suspense fallback={<FullScreenLoader />}>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/onboarding" element={<OnboardingPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/legal/:doc" element={<LegalPage />} />
            <Route
              path="*"
              element={<Navigate to={onboarded ? "/auth" : "/onboarding"} replace />}
            />
          </Route>
        </Routes>
      </Suspense>
    );
  }

  return (
    <>
      <ProfileBootstrap />
      <MigrationClaimer />
      <ScanQueueFlusher />
      <Suspense fallback={<FullScreenLoader />}>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/scan" element={<ScanPage />} />
            <Route path="/scan/:scanId" element={<ScanDetailPage />} />
            <Route path="/kennel" element={<KennelPage />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/chat/:conversationId" element={<ChatThreadPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/breeds" element={<BreedsPage />} />
            <Route path="/breeds/:breedId" element={<BreedDetailPage />} />
            <Route path="/tips" element={<TipsPage />} />
            <Route path="/tips/:slug" element={<TipDetailPage />} />
            <Route path="/places" element={<PlacesPage />} />
            <Route path="/vet" element={<VetPage />} />
            <Route path="/dogs" element={<MyDogsPage />} />
            <Route path="/dogs/:dogId" element={<DogDetailPage />} />
            <Route path="/tasks" element={<TasksPage />} />
            <Route path="/premium" element={<PremiumPage />} />
            <Route path="/tours" element={<ToursPage />} />
            <Route path="/bookings" element={<MyBookingsPage />} />
            <Route path="/bookings/:bookingId" element={<BookingChatPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/support/:ticketId" element={<SupportThreadPage />} />
            <Route path="/legal/:doc" element={<LegalPage />} />
            <Route path="/championship" element={<ChampionshipPage />} />
            <Route path="/marketplace" element={<MarketplacePage />} />
            <Route path="/adopt" element={<AdoptPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}

export { ONBOARDED_KEY };
