// Global styles
import "@inbo/vbp-branding/styles";
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "@mantine/nprogress/styles.css";

import {
  cssVariablesResolver,
  defaultMessages,
  theme,
  vbpColorSchemeManager,
  VBPAuthProviderWrapper,
  VBPIntlProviderWrapper,
} from "@inbo/vbp-branding";
import { MantineProvider } from "@mantine/core";
import { ModalsProvider } from "@mantine/modals";
import { Notifications } from "@mantine/notifications";
import { CookiesProvider } from "react-cookie";
import notificationStyles from "./Notifications.module.css";

// Authentication
import { ALAProvider } from "./helpers/context/ALAProvider";

// Internationalization
import nl from "./locale/nl.json";

// Application
import App from "./App";

// INBO/VBP: light or dark mode and colours as chosen on the portal's profile page
const colorSchemeManager = vbpColorSchemeManager();

// `domain` is used as the silent-renew redirect target, so it must be absolute.
const APP_URL = new URL(import.meta.env.BASE_URL, window.location.origin).href;

function Main() {
  return (
    <CookiesProvider>
      <VBPAuthProviderWrapper
        domain={APP_URL}
        authority={import.meta.env.VITE_AUTH_AUTHORITY}
        clientId={import.meta.env.VITE_AUTH_CLIENT_ID}
        scope={import.meta.env.VITE_AUTH_SCOPE}
        authCookieDomain={import.meta.env.VITE_AUTH_COOKIE_DOMAIN}
      >
        <MantineProvider
          theme={theme}
          defaultColorScheme="light"
          colorSchemeManager={colorSchemeManager}
          cssVariablesResolver={cssVariablesResolver}
        >
          <VBPIntlProviderWrapper
            initialMessages={{ ...defaultMessages.nl, ...nl }}
            messagesLoader={async (loc: "en" | "nl") =>
              loc === "nl"
                ? { ...defaultMessages.nl, ...nl }
                : {
                    ...defaultMessages.en,
                    ...(await import("./locale/en.json")).default,
                  }
            }
          >
            <ModalsProvider modalProps={{ radius: "lg" }}>
              <ALAProvider>
                <Notifications
                  transitionDuration={400}
                  position="top-right"
                  classNames={notificationStyles}
                />
                <App />
              </ALAProvider>
            </ModalsProvider>
          </VBPIntlProviderWrapper>
        </MantineProvider>
      </VBPAuthProviderWrapper>
    </CookiesProvider>
  );
}

export default Main;
