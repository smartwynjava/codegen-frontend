import { OpenIdConfiguration } from 'angular-auth-oidc-client';
export const UI_URL = 'https://uieks.getfastcode.com';
export const API_URL = 'https://apieks.getfastcode.com:5550';
export const environment = {
  production: true,
  // apiUrl: "http://demo7711703.mockable.io/",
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
