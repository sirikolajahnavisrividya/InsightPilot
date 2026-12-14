
import {
  ConfidentialClientApplication,
  Configuration,
  LogLevel,
} from "@azure/msal-node";

import { env } from "./env.js";

const clientId = env.MICROSOFT_CLIENT_ID;
const tenantId = env.MICROSOFT_TENANT_ID;

if (!clientId || !tenantId) {
  throw new Error(
    "Microsoft authentication is not configured. Set MICROSOFT_CLIENT_ID and MICROSOFT_TENANT_ID."
  );
}

const msalConfig: Configuration = {
  auth: {
    clientId,
    authority: `https://login.microsoftonline.com/${tenantId}`,
  },
  system: {
    loggerOptions: {
      logLevel: LogLevel.Warning,
      piiLoggingEnabled: false,
      loggerCallback: (level, message) => {
        if (level === LogLevel.Error) {
          console.error(message);
        }
      },
    },
  },
};

export const msalClient = new ConfidentialClientApplication(
  msalConfig
);
