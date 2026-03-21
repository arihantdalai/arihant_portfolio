"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Fade, Flex, Line, Row, ToggleButton } from "@once-ui-system/core";

import { routes, display, person, home, about, blog, work } from "@/resources";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./Header.module.scss";

type TimeDisplayProps = {
  timeZone: string;
  locale?: string; // Optionally allow locale, defaulting to 'en-GB'
};

const TimeDisplay: React.FC<TimeDisplayProps> = ({ timeZone, locale = "en-GB" }) => {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      const timeString = new Intl.DateTimeFormat(locale, options).format(now);
      setCurrentTime(timeString);
    };

    updateTime();
    const intervalId = setInterval(updateTime, 1000);

    return () => clearInterval(intervalId);
  }, [timeZone, locale]);

  return <>{currentTime}</>;
};

export default TimeDisplay;

export const Header = () => {
  const pathname = usePathname() ?? "";
  const [mobileMenuOpenPath, setMobileMenuOpenPath] = useState<string | null>(null);
  const mobileMenuOpen = mobileMenuOpenPath === pathname;

  const closeMobileMenu = () => {
    setMobileMenuOpenPath(null);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpenPath((previousPath) => (previousPath === pathname ? null : pathname));
  };

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const mediaQuery = window.matchMedia("(min-width: 769px)");
    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        closeMobileMenu();
      }
    };

    mediaQuery.addEventListener("change", handleMediaChange);

    return () => {
      mediaQuery.removeEventListener("change", handleMediaChange);
    };
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }

    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <Fade s={{ hide: true }} fillWidth position="fixed" height="80" zIndex={9} />
      <Fade
        hide
        s={{ hide: false }}
        fillWidth
        position="fixed"
        bottom="0"
        to="top"
        height="80"
        zIndex={9}
      />
      <Row
        fitHeight
        className={styles.position}
        position="sticky"
        as="header"
        zIndex={9}
        fillWidth
        padding="8"
        horizontal="center"
        data-border="rounded"
        s={{
          position: "fixed",
        }}
      >
        <Row
          paddingLeft="12"
          fillWidth
          vertical="center"
          textVariant="body-default-s"
          s={{ hide: true }}
        >
          {display.location && <Row s={{ hide: true }}>{person.location}</Row>}
        </Row>
        <Row fillWidth horizontal="center" className={styles.centerSlot}>
          <Row s={{ hide: true }}>
            <Row
              background="page"
              border="neutral-alpha-weak"
              radius="m-4"
              shadow="l"
              padding="4"
              horizontal="center"
              zIndex={1}
              className={styles.navGroup}
            >
              <Row
                gap="4"
                vertical="center"
                textVariant="body-default-s"
                suppressHydrationWarning
                className={styles.navList}
              >
                {routes["/"] && (
                  <Row>
                    <ToggleButton
                      className={styles.navItem}
                      prefixIcon="home"
                      href="/"
                      label={home.label}
                      selected={pathname === "/"}
                    />
                  </Row>
                )}
                <Line
                  background="neutral-alpha-medium"
                  vert
                  maxHeight="24"
                  className={styles.primaryDivider}
                />
                {routes["/about"] && (
                  <Row>
                    <ToggleButton
                      className={styles.navItem}
                      prefixIcon="person"
                      href="/about"
                      label={about.label}
                      selected={pathname === "/about"}
                    />
                  </Row>
                )}
                {routes["/work"] && (
                  <Row>
                    <ToggleButton
                      className={styles.navItem}
                      prefixIcon="grid"
                      href="/work"
                      label={work.label}
                      selected={pathname.startsWith("/work")}
                    />
                  </Row>
                )}
                {routes["/blog"] && (
                  <Row>
                    <ToggleButton
                      className={styles.navItem}
                      prefixIcon="book"
                      href="/blog"
                      label={blog.label}
                      selected={pathname.startsWith("/blog")}
                    />
                  </Row>
                )}
                {display.themeSwitcher && (
                  <>
                    <Line
                      background="neutral-alpha-medium"
                      vert
                      maxHeight="24"
                      className={styles.primaryDivider}
                    />
                    <Row className={styles.mobileThemeGroup}>
                      <ThemeToggle className={styles.navItem} />
                    </Row>
                  </>
                )}
              </Row>
            </Row>
          </Row>
          <Row hide s={{ hide: false }} className={styles.mobileMenuTriggerWrap}>
            <ToggleButton
              className={styles.mobileMenuTrigger}
              label={mobileMenuOpen ? "Close" : "Menu"}
              size="m"
              selected={mobileMenuOpen}
              onClick={toggleMobileMenu}
            />
          </Row>
        </Row>
        <Flex fillWidth horizontal="end" vertical="center" s={{ hide: true }}>
          <Flex
            paddingRight="12"
            horizontal="end"
            vertical="center"
            textVariant="body-default-s"
            gap="20"
          >
            <Flex s={{ hide: true }}>
              {display.time && <TimeDisplay timeZone={person.location} />}
            </Flex>
          </Flex>
        </Flex>
      </Row>
      {mobileMenuOpen && (
        <div className={styles.mobileMenuOverlay} onClick={closeMobileMenu}>
          <div
            className={styles.mobileMenuPanel}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            onClick={(event) => event.stopPropagation()}
          >
            <Row horizontal="between" vertical="center" className={styles.mobileMenuHeader}>
              <span className={styles.mobileMenuTitle}>Navigation</span>
              <ToggleButton
                className={styles.mobileMenuClose}
                label="Close"
                size="s"
                onClick={closeMobileMenu}
              />
            </Row>
            <div className={styles.mobileMenuList}>
              {routes["/"] && (
                <ToggleButton
                  className={styles.mobileMenuItem}
                  prefixIcon="home"
                  href="/"
                  label={home.label}
                  size="m"
                  fillWidth
                  horizontal="start"
                  selected={pathname === "/"}
                  onClick={closeMobileMenu}
                />
              )}
              {routes["/about"] && (
                <ToggleButton
                  className={styles.mobileMenuItem}
                  prefixIcon="person"
                  href="/about"
                  label={about.label}
                  size="m"
                  fillWidth
                  horizontal="start"
                  selected={pathname === "/about"}
                  onClick={closeMobileMenu}
                />
              )}
              {routes["/work"] && (
                <ToggleButton
                  className={styles.mobileMenuItem}
                  prefixIcon="grid"
                  href="/work"
                  label={work.label}
                  size="m"
                  fillWidth
                  horizontal="start"
                  selected={pathname.startsWith("/work")}
                  onClick={closeMobileMenu}
                />
              )}
              {routes["/blog"] && (
                <ToggleButton
                  className={styles.mobileMenuItem}
                  prefixIcon="book"
                  href="/blog"
                  label={blog.label}
                  size="m"
                  fillWidth
                  horizontal="start"
                  selected={pathname.startsWith("/blog")}
                  onClick={closeMobileMenu}
                />
              )}
            </div>
            {display.themeSwitcher && (
              <Row horizontal="between" vertical="center" className={styles.mobileMenuThemeRow}>
                <span className={styles.mobileMenuThemeLabel}>Theme</span>
                <ThemeToggle size="m" className={styles.mobileMenuThemeToggle} />
              </Row>
            )}
          </div>
        </div>
      )}
    </>
  );
};
