import "@once-ui-system/core/css/styles.css";
import "@once-ui-system/core/css/tokens.css";

import classNames from "classnames";

import {
  Column,
  Flex,
  Meta,
} from "@once-ui-system/core";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import { Footer, Header, RouteGuard, Providers } from "@/components";
import { baseURL, fonts, style, dataStyle, home } from "@/resources";

export async function generateMetadata() {
  return Meta.generate({
    title: home.title,
    description: home.description,
    baseURL: baseURL,
    path: home.path,
    image: home.image,
  });
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Flex
      suppressHydrationWarning
      as="html"
      lang="en"
      fillWidth
      className={classNames(
        fonts.heading.variable,
        fonts.body.variable,
        fonts.label.variable,
        fonts.code.variable,
      )}
    >
      <head>
        <meta
          name="google-site-verification"
          content="31WRtBVSOXt2Qkjaq_5GdgqWfd-NDUJcqJ2r_huUE1o"
        />
        <meta name="color-scheme" content="light dark" />
        <meta name="theme-color" content="#ffffff" />
        <script
          id="theme-init"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const root = document.documentElement;
                  const defaultTheme = 'system';
                  const ensureThemeColorMeta = () => {
                    let meta = document.querySelector('meta[name="theme-color"]');
                    if (!meta) {
                      meta = document.createElement('meta');
                      meta.setAttribute('name', 'theme-color');
                      document.head.appendChild(meta);
                    }
                    return meta;
                  };
                  const applyThemeColor = (resolvedTheme) => {
                    const meta = ensureThemeColorMeta();
                    const cssColor = getComputedStyle(root).getPropertyValue('--page-background').trim();
                    if (cssColor) {
                      meta.setAttribute('content', cssColor);
                      return;
                    }
                    meta.setAttribute('content', resolvedTheme === 'dark' ? '#0a0a0a' : '#ffffff');
                  };
                  
                  // Set defaults from config
                  const config = ${JSON.stringify({
                    brand: style.brand,
                    accent: style.accent,
                    neutral: style.neutral,
                    solid: style.solid,
                    "solid-style": style.solidStyle,
                    border: style.border,
                    surface: style.surface,
                    transition: style.transition,
                    scaling: style.scaling,
                    "viz-style": dataStyle.variant,
                  })};
                  
                  // Apply default values
                  Object.entries(config).forEach(([key, value]) => {
                    root.setAttribute('data-' + key, value);
                  });
                  
                  // Resolve theme
                  const resolveTheme = (themeValue) => {
                    if (!themeValue || themeValue === 'system') {
                      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                    }
                    return themeValue;
                  };
                  
                  // Apply saved theme
                  const savedTheme = localStorage.getItem('data-theme');
                  const resolvedTheme = resolveTheme(savedTheme);
                  root.setAttribute('data-theme', resolvedTheme);
                  applyThemeColor(resolvedTheme);
                  
                  // Apply any saved style overrides
                  const styleKeys = Object.keys(config);
                  styleKeys.forEach(key => {
                    const value = localStorage.getItem('data-' + key);
                    if (value) {
                      root.setAttribute('data-' + key, value);
                    }
                  });

                  // Re-apply after styles load and whenever theme changes
                  const refreshThemeColor = () => applyThemeColor(root.getAttribute('data-theme') || resolvedTheme);
                  if (document.readyState === 'loading') {
                    document.addEventListener('DOMContentLoaded', refreshThemeColor, { once: true });
                  }
                  window.addEventListener('load', refreshThemeColor, { once: true });
                  requestAnimationFrame(refreshThemeColor);

                  const observer = new MutationObserver(refreshThemeColor);
                  observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
                } catch (e) {
                  console.error('Failed to initialize theme:', e);
                  document.documentElement.setAttribute('data-theme', 'dark');
                }
              })();
            `,
          }}
        />
      </head>
      <Providers>
        <Column
          as="body"
          background="page"
          fillWidth
          style={{ minHeight: "100vh" }}
          margin="0"
          padding="0"
          horizontal="center"
        >
          <Flex
            fill
            position="fixed"
            aria-hidden="true"
            style={{
              inset: 0,
              pointerEvents: "none",
              zIndex: 0,
              backgroundImage:
                "radial-gradient(900px circle at 20% -10%, var(--brand-alpha-weak), transparent 60%), radial-gradient(700px circle at 85% 5%, var(--accent-alpha-weak), transparent 55%), radial-gradient(1200px circle at 50% 120%, var(--neutral-alpha-weak), transparent 65%)",
            }}
          />
          <Flex fillWidth minHeight="16" s={{ hide: true }} />
          <Header />
          <Flex zIndex={0} fillWidth padding="l" horizontal="center" flex={1}>
            <Flex horizontal="center" fillWidth minHeight="0">
              <RouteGuard>{children}</RouteGuard>
            </Flex>
          </Flex>
          <Footer />
          <SpeedInsights />
          <Analytics />
        </Column>
      </Providers>
    </Flex>
  );
}
