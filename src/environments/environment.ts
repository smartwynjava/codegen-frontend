// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

import { OpenIdConfiguration } from 'angular-auth-oidc-client';
export const UI_URL = 'https://localhost:4600';
export const API_URL = 'https://127.0.0.1:5550';
export const environment = {
  production: false,
  authType: 'database', // database, ldap, oidc
  authUrl: '/api',
  apiUrl: API_URL,
  wellKnownUrlsOidc: 'https://dev-145947.okta.com/oauth2/default/.well-known/openid-configuration'
};

export const AuthOidcConfig: OpenIdConfiguration = {
  stsServer: `https://dev-145947.okta.com/oauth2/default`,
  redirect_url: `${UI_URL}/callback`,
  client_id: '0oa2ilsqcabubcWPX357',
  scope: 'openid profile email groups',
  response_type: 'code',
  silent_renew: true,
  silent_renew_url: `${UI_URL}/assets/silent-refresh.html`,
  // log_console_debug_active: true,
  post_logout_redirect_uri: UI_URL,
  start_checksession: false,
  post_login_route: '/fastcode',
  forbidden_route: '/',
  // HTTP 401
  unauthorized_route: '/',
  log_console_warning_active: true,
  // id_token C8: The iat Claim can be used to reject tokens that were issued too far away from the current time,
  // limiting the amount of time that nonces need to be stored to prevent attacks.The acceptable range is Client specific.
  max_id_token_iat_offset_allowed_in_seconds: 10,
  // silent_renew_offset_in_seconds: 3500,
  isauthorizedrace_timeout_in_seconds: 15
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.
