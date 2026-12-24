import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useCallback, useEffect, useState, type ReactNode } from "react";

import { PageFlowWrapper, RouteEffects } from "@/components/site/RouteEffects";
import { SPLASH_SEEN_KEY, SplashScreen } from "@/components/site/SplashScreen";
import { Toaster } from "@/components/ui/sonner";
import appCss from "../styles.css?url";

const GOOGLE_FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500&family=Manrope:wght@400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&display=swap";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#F7F4EF" },
      { title: "MAHADEV P.V.C. FURNITURE — Kitchen Point & Aluminium Furniture, Vadodara" },
      {
        name: "description",
        content:
          "MAHADEV P.V.C. FURNITURE owned by Shivlal Gurjar in Manjalpur, Vadodara — Kitchen Point & Aluminium Furniture, Wooden Furniture, PVC Modular Kitchen, CNC Partitions, and All Fabrication Works.",
      },
      { name: "author", content: "MAHADEV P.V.C. FURNITURE — Shivlal Gurjar" },
      {
        property: "og:title",
        content: "MAHADEV P.V.C. FURNITURE — Kitchen Point & Aluminium Furniture, Vadodara",
      },
      {
        property: "og:description",
        content:
          "PVC Furniture, PVC Modular Kitchen, Aluminium Doors & Windows, Wooden Furniture, CNC Partitions, and Steel Fabrication in Manjalpur, Vadodara, Gujarat.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { rel: "icon", href: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { rel: "icon", href: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { rel: "icon", href: "/favicon-48x48.png", type: "image/png", sizes: "48x48" },
      { rel: "icon", href: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "preload",
        as: "style",
        href: GOOGLE_FONTS_HREF,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <noscript>
          <link rel="stylesheet" href={GOOGLE_FONTS_HREF} />
        </noscript>
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";
  const [introComplete, setIntroComplete] = useState(false);

  // Activate non-blocking Google Fonts stylesheet immediately after hydration
  useEffect(() => {
    const id = "mahadev-google-fonts";
    if (document.getElementById(id)) return;
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href = GOOGLE_FONTS_HREF;
    document.head.appendChild(link);
  }, []);

  // Sync fast for repeat visits in the same browser session or deep sub-routes
  // and silently preload the 3D Showroom chunk during the splash intro so it opens instantaneously!
  useEffect(() => {
    if (!isHome) {
      setIntroComplete(true);
      return;
    }
    try {
      if (window.sessionStorage.getItem(SPLASH_SEEN_KEY) === "1") {
        setIntroComplete(true);
        void import("@/components/site/Showroom3DScene");
        return;
      }
    } catch {
      // Allow splash screen to run cleanly if sessionStorage is unavailable
    }
    // Defer 3D showroom preload briefly so it never competes with the splash LCP image on slow networks
    const preloadTimer = window.setTimeout(() => {
      void import("@/components/site/Showroom3DScene");
    }, 1200);
    return () => window.clearTimeout(preloadTimer);
  }, [isHome]);

  const handleSplashFinished = useCallback(() => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    setIntroComplete(true);
  }, []);

  const showSplashGate = isHome && !introComplete;

  return (
    <QueryClientProvider client={queryClient}>
      <RouteEffects />
      {showSplashGate ? (
        <SplashScreen onFinished={handleSplashFinished} />
      ) : (
        /* Required: nested routes render here ONLY after splash completes & unmounts. */
        <PageFlowWrapper>
          <Outlet />
        </PageFlowWrapper>
      )}
      <Toaster />
    </QueryClientProvider>
  );
}
