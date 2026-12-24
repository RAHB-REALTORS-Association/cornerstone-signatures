(() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __reflectGet = Reflect.get;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __restKey = (key) => typeof key === "symbol" ? key : key + "";
  var __objRest = (source, exclude) => {
    var target = {};
    for (var prop in source)
      if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
        target[prop] = source[prop];
    if (source != null && __getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(source)) {
        if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
          target[prop] = source[prop];
      }
    return target;
  };
  var __export = (target, all) => {
    for (var name3 in all)
      __defProp(target, name3, { get: all[name3], enumerable: true });
  };
  var __superGet = (cls, obj, key) => __reflectGet(__getProtoOf(cls), key, obj);
  var __async = (__this, __arguments, generator) => {
    return new Promise((resolve, reject) => {
      var fulfilled = (value) => {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      };
      var rejected = (value) => {
        try {
          step(generator.throw(value));
        } catch (e) {
          reject(e);
        }
      };
      var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
      step((generator = generator.apply(__this, __arguments)).next());
    });
  };

  // node_modules/@azure/msal-common/dist-browser/constants/AADServerParamKeys.mjs
  var AADServerParamKeys_exports = {};
  __export(AADServerParamKeys_exports, {
    ACCESS_TOKEN: () => ACCESS_TOKEN,
    ATTRIBUTE_TOKENS: () => ATTRIBUTE_TOKENS,
    BROKER_CLIENT_ID: () => BROKER_CLIENT_ID,
    BROKER_REDIRECT_URI: () => BROKER_REDIRECT_URI,
    CCS_HEADER: () => CCS_HEADER,
    CLAIMS: () => CLAIMS,
    CLIENT_ASSERTION: () => CLIENT_ASSERTION,
    CLIENT_ASSERTION_TYPE: () => CLIENT_ASSERTION_TYPE,
    CLIENT_ID: () => CLIENT_ID,
    CLIENT_INFO: () => CLIENT_INFO,
    CLIENT_REQUEST_ID: () => CLIENT_REQUEST_ID,
    CLIENT_SECRET: () => CLIENT_SECRET,
    CLI_DATA: () => CLI_DATA,
    CODE: () => CODE,
    CODE_CHALLENGE: () => CODE_CHALLENGE,
    CODE_CHALLENGE_METHOD: () => CODE_CHALLENGE_METHOD,
    CODE_VERIFIER: () => CODE_VERIFIER,
    DEVICE_CODE: () => DEVICE_CODE,
    DOMAIN_HINT: () => DOMAIN_HINT,
    DPOP_JKT: () => DPOP_JKT,
    EAR_JWE_CRYPTO: () => EAR_JWE_CRYPTO,
    EAR_JWK: () => EAR_JWK,
    ERROR: () => ERROR,
    ERROR_DESCRIPTION: () => ERROR_DESCRIPTION,
    EXPIRES_IN: () => EXPIRES_IN,
    FMI_PATH: () => FMI_PATH,
    FOCI: () => FOCI,
    GRANT_TYPE: () => GRANT_TYPE,
    ID_TOKEN: () => ID_TOKEN,
    ID_TOKEN_HINT: () => ID_TOKEN_HINT,
    INSTANCE_AWARE: () => INSTANCE_AWARE,
    LOGIN_HINT: () => LOGIN_HINT,
    LOGOUT_HINT: () => LOGOUT_HINT,
    NATIVE_BROKER: () => NATIVE_BROKER,
    NONCE: () => NONCE,
    OBO_ASSERTION: () => OBO_ASSERTION,
    ON_BEHALF_OF: () => ON_BEHALF_OF,
    POPUP_ORIGIN_CHECK_DONE: () => POPUP_ORIGIN_CHECK_DONE,
    POST_LOGOUT_URI: () => POST_LOGOUT_URI,
    PROMPT: () => PROMPT,
    REDIRECT_URI: () => REDIRECT_URI,
    REFRESH_TOKEN: () => REFRESH_TOKEN,
    REFRESH_TOKEN_EXPIRES_IN: () => REFRESH_TOKEN_EXPIRES_IN,
    REQUESTED_TOKEN_USE: () => REQUESTED_TOKEN_USE,
    REQ_CNF: () => REQ_CNF,
    RESOURCE: () => RESOURCE,
    RESPONSE_MODE: () => RESPONSE_MODE,
    RESPONSE_TYPE: () => RESPONSE_TYPE,
    RETURN_SPA_CODE: () => RETURN_SPA_CODE,
    SCOPE: () => SCOPE,
    SESSION_STATE: () => SESSION_STATE,
    SID: () => SID,
    STATE: () => STATE,
    TOKEN_TYPE: () => TOKEN_TYPE,
    USERNAME: () => USERNAME,
    USER_FEDERATED_IDENTITY_CREDENTIAL: () => USER_FEDERATED_IDENTITY_CREDENTIAL,
    USER_ID: () => USER_ID,
    X_APP_NAME: () => X_APP_NAME,
    X_APP_VER: () => X_APP_VER,
    X_CLIENT_CPU: () => X_CLIENT_CPU,
    X_CLIENT_CURR_TELEM: () => X_CLIENT_CURR_TELEM,
    X_CLIENT_EXTRA_SKU: () => X_CLIENT_EXTRA_SKU,
    X_CLIENT_LAST_TELEM: () => X_CLIENT_LAST_TELEM,
    X_CLIENT_OS: () => X_CLIENT_OS,
    X_CLIENT_SKU: () => X_CLIENT_SKU,
    X_CLIENT_VER: () => X_CLIENT_VER,
    X_MS_LIB_CAPABILITY: () => X_MS_LIB_CAPABILITY
  });
  var CLIENT_ID = "client_id";
  var REDIRECT_URI = "redirect_uri";
  var RESPONSE_TYPE = "response_type";
  var RESPONSE_MODE = "response_mode";
  var GRANT_TYPE = "grant_type";
  var CLAIMS = "claims";
  var SCOPE = "scope";
  var ERROR = "error";
  var ERROR_DESCRIPTION = "error_description";
  var ACCESS_TOKEN = "access_token";
  var ID_TOKEN = "id_token";
  var REFRESH_TOKEN = "refresh_token";
  var EXPIRES_IN = "expires_in";
  var REFRESH_TOKEN_EXPIRES_IN = "refresh_token_expires_in";
  var STATE = "state";
  var NONCE = "nonce";
  var PROMPT = "prompt";
  var SESSION_STATE = "session_state";
  var CLIENT_INFO = "client_info";
  var CODE = "code";
  var CODE_CHALLENGE = "code_challenge";
  var CODE_CHALLENGE_METHOD = "code_challenge_method";
  var CODE_VERIFIER = "code_verifier";
  var CLIENT_REQUEST_ID = "client-request-id";
  var X_CLIENT_SKU = "x-client-SKU";
  var X_CLIENT_VER = "x-client-VER";
  var X_CLIENT_OS = "x-client-OS";
  var X_CLIENT_CPU = "x-client-CPU";
  var X_CLIENT_CURR_TELEM = "x-client-current-telemetry";
  var X_CLIENT_LAST_TELEM = "x-client-last-telemetry";
  var X_MS_LIB_CAPABILITY = "x-ms-lib-capability";
  var X_APP_NAME = "x-app-name";
  var X_APP_VER = "x-app-ver";
  var POST_LOGOUT_URI = "post_logout_redirect_uri";
  var ID_TOKEN_HINT = "id_token_hint";
  var DEVICE_CODE = "device_code";
  var CLIENT_SECRET = "client_secret";
  var CLIENT_ASSERTION = "client_assertion";
  var CLIENT_ASSERTION_TYPE = "client_assertion_type";
  var TOKEN_TYPE = "token_type";
  var REQ_CNF = "req_cnf";
  var DPOP_JKT = "dpop_jkt";
  var OBO_ASSERTION = "assertion";
  var REQUESTED_TOKEN_USE = "requested_token_use";
  var ON_BEHALF_OF = "on_behalf_of";
  var FOCI = "foci";
  var CCS_HEADER = "X-AnchorMailbox";
  var RETURN_SPA_CODE = "return_spa_code";
  var NATIVE_BROKER = "nativebroker";
  var LOGOUT_HINT = "logout_hint";
  var SID = "sid";
  var LOGIN_HINT = "login_hint";
  var DOMAIN_HINT = "domain_hint";
  var X_CLIENT_EXTRA_SKU = "x-client-xtra-sku";
  var BROKER_CLIENT_ID = "brk_client_id";
  var BROKER_REDIRECT_URI = "brk_redirect_uri";
  var INSTANCE_AWARE = "instance_aware";
  var EAR_JWK = "ear_jwk";
  var EAR_JWE_CRYPTO = "ear_jwe_crypto";
  var RESOURCE = "resource";
  var CLI_DATA = "clidata";
  var USER_FEDERATED_IDENTITY_CREDENTIAL = "user_federated_identity_credential";
  var USERNAME = "username";
  var USER_ID = "user_id";
  var FMI_PATH = "fmi_path";
  var ATTRIBUTE_TOKENS = "attribute_tokens";
  var POPUP_ORIGIN_CHECK_DONE = "pocd";

  // node_modules/@azure/msal-common/dist-browser/cache/utils/AccountEntityUtils.mjs
  var AccountEntityUtils_exports = {};
  __export(AccountEntityUtils_exports, {
    createAccountEntity: () => createAccountEntity,
    createAccountEntityFromAccountInfo: () => createAccountEntityFromAccountInfo,
    generateAccountId: () => generateAccountId,
    generateHomeAccountId: () => generateHomeAccountId,
    getAccountInfo: () => getAccountInfo,
    isAccountEntity: () => isAccountEntity,
    isSingleTenant: () => isSingleTenant
  });

  // node_modules/@azure/msal-common/dist-browser/utils/Constants.mjs
  var Constants_exports = {};
  __export(Constants_exports, {
    AADAuthority: () => AADAuthority,
    AAD_INSTANCE_DISCOVERY_ENDPT: () => AAD_INSTANCE_DISCOVERY_ENDPT,
    AAD_TENANT_DOMAIN_SUFFIX: () => AAD_TENANT_DOMAIN_SUFFIX,
    ADFS: () => ADFS,
    APP_METADATA: () => APP_METADATA,
    AUTHORITY_METADATA_CACHE_KEY: () => AUTHORITY_METADATA_CACHE_KEY,
    AUTHORITY_METADATA_REFRESH_TIME_SECONDS: () => AUTHORITY_METADATA_REFRESH_TIME_SECONDS,
    AUTHORIZATION_PENDING: () => AUTHORIZATION_PENDING,
    AZURE_REGION_AUTO_DISCOVER_FLAG: () => AZURE_REGION_AUTO_DISCOVER_FLAG,
    AuthenticationScheme: () => AuthenticationScheme,
    AuthorityMetadataSource: () => AuthorityMetadataSource,
    CACHE_ACCOUNT_TYPE_ADFS: () => CACHE_ACCOUNT_TYPE_ADFS,
    CACHE_ACCOUNT_TYPE_GENERIC: () => CACHE_ACCOUNT_TYPE_GENERIC,
    CACHE_ACCOUNT_TYPE_MSAV1: () => CACHE_ACCOUNT_TYPE_MSAV1,
    CACHE_ACCOUNT_TYPE_MSSTS: () => CACHE_ACCOUNT_TYPE_MSSTS,
    CACHE_KEY_SEPARATOR: () => CACHE_KEY_SEPARATOR,
    CIAM_AUTH_URL: () => CIAM_AUTH_URL,
    CLIENT_INFO: () => CLIENT_INFO2,
    CLIENT_INFO_SEPARATOR: () => CLIENT_INFO_SEPARATOR,
    CLIENT_MISMATCH_ERROR: () => CLIENT_MISMATCH_ERROR,
    CODE_GRANT_TYPE: () => CODE_GRANT_TYPE,
    CONSUMER_UTID: () => CONSUMER_UTID,
    CacheOutcome: () => CacheOutcome,
    CacheType: () => CacheType,
    ClaimsRequestKeys: () => ClaimsRequestKeys,
    CodeChallengeMethodValues: () => CodeChallengeMethodValues,
    CredentialType: () => CredentialType,
    DEFAULT_AUTHORITY: () => DEFAULT_AUTHORITY,
    DEFAULT_AUTHORITY_HOST: () => DEFAULT_AUTHORITY_HOST,
    DEFAULT_COMMON_TENANT: () => DEFAULT_COMMON_TENANT,
    DEFAULT_MAX_THROTTLE_TIME_SECONDS: () => DEFAULT_MAX_THROTTLE_TIME_SECONDS,
    DEFAULT_THROTTLE_TIME_SECONDS: () => DEFAULT_THROTTLE_TIME_SECONDS,
    DEFAULT_TOKEN_RENEWAL_OFFSET_SEC: () => DEFAULT_TOKEN_RENEWAL_OFFSET_SEC,
    EMAIL_SCOPE: () => EMAIL_SCOPE,
    EncodingTypes: () => EncodingTypes,
    FORWARD_SLASH: () => FORWARD_SLASH,
    GrantType: () => GrantType,
    HTTP_BAD_REQUEST: () => HTTP_BAD_REQUEST,
    HTTP_CLIENT_ERROR: () => HTTP_CLIENT_ERROR,
    HTTP_CLIENT_ERROR_RANGE_END: () => HTTP_CLIENT_ERROR_RANGE_END,
    HTTP_CLIENT_ERROR_RANGE_START: () => HTTP_CLIENT_ERROR_RANGE_START,
    HTTP_GATEWAY_TIMEOUT: () => HTTP_GATEWAY_TIMEOUT,
    HTTP_GONE: () => HTTP_GONE,
    HTTP_MULTI_SIDED_ERROR: () => HTTP_MULTI_SIDED_ERROR,
    HTTP_NOT_FOUND: () => HTTP_NOT_FOUND,
    HTTP_REDIRECT: () => HTTP_REDIRECT,
    HTTP_REQUEST_TIMEOUT: () => HTTP_REQUEST_TIMEOUT,
    HTTP_SERVER_ERROR: () => HTTP_SERVER_ERROR,
    HTTP_SERVER_ERROR_RANGE_END: () => HTTP_SERVER_ERROR_RANGE_END,
    HTTP_SERVER_ERROR_RANGE_START: () => HTTP_SERVER_ERROR_RANGE_START,
    HTTP_SERVICE_UNAVAILABLE: () => HTTP_SERVICE_UNAVAILABLE,
    HTTP_SUCCESS: () => HTTP_SUCCESS,
    HTTP_SUCCESS_RANGE_END: () => HTTP_SUCCESS_RANGE_END,
    HTTP_SUCCESS_RANGE_START: () => HTTP_SUCCESS_RANGE_START,
    HTTP_TOO_MANY_REQUESTS: () => HTTP_TOO_MANY_REQUESTS,
    HTTP_UNAUTHORIZED: () => HTTP_UNAUTHORIZED,
    HeaderNames: () => HeaderNames,
    HttpMethod: () => HttpMethod,
    IMDS_ENDPOINT: () => IMDS_ENDPOINT,
    IMDS_TIMEOUT: () => IMDS_TIMEOUT,
    IMDS_VERSION: () => IMDS_VERSION,
    INVALID_GRANT_ERROR: () => INVALID_GRANT_ERROR,
    INVALID_INSTANCE: () => INVALID_INSTANCE,
    JsonWebTokenTypes: () => JsonWebTokenTypes,
    KNOWN_PUBLIC_CLOUDS: () => KNOWN_PUBLIC_CLOUDS,
    NOT_APPLICABLE: () => NOT_APPLICABLE,
    NOT_AVAILABLE: () => NOT_AVAILABLE,
    OAuthResponseType: () => OAuthResponseType,
    OFFLINE_ACCESS_SCOPE: () => OFFLINE_ACCESS_SCOPE,
    OIDC_DEFAULT_SCOPES: () => OIDC_DEFAULT_SCOPES,
    OIDC_SCOPES: () => OIDC_SCOPES,
    ONE_DAY_IN_MS: () => ONE_DAY_IN_MS,
    OPENID_SCOPE: () => OPENID_SCOPE,
    PROFILE_SCOPE: () => PROFILE_SCOPE,
    PasswordGrantConstants: () => PasswordGrantConstants,
    PersistentCacheKeys: () => PersistentCacheKeys,
    PromptValue: () => PromptValue,
    REGIONAL_AUTH_PUBLIC_CLOUD_SUFFIX: () => REGIONAL_AUTH_PUBLIC_CLOUD_SUFFIX,
    RESOURCE_DELIM: () => RESOURCE_DELIM,
    RegionDiscoveryOutcomes: () => RegionDiscoveryOutcomes,
    RegionDiscoverySources: () => RegionDiscoverySources,
    ResponseMode: () => ResponseMode,
    S256_CODE_CHALLENGE_METHOD: () => S256_CODE_CHALLENGE_METHOD,
    SERVER_TELEM_CACHE_KEY: () => SERVER_TELEM_CACHE_KEY,
    SERVER_TELEM_CATEGORY_SEPARATOR: () => SERVER_TELEM_CATEGORY_SEPARATOR,
    SERVER_TELEM_MAX_CACHED_ERRORS: () => SERVER_TELEM_MAX_CACHED_ERRORS,
    SERVER_TELEM_MAX_CUR_HEADER_BYTES: () => SERVER_TELEM_MAX_CUR_HEADER_BYTES,
    SERVER_TELEM_MAX_LAST_HEADER_BYTES: () => SERVER_TELEM_MAX_LAST_HEADER_BYTES,
    SERVER_TELEM_OVERFLOW_FALSE: () => SERVER_TELEM_OVERFLOW_FALSE,
    SERVER_TELEM_OVERFLOW_TRUE: () => SERVER_TELEM_OVERFLOW_TRUE,
    SERVER_TELEM_SCHEMA_VERSION: () => SERVER_TELEM_SCHEMA_VERSION,
    SERVER_TELEM_UNKNOWN_ERROR: () => SERVER_TELEM_UNKNOWN_ERROR,
    SERVER_TELEM_VALUE_SEPARATOR: () => SERVER_TELEM_VALUE_SEPARATOR,
    SHR_NONCE_VALIDITY: () => SHR_NONCE_VALIDITY,
    SKU: () => SKU,
    THE_FAMILY_ID: () => THE_FAMILY_ID,
    THROTTLING_PREFIX: () => THROTTLING_PREFIX,
    URL_FORM_CONTENT_TYPE: () => URL_FORM_CONTENT_TYPE,
    X_MS_LIB_CAPABILITY_VALUE: () => X_MS_LIB_CAPABILITY_VALUE
  });
  var SKU = "msal.js.common";
  var DEFAULT_AUTHORITY = "https://login.microsoftonline.com/common/";
  var DEFAULT_AUTHORITY_HOST = "login.microsoftonline.com";
  var DEFAULT_COMMON_TENANT = "common";
  var ADFS = "adfs";
  var AAD_INSTANCE_DISCOVERY_ENDPT = `${DEFAULT_AUTHORITY}discovery/instance?api-version=1.1&authorization_endpoint=`;
  var CIAM_AUTH_URL = ".ciamlogin.com";
  var AAD_TENANT_DOMAIN_SUFFIX = ".onmicrosoft.com";
  var RESOURCE_DELIM = "|";
  var CONSUMER_UTID = "9188040d-6c67-4c5b-b112-36a304b66dad";
  var OPENID_SCOPE = "openid";
  var PROFILE_SCOPE = "profile";
  var OFFLINE_ACCESS_SCOPE = "offline_access";
  var EMAIL_SCOPE = "email";
  var CODE_GRANT_TYPE = "authorization_code";
  var S256_CODE_CHALLENGE_METHOD = "S256";
  var URL_FORM_CONTENT_TYPE = "application/x-www-form-urlencoded;charset=utf-8";
  var AUTHORIZATION_PENDING = "authorization_pending";
  var NOT_APPLICABLE = "N/A";
  var NOT_AVAILABLE = "Not Available";
  var FORWARD_SLASH = "/";
  var IMDS_ENDPOINT = "http://169.254.169.254/metadata/instance/compute";
  var IMDS_VERSION = "2021-02-01";
  var IMDS_TIMEOUT = 2e3;
  var AZURE_REGION_AUTO_DISCOVER_FLAG = "TryAutoDetect";
  var REGIONAL_AUTH_PUBLIC_CLOUD_SUFFIX = "login.microsoft.com";
  var KNOWN_PUBLIC_CLOUDS = [
    "login.microsoftonline.com",
    "login.windows.net",
    "login.microsoft.com",
    "sts.windows.net"
  ];
  var SHR_NONCE_VALIDITY = 240;
  var INVALID_INSTANCE = "invalid_instance";
  var HTTP_SUCCESS = 200;
  var HTTP_SUCCESS_RANGE_START = 200;
  var HTTP_SUCCESS_RANGE_END = 299;
  var HTTP_REDIRECT = 302;
  var HTTP_CLIENT_ERROR = 400;
  var HTTP_CLIENT_ERROR_RANGE_START = 400;
  var HTTP_BAD_REQUEST = 400;
  var HTTP_UNAUTHORIZED = 401;
  var HTTP_NOT_FOUND = 404;
  var HTTP_REQUEST_TIMEOUT = 408;
  var HTTP_GONE = 410;
  var HTTP_TOO_MANY_REQUESTS = 429;
  var HTTP_CLIENT_ERROR_RANGE_END = 499;
  var HTTP_SERVER_ERROR = 500;
  var HTTP_SERVER_ERROR_RANGE_START = 500;
  var HTTP_SERVICE_UNAVAILABLE = 503;
  var HTTP_GATEWAY_TIMEOUT = 504;
  var HTTP_SERVER_ERROR_RANGE_END = 599;
  var HTTP_MULTI_SIDED_ERROR = 600;
  var HttpMethod = {
    GET: "GET",
    POST: "POST"
  };
  var OIDC_DEFAULT_SCOPES = [
    OPENID_SCOPE,
    PROFILE_SCOPE,
    OFFLINE_ACCESS_SCOPE
  ];
  var OIDC_SCOPES = [...OIDC_DEFAULT_SCOPES, EMAIL_SCOPE];
  var HeaderNames = {
    CONTENT_TYPE: "Content-Type",
    CONTENT_LENGTH: "Content-Length",
    DPOP: "DPoP",
    RETRY_AFTER: "Retry-After",
    CCS_HEADER: "X-AnchorMailbox",
    WWWAuthenticate: "WWW-Authenticate",
    AuthenticationInfo: "Authentication-Info",
    X_MS_REQUEST_ID: "x-ms-request-id",
    X_MS_HTTP_VERSION: "x-ms-httpver"
  };
  var PersistentCacheKeys = {
    ACTIVE_ACCOUNT_FILTERS: "active-account-filters"
    // new cache entry for active_account for a more robust version for browser
  };
  var AADAuthority = {
    COMMON: "common",
    ORGANIZATIONS: "organizations",
    CONSUMERS: "consumers"
  };
  var ClaimsRequestKeys = {
    ACCESS_TOKEN: "access_token",
    XMS_CC: "xms_cc",
    ID_TOKEN: "id_token",
    SIGNIN_STATE: "signin_state",
    LOGIN_HINT: "login_hint",
    TENANT_REGION_SUB_SCOPE: "tenant_region_sub_scope"
  };
  var PromptValue = {
    LOGIN: "login",
    SELECT_ACCOUNT: "select_account",
    CONSENT: "consent",
    NONE: "none",
    CREATE: "create",
    NO_SESSION: "no_session"
  };
  var CodeChallengeMethodValues = {
    PLAIN: "plain",
    S256: "S256"
  };
  var OAuthResponseType = {
    CODE: "code",
    IDTOKEN_TOKEN: "id_token token",
    IDTOKEN_TOKEN_REFRESHTOKEN: "id_token token refresh_token"
  };
  var ResponseMode = {
    QUERY: "query",
    FRAGMENT: "fragment",
    FORM_POST: "form_post"
  };
  var GrantType = {
    IMPLICIT_GRANT: "implicit",
    AUTHORIZATION_CODE_GRANT: "authorization_code",
    CLIENT_CREDENTIALS_GRANT: "client_credentials",
    RESOURCE_OWNER_PASSWORD_GRANT: "password",
    REFRESH_TOKEN_GRANT: "refresh_token",
    DEVICE_CODE_GRANT: "device_code",
    JWT_BEARER: "urn:ietf:params:oauth:grant-type:jwt-bearer",
    USER_FIC: "user_fic"
  };
  var CACHE_ACCOUNT_TYPE_MSSTS = "MSSTS";
  var CACHE_ACCOUNT_TYPE_ADFS = "ADFS";
  var CACHE_ACCOUNT_TYPE_MSAV1 = "MSA";
  var CACHE_ACCOUNT_TYPE_GENERIC = "Generic";
  var CACHE_KEY_SEPARATOR = "-";
  var CLIENT_INFO_SEPARATOR = ".";
  var CredentialType = {
    ID_TOKEN: "IdToken",
    ACCESS_TOKEN: "AccessToken",
    ACCESS_TOKEN_WITH_AUTH_SCHEME: "AccessToken_With_AuthScheme",
    REFRESH_TOKEN: "RefreshToken"
  };
  var CacheType = {
    ADFS: 1001,
    MSA: 1002,
    MSSTS: 1003,
    GENERIC: 1004,
    ACCESS_TOKEN: 2001,
    REFRESH_TOKEN: 2002,
    ID_TOKEN: 2003,
    APP_METADATA: 3001,
    UNDEFINED: 9999
  };
  var APP_METADATA = "appmetadata";
  var CLIENT_INFO2 = "client_info";
  var THE_FAMILY_ID = "1";
  var AUTHORITY_METADATA_CACHE_KEY = "authority-metadata";
  var AUTHORITY_METADATA_REFRESH_TIME_SECONDS = 3600 * 24;
  var AuthorityMetadataSource = {
    CONFIG: "config",
    CACHE: "cache",
    NETWORK: "network",
    HARDCODED_VALUES: "hardcoded_values"
  };
  var SERVER_TELEM_SCHEMA_VERSION = 5;
  var SERVER_TELEM_MAX_CUR_HEADER_BYTES = 80;
  var SERVER_TELEM_MAX_LAST_HEADER_BYTES = 330;
  var SERVER_TELEM_MAX_CACHED_ERRORS = 50;
  var SERVER_TELEM_CACHE_KEY = "server-telemetry";
  var SERVER_TELEM_CATEGORY_SEPARATOR = "|";
  var SERVER_TELEM_VALUE_SEPARATOR = ",";
  var SERVER_TELEM_OVERFLOW_TRUE = "1";
  var SERVER_TELEM_OVERFLOW_FALSE = "0";
  var SERVER_TELEM_UNKNOWN_ERROR = "unknown_error";
  var AuthenticationScheme = {
    BEARER: "Bearer",
    POP: "pop",
    DPOP: "DPoP",
    SSH: "ssh-cert"
  };
  var DEFAULT_THROTTLE_TIME_SECONDS = 60;
  var DEFAULT_MAX_THROTTLE_TIME_SECONDS = 3600;
  var THROTTLING_PREFIX = "throttling";
  var X_MS_LIB_CAPABILITY_VALUE = "retry-after, h429";
  var INVALID_GRANT_ERROR = "invalid_grant";
  var CLIENT_MISMATCH_ERROR = "client_mismatch";
  var PasswordGrantConstants = {
    username: "username",
    password: "password"
  };
  var RegionDiscoverySources = {
    FAILED_AUTO_DETECTION: "1",
    INTERNAL_CACHE: "2",
    ENVIRONMENT_VARIABLE: "3",
    IMDS: "4"
  };
  var RegionDiscoveryOutcomes = {
    CONFIGURED_MATCHES_DETECTED: "1",
    CONFIGURED_NO_AUTO_DETECTION: "2",
    CONFIGURED_NOT_DETECTED: "3",
    AUTO_DETECTION_REQUESTED_SUCCESSFUL: "4",
    AUTO_DETECTION_REQUESTED_FAILED: "5"
  };
  var CacheOutcome = {
    // When a token is found in the cache or the cache is not supposed to be hit when making the request
    NOT_APPLICABLE: "0",
    // When the token request goes to the identity provider because force_refresh was set to true. Also occurs if claims were requested
    FORCE_REFRESH_OR_CLAIMS: "1",
    // When the token request goes to the identity provider because no cached access token exists
    NO_CACHED_ACCESS_TOKEN: "2",
    // When the token request goes to the identity provider because cached access token expired
    CACHED_ACCESS_TOKEN_EXPIRED: "3",
    // When the token request goes to the identity provider because refresh_in was used and the existing token needs to be refreshed
    PROACTIVELY_REFRESHED: "4"
  };
  var JsonWebTokenTypes = {
    Jwt: "JWT",
    Jwk: "JWK",
    Pop: "pop",
    Dpop: "dpop+jwt"
  };
  var ONE_DAY_IN_MS = 864e5;
  var DEFAULT_TOKEN_RENEWAL_OFFSET_SEC = 300;
  var EncodingTypes = {
    BASE64: "base64",
    HEX: "hex",
    UTF8: "utf-8"
  };

  // node_modules/@azure/msal-common/dist-browser/error/AuthError.mjs
  function getDefaultErrorMessage(code) {
    return `See https://aka.ms/msal.js.errors#${code} for details`;
  }
  var AuthError = class _AuthError extends Error {
    constructor(errorCode, correlationId, errorMessage, suberror) {
      const message = errorMessage || (errorCode ? getDefaultErrorMessage(errorCode) : "");
      const errorString = message ? `${errorCode}: ${message}` : errorCode;
      super(errorString);
      Object.setPrototypeOf(this, _AuthError.prototype);
      this.errorCode = errorCode || "";
      this.errorMessage = message || "";
      this.subError = suberror || "";
      this.correlationId = correlationId;
      this.name = "AuthError";
    }
  };
  function createAuthError(code, correlationId, additionalMessage) {
    return new AuthError(code, correlationId, additionalMessage || getDefaultErrorMessage(code));
  }

  // node_modules/@azure/msal-common/dist-browser/error/ClientAuthError.mjs
  var ClientAuthError = class _ClientAuthError extends AuthError {
    constructor(errorCode, correlationId, additionalMessage) {
      super(errorCode, correlationId, additionalMessage);
      this.name = "ClientAuthError";
      Object.setPrototypeOf(this, _ClientAuthError.prototype);
    }
  };
  function createClientAuthError(errorCode, correlationId, additionalMessage) {
    return new ClientAuthError(errorCode, correlationId, additionalMessage);
  }

  // node_modules/@azure/msal-common/dist-browser/error/ClientAuthErrorCodes.mjs
  var ClientAuthErrorCodes_exports = {};
  __export(ClientAuthErrorCodes_exports, {
    authorizationCodeMissingFromServerResponse: () => authorizationCodeMissingFromServerResponse,
    bindingKeyNotRemoved: () => bindingKeyNotRemoved,
    cannotAppendScopeSet: () => cannotAppendScopeSet,
    cannotRemoveEmptyScope: () => cannotRemoveEmptyScope,
    clientInfoDecodingError: () => clientInfoDecodingError,
    clientInfoEmptyError: () => clientInfoEmptyError,
    dpopTokenTypeMismatch: () => dpopTokenTypeMismatch,
    emptyInputScopeSet: () => emptyInputScopeSet,
    endSessionEndpointNotSupported: () => endSessionEndpointNotSupported,
    endpointResolutionError: () => endpointResolutionError,
    hashNotDeserialized: () => hashNotDeserialized,
    invalidCacheEnvironment: () => invalidCacheEnvironment,
    invalidCacheRecord: () => invalidCacheRecord,
    invalidState: () => invalidState,
    keyIdMissing: () => keyIdMissing,
    methodNotImplemented: () => methodNotImplemented,
    misplacedResourceParam: () => misplacedResourceParam,
    multipleMatchingAppMetadata: () => multipleMatchingAppMetadata,
    multipleMatchingTokens: () => multipleMatchingTokens,
    nestedAppAuthBridgeDisabled: () => nestedAppAuthBridgeDisabled,
    networkError: () => networkError,
    noAccountFound: () => noAccountFound,
    noAccountInSilentRequest: () => noAccountInSilentRequest,
    noCryptoObject: () => noCryptoObject,
    noNetworkConnectivity: () => noNetworkConnectivity,
    nonceMismatch: () => nonceMismatch,
    nullOrEmptyToken: () => nullOrEmptyToken,
    openIdConfigError: () => openIdConfigError,
    platformBrokerError: () => platformBrokerError,
    requestCannotBeMade: () => requestCannotBeMade,
    resourceParameterRequired: () => resourceParameterRequired,
    stateMismatch: () => stateMismatch,
    stateNotFound: () => stateNotFound,
    tokenClaimsCnfRequiredForSignedJwt: () => tokenClaimsCnfRequiredForSignedJwt,
    tokenParsingError: () => tokenParsingError,
    tokenRefreshRequired: () => tokenRefreshRequired,
    unexpectedCredentialType: () => unexpectedCredentialType,
    userCanceled: () => userCanceled
  });
  var clientInfoDecodingError = "client_info_decoding_error";
  var clientInfoEmptyError = "client_info_empty_error";
  var tokenParsingError = "token_parsing_error";
  var nullOrEmptyToken = "null_or_empty_token";
  var endpointResolutionError = "endpoints_resolution_error";
  var networkError = "network_error";
  var openIdConfigError = "openid_config_error";
  var hashNotDeserialized = "hash_not_deserialized";
  var invalidState = "invalid_state";
  var stateMismatch = "state_mismatch";
  var stateNotFound = "state_not_found";
  var nonceMismatch = "nonce_mismatch";
  var multipleMatchingTokens = "multiple_matching_tokens";
  var multipleMatchingAppMetadata = "multiple_matching_appMetadata";
  var requestCannotBeMade = "request_cannot_be_made";
  var cannotRemoveEmptyScope = "cannot_remove_empty_scope";
  var cannotAppendScopeSet = "cannot_append_scopeset";
  var emptyInputScopeSet = "empty_input_scopeset";
  var noAccountInSilentRequest = "no_account_in_silent_request";
  var invalidCacheRecord = "invalid_cache_record";
  var invalidCacheEnvironment = "invalid_cache_environment";
  var noAccountFound = "no_account_found";
  var noCryptoObject = "no_crypto_object";
  var unexpectedCredentialType = "unexpected_credential_type";
  var dpopTokenTypeMismatch = "dpop_token_type_mismatch";
  var tokenRefreshRequired = "token_refresh_required";
  var tokenClaimsCnfRequiredForSignedJwt = "token_claims_cnf_required_for_signedjwt";
  var authorizationCodeMissingFromServerResponse = "authorization_code_missing_from_server_response";
  var bindingKeyNotRemoved = "binding_key_not_removed";
  var endSessionEndpointNotSupported = "end_session_endpoint_not_supported";
  var keyIdMissing = "key_id_missing";
  var noNetworkConnectivity = "no_network_connectivity";
  var userCanceled = "user_canceled";
  var methodNotImplemented = "method_not_implemented";
  var nestedAppAuthBridgeDisabled = "nested_app_auth_bridge_disabled";
  var platformBrokerError = "platform_broker_error";
  var resourceParameterRequired = "resource_parameter_required";
  var misplacedResourceParam = "misplaced_resource_parameter";

  // node_modules/@azure/msal-common/dist-browser/account/ClientInfo.mjs
  function buildClientInfo(rawClientInfo, base64Decode2) {
    if (!rawClientInfo) {
      throw createClientAuthError(clientInfoEmptyError, "");
    }
    try {
      const decodedClientInfo = base64Decode2(rawClientInfo);
      return JSON.parse(decodedClientInfo);
    } catch (e) {
      throw createClientAuthError(clientInfoDecodingError, "");
    }
  }
  function buildClientInfoFromHomeAccountId(homeAccountId) {
    if (!homeAccountId) {
      throw createClientAuthError(clientInfoDecodingError, "");
    }
    const clientInfoParts = homeAccountId.split(CLIENT_INFO_SEPARATOR, 2);
    return {
      uid: clientInfoParts[0],
      utid: clientInfoParts.length < 2 ? "" : clientInfoParts[1]
    };
  }

  // node_modules/@azure/msal-common/dist-browser/account/AuthToken.mjs
  var AuthToken_exports = {};
  __export(AuthToken_exports, {
    extractTokenClaims: () => extractTokenClaims,
    getJWSPayload: () => getJWSPayload,
    isKmsi: () => isKmsi
  });
  function extractTokenClaims(encodedToken, base64Decode2, correlationId) {
    const jswPayload = getJWSPayload(encodedToken, correlationId);
    try {
      const base64Decoded = base64Decode2(jswPayload);
      return JSON.parse(base64Decoded);
    } catch (err) {
      throw createClientAuthError(tokenParsingError, correlationId);
    }
  }
  function isKmsi(idTokenClaims) {
    if (!idTokenClaims.signin_state) {
      return false;
    }
    const kmsiClaims = ["kmsi", "dvc_dmjd"];
    return idTokenClaims.signin_state.some((value) => kmsiClaims.includes(value.trim().toLowerCase()));
  }
  function getJWSPayload(authToken, correlationId) {
    if (!authToken) {
      throw createClientAuthError(nullOrEmptyToken, correlationId);
    }
    const tokenPartsRegex = /^([^\.\s]*)\.([^\.\s]+)\.([^\.\s]*)$/;
    const matches = tokenPartsRegex.exec(authToken);
    if (!matches || matches.length < 4) {
      throw createClientAuthError(tokenParsingError, correlationId);
    }
    return matches[2];
  }

  // node_modules/@azure/msal-common/dist-browser/account/AccountInfo.mjs
  function tenantIdMatchesHomeTenant(tenantId, homeAccountId) {
    return !!tenantId && !!homeAccountId && tenantId === homeAccountId.split(".")[1];
  }
  function buildTenantProfile(homeAccountId, localAccountId, tenantId, nativeAccountId, idTokenClaims) {
    if (idTokenClaims) {
      const { oid, sub, tid, name: name3, tfp, acr, preferred_username, upn, login_hint } = idTokenClaims;
      const tenantId2 = tid || tfp || acr || "";
      return __spreadValues({
        tenantId: tenantId2,
        localAccountId: oid || sub || "",
        name: name3,
        username: preferred_username || upn || "",
        loginHint: login_hint,
        isHomeTenant: tenantIdMatchesHomeTenant(tenantId2, homeAccountId),
        upn
      }, nativeAccountId && { nativeAccountId });
    } else {
      return __spreadValues({
        tenantId,
        localAccountId,
        username: "",
        isHomeTenant: tenantIdMatchesHomeTenant(tenantId, homeAccountId)
      }, nativeAccountId && { nativeAccountId });
    }
  }
  function updateAccountTenantProfileData(baseAccountInfo, tenantProfile, idTokenClaims, idTokenSecret) {
    let updatedAccountInfo = baseAccountInfo;
    if (tenantProfile) {
      const _a = tenantProfile, { isHomeTenant } = _a, tenantProfileOverride = __objRest(_a, ["isHomeTenant"]);
      updatedAccountInfo = __spreadValues(__spreadValues({}, baseAccountInfo), tenantProfileOverride);
    }
    if (idTokenClaims) {
      const _b = buildTenantProfile(baseAccountInfo.homeAccountId, baseAccountInfo.localAccountId, baseAccountInfo.tenantId, updatedAccountInfo.nativeAccountId, idTokenClaims), { isHomeTenant } = _b, claimsSourcedTenantProfile = __objRest(_b, ["isHomeTenant"]);
      updatedAccountInfo = __spreadProps(__spreadValues(__spreadValues({}, updatedAccountInfo), claimsSourcedTenantProfile), {
        idTokenClaims,
        idToken: idTokenSecret,
        kmsi: isKmsi(idTokenClaims)
      });
      return updatedAccountInfo;
    }
    return updatedAccountInfo;
  }

  // node_modules/@azure/msal-common/dist-browser/authority/AuthorityType.mjs
  var AuthorityType = {
    Default: 0,
    Adfs: 1,
    Ciam: 3
  };

  // node_modules/@azure/msal-common/dist-browser/account/TokenClaims.mjs
  function getTenantIdFromIdTokenClaims(idTokenClaims) {
    if (idTokenClaims) {
      const tenantId = idTokenClaims.tid || idTokenClaims.tfp || idTokenClaims.acr;
      return tenantId || null;
    }
    return null;
  }

  // node_modules/@azure/msal-common/dist-browser/authority/ProtocolMode.mjs
  var ProtocolMode = {
    /**
     * Auth Code + PKCE with Entra ID (formerly AAD) specific optimizations and features
     */
    AAD: "AAD",
    /**
     * Auth Code + PKCE without Entra ID specific optimizations and features. For use only with non-Microsoft owned authorities.
     * Support is limited for this mode.
     */
    OIDC: "OIDC",
    /**
     * Encrypted Authorize Response (EAR) with Entra ID specific optimizations and features
     */
    EAR: "EAR"
  };

  // node_modules/@azure/msal-common/dist-browser/cache/utils/AccountEntityUtils.mjs
  function generateAccountId(accountEntity) {
    const accountId = [
      accountEntity.homeAccountId,
      accountEntity.environment
    ];
    return accountId.join(CACHE_KEY_SEPARATOR).toLowerCase();
  }
  function getAccountInfo(accountEntity) {
    const tenantProfiles = accountEntity.tenantProfiles || [];
    if (tenantProfiles.length === 0 && accountEntity.realm && accountEntity.localAccountId) {
      tenantProfiles.push(buildTenantProfile(accountEntity.homeAccountId, accountEntity.localAccountId, accountEntity.realm, accountEntity.nativeAccountId));
    }
    const homeTenantProfile = tenantProfiles.find((tp) => tp.tenantId === accountEntity.realm);
    const nativeAccountId = (homeTenantProfile == null ? void 0 : homeTenantProfile.nativeAccountId) || accountEntity.nativeAccountId;
    return {
      homeAccountId: accountEntity.homeAccountId,
      environment: accountEntity.environment,
      tenantId: accountEntity.realm,
      username: accountEntity.username,
      localAccountId: accountEntity.localAccountId,
      loginHint: accountEntity.loginHint,
      name: accountEntity.name,
      nativeAccountId,
      authorityType: accountEntity.authorityType,
      // Deserialize tenant profiles array into a Map
      tenantProfiles: new Map(tenantProfiles.map((tenantProfile) => {
        return [tenantProfile.tenantId, tenantProfile];
      })),
      dataBoundary: accountEntity.dataBoundary
    };
  }
  function isSingleTenant(accountEntity) {
    return !accountEntity.tenantProfiles;
  }
  function createAccountEntity(accountDetails, authority, correlationId, base64Decode2) {
    var _a, _b, _c, _d, _e, _f, _g;
    let authorityType;
    if (authority.authorityType === AuthorityType.Adfs) {
      authorityType = CACHE_ACCOUNT_TYPE_ADFS;
    } else if (authority.protocolMode === ProtocolMode.OIDC) {
      authorityType = CACHE_ACCOUNT_TYPE_GENERIC;
    } else {
      authorityType = CACHE_ACCOUNT_TYPE_MSSTS;
    }
    let clientInfo;
    let dataBoundary;
    if (accountDetails.clientInfo && base64Decode2) {
      clientInfo = buildClientInfo(accountDetails.clientInfo, base64Decode2);
      if (clientInfo.xms_tdbr) {
        dataBoundary = clientInfo.xms_tdbr === "EU" ? "EU" : "None";
      }
    }
    const env = accountDetails.environment || authority && authority.getPreferredCache();
    if (!env) {
      throw createClientAuthError(invalidCacheEnvironment, correlationId);
    }
    const preferredUsername = ((_a = accountDetails.idTokenClaims) == null ? void 0 : _a.preferred_username) || ((_b = accountDetails.idTokenClaims) == null ? void 0 : _b.upn);
    const email = ((_c = accountDetails.idTokenClaims) == null ? void 0 : _c.emails) ? accountDetails.idTokenClaims.emails[0] : null;
    const username = preferredUsername || email || "";
    const loginHint = (_d = accountDetails.idTokenClaims) == null ? void 0 : _d.login_hint;
    const realm = (clientInfo == null ? void 0 : clientInfo.utid) || getTenantIdFromIdTokenClaims(accountDetails.idTokenClaims) || "";
    const localAccountId = (clientInfo == null ? void 0 : clientInfo.uid) || ((_e = accountDetails.idTokenClaims) == null ? void 0 : _e.oid) || ((_f = accountDetails.idTokenClaims) == null ? void 0 : _f.sub) || "";
    let tenantProfiles;
    if (accountDetails.tenantProfiles) {
      tenantProfiles = accountDetails.tenantProfiles;
    } else {
      const tenantProfile = buildTenantProfile(accountDetails.homeAccountId, localAccountId, realm, accountDetails.nativeAccountId, accountDetails.idTokenClaims);
      tenantProfiles = [tenantProfile];
    }
    return {
      homeAccountId: accountDetails.homeAccountId,
      environment: env,
      realm,
      localAccountId,
      username,
      authorityType,
      loginHint,
      clientInfo: accountDetails.clientInfo,
      name: ((_g = accountDetails.idTokenClaims) == null ? void 0 : _g.name) || "",
      lastModificationTime: void 0,
      lastModificationApp: void 0,
      cloudGraphHostName: accountDetails.cloudGraphHostName,
      msGraphHost: accountDetails.msGraphHost,
      nativeAccountId: accountDetails.nativeAccountId,
      tenantProfiles,
      dataBoundary
    };
  }
  function createAccountEntityFromAccountInfo(accountInfo, cloudGraphHostName, msGraphHost) {
    var _a;
    const tenantProfiles = Array.from(((_a = accountInfo.tenantProfiles) == null ? void 0 : _a.values()) || []);
    if (tenantProfiles.length === 0 && accountInfo.tenantId && accountInfo.localAccountId) {
      tenantProfiles.push(buildTenantProfile(accountInfo.homeAccountId, accountInfo.localAccountId, accountInfo.tenantId, accountInfo.nativeAccountId, accountInfo.idTokenClaims));
    } else if (accountInfo.nativeAccountId) {
      const matchingProfile = tenantProfiles.find((tp) => tp.tenantId === accountInfo.tenantId);
      if (matchingProfile && !matchingProfile.nativeAccountId) {
        matchingProfile.nativeAccountId = accountInfo.nativeAccountId;
      }
    }
    return {
      authorityType: accountInfo.authorityType || CACHE_ACCOUNT_TYPE_GENERIC,
      homeAccountId: accountInfo.homeAccountId,
      localAccountId: accountInfo.localAccountId,
      nativeAccountId: accountInfo.nativeAccountId,
      realm: accountInfo.tenantId,
      environment: accountInfo.environment,
      username: accountInfo.username,
      loginHint: accountInfo.loginHint,
      name: accountInfo.name,
      cloudGraphHostName,
      msGraphHost,
      tenantProfiles,
      dataBoundary: accountInfo.dataBoundary
    };
  }
  function generateHomeAccountId(serverClientInfo, authType, logger, cryptoObj, correlationId, idTokenClaims) {
    if (authType !== AuthorityType.Adfs) {
      if (serverClientInfo) {
        try {
          const clientInfo = buildClientInfo(serverClientInfo, cryptoObj.base64Decode);
          if (clientInfo.uid && clientInfo.utid) {
            return `${clientInfo.uid}.${clientInfo.utid}`;
          }
        } catch (e) {
        }
      }
      logger.warning("1ub6wv", correlationId);
    }
    return (idTokenClaims == null ? void 0 : idTokenClaims.sub) || "";
  }
  function isAccountEntity(entity) {
    if (!entity) {
      return false;
    }
    return entity.hasOwnProperty("homeAccountId") && entity.hasOwnProperty("environment") && entity.hasOwnProperty("realm") && entity.hasOwnProperty("localAccountId") && entity.hasOwnProperty("username") && entity.hasOwnProperty("authorityType");
  }

  // node_modules/@azure/msal-common/dist-browser/error/AuthErrorCodes.mjs
  var AuthErrorCodes_exports = {};
  __export(AuthErrorCodes_exports, {
    postRequestFailed: () => postRequestFailed,
    unexpectedError: () => unexpectedError
  });
  var unexpectedError = "unexpected_error";
  var postRequestFailed = "post_request_failed";

  // node_modules/@azure/msal-common/dist-browser/error/ClientConfigurationError.mjs
  var ClientConfigurationError = class _ClientConfigurationError extends AuthError {
    constructor(errorCode, correlationId) {
      super(errorCode, correlationId);
      this.name = "ClientConfigurationError";
      Object.setPrototypeOf(this, _ClientConfigurationError.prototype);
    }
  };
  function createClientConfigurationError(errorCode, correlationId) {
    return new ClientConfigurationError(errorCode, correlationId);
  }

  // node_modules/@azure/msal-common/dist-browser/network/ResponseHeaders.mjs
  var normalizedHeaderRecords = /* @__PURE__ */ new WeakSet();
  function normalizeResponseHeaders(headers) {
    if (normalizedHeaderRecords.has(headers)) {
      return headers;
    }
    const normalized = Object.fromEntries(Object.entries(headers).map(([name3, value]) => [
      name3.toLowerCase(),
      value
    ]));
    normalizedHeaderRecords.add(normalized);
    return normalized;
  }
  function getResponseHeader(headers, name3) {
    const key = name3.toLowerCase();
    if (Object.prototype.hasOwnProperty.call(headers, key)) {
      return headers[key];
    }
    if (normalizedHeaderRecords.has(headers)) {
      return void 0;
    }
    const headerName = Object.keys(headers).find((header) => header.toLowerCase() === key);
    return headerName === void 0 ? void 0 : headers[headerName];
  }

  // node_modules/@azure/msal-common/dist-browser/error/ClientConfigurationErrorCodes.mjs
  var ClientConfigurationErrorCodes_exports = {};
  __export(ClientConfigurationErrorCodes_exports, {
    authorityMismatch: () => authorityMismatch,
    authorityUriInsecure: () => authorityUriInsecure,
    cannotAllowPlatformBroker: () => cannotAllowPlatformBroker,
    cannotSetOIDCOptions: () => cannotSetOIDCOptions,
    claimsRequestParsingError: () => claimsRequestParsingError,
    dpopMissingResourceContext: () => dpopMissingResourceContext,
    emptyInputScopesError: () => emptyInputScopesError,
    invalidAuthenticationHeader: () => invalidAuthenticationHeader,
    invalidAuthorityMetadata: () => invalidAuthorityMetadata,
    invalidClaims: () => invalidClaims,
    invalidCloudDiscoveryMetadata: () => invalidCloudDiscoveryMetadata,
    invalidCodeChallengeMethod: () => invalidCodeChallengeMethod,
    invalidDpopHtm: () => invalidDpopHtm,
    invalidDpopHtu: () => invalidDpopHtu,
    invalidDpopNonce: () => invalidDpopNonce,
    invalidPlatformBrokerConfiguration: () => invalidPlatformBrokerConfiguration,
    invalidRequestMethodForEAR: () => invalidRequestMethodForEAR,
    invalidResponseMode: () => invalidResponseMode,
    issuerValidationFailed: () => issuerValidationFailed,
    logoutRequestEmpty: () => logoutRequestEmpty,
    missingNonceAuthenticationHeader: () => missingNonceAuthenticationHeader,
    missingSshJwk: () => missingSshJwk,
    missingSshKid: () => missingSshKid,
    pkceParamsMissing: () => pkceParamsMissing,
    redirectUriEmpty: () => redirectUriEmpty,
    tokenRequestEmpty: () => tokenRequestEmpty,
    unsupportedAuthenticationScheme: () => unsupportedAuthenticationScheme,
    untrustedAuthority: () => untrustedAuthority,
    urlEmptyError: () => urlEmptyError,
    urlParseError: () => urlParseError
  });
  var redirectUriEmpty = "redirect_uri_empty";
  var claimsRequestParsingError = "claims_request_parsing_error";
  var authorityUriInsecure = "authority_uri_insecure";
  var urlParseError = "url_parse_error";
  var urlEmptyError = "empty_url_error";
  var emptyInputScopesError = "empty_input_scopes_error";
  var invalidClaims = "invalid_claims";
  var tokenRequestEmpty = "token_request_empty";
  var logoutRequestEmpty = "logout_request_empty";
  var invalidCodeChallengeMethod = "invalid_code_challenge_method";
  var pkceParamsMissing = "pkce_params_missing";
  var invalidCloudDiscoveryMetadata = "invalid_cloud_discovery_metadata";
  var invalidAuthorityMetadata = "invalid_authority_metadata";
  var untrustedAuthority = "untrusted_authority";
  var missingSshJwk = "missing_ssh_jwk";
  var missingSshKid = "missing_ssh_kid";
  var unsupportedAuthenticationScheme = "unsupported_authentication_scheme";
  var missingNonceAuthenticationHeader = "missing_nonce_authentication_header";
  var invalidAuthenticationHeader = "invalid_authentication_header";
  var cannotSetOIDCOptions = "cannot_set_OIDCOptions";
  var cannotAllowPlatformBroker = "cannot_allow_platform_broker";
  var authorityMismatch = "authority_mismatch";
  var invalidRequestMethodForEAR = "invalid_request_method_for_EAR";
  var invalidPlatformBrokerConfiguration = "invalid_platform_broker_configuration";
  var issuerValidationFailed = "issuer_validation_failed";
  var invalidResponseMode = "invalid_response_mode";
  var invalidDpopHtm = "invalid_dpop_htm";
  var invalidDpopHtu = "invalid_dpop_htu";
  var invalidDpopNonce = "invalid_dpop_nonce";
  var dpopMissingResourceContext = "dpop_missing_resource_context";

  // node_modules/@azure/msal-common/dist-browser/authority/OpenIdConfigResponse.mjs
  function isOpenIdConfigResponse(response) {
    return response.hasOwnProperty("authorization_endpoint") && response.hasOwnProperty("token_endpoint") && response.hasOwnProperty("issuer") && response.hasOwnProperty("jwks_uri");
  }

  // node_modules/@azure/msal-common/dist-browser/utils/StringUtils.mjs
  var StringUtils = class {
    /**
     * Check if stringified object is empty
     * @param strObj
     */
    static isEmptyObj(strObj) {
      if (strObj) {
        try {
          const obj = JSON.parse(strObj);
          return Object.keys(obj).length === 0;
        } catch (e) {
        }
      }
      return true;
    }
    static startsWith(str, search) {
      return str.indexOf(search) === 0;
    }
    static endsWith(str, search) {
      return str.length >= search.length && str.lastIndexOf(search) === str.length - search.length;
    }
    /**
     * Parses string into an object.
     *
     * @param query
     */
    static queryStringToObject(query) {
      const obj = {};
      const params = query.split("&");
      const decode = (s) => decodeURIComponent(s.replace(/\+/g, " "));
      params.forEach((pair) => {
        if (pair.trim()) {
          const [key, value] = pair.split(/=(.+)/g, 2);
          if (key && value) {
            obj[decode(key)] = decode(value);
          }
        }
      });
      return obj;
    }
    /**
     * Trims entries in an array.
     *
     * @param arr
     */
    static trimArrayEntries(arr) {
      return arr.map((entry) => entry.trim());
    }
    /**
     * Removes empty strings from array
     * @param arr
     */
    static removeEmptyStringsFromArray(arr) {
      return arr.filter((entry) => {
        return !!entry;
      });
    }
    /**
     * Attempts to parse a string into JSON
     * @param str
     */
    static jsonParseHelper(str) {
      try {
        return JSON.parse(str);
      } catch (e) {
        return null;
      }
    }
  };

  // node_modules/@azure/msal-common/dist-browser/url/UrlString.mjs
  var UNSAFE_AUTHORITY = /[\x00-\x20\x7f\\@]/;
  var DEFAULT_PORTS = {
    "https:": ":443",
    "http:": ":80"
  };
  var UrlString = class _UrlString {
    get urlString() {
      return this._urlString;
    }
    constructor(url, correlationId) {
      this._urlString = url;
      this.correlationId = correlationId;
      if (!this._urlString) {
        throw createClientConfigurationError(urlEmptyError, correlationId);
      }
      if (!url.includes("#")) {
        this._urlString = _UrlString.canonicalizeUri(url);
      }
    }
    /**
     * Ensure urls are lower case and end with a / character.
     * @param url
     */
    static canonicalizeUri(url) {
      if (url) {
        let lowerCaseUrl = url.toLowerCase();
        if (StringUtils.endsWith(lowerCaseUrl, "?")) {
          lowerCaseUrl = lowerCaseUrl.slice(0, -1);
        } else if (StringUtils.endsWith(lowerCaseUrl, "?/")) {
          lowerCaseUrl = lowerCaseUrl.slice(0, -2);
        }
        if (!StringUtils.endsWith(lowerCaseUrl, "/")) {
          lowerCaseUrl += "/";
        }
        return lowerCaseUrl;
      }
      return url;
    }
    /**
     * Throws if urlString passed is not a valid authority URI string.
     */
    validateAsUri() {
      let components;
      try {
        components = this.getUrlComponents();
      } catch (e) {
        throw createClientConfigurationError(urlParseError, this.correlationId);
      }
      if (!components.HostNameAndPort || !components.PathSegments) {
        throw createClientConfigurationError(urlParseError, this.correlationId);
      }
      if (!components.Protocol || components.Protocol.toLowerCase() !== "https:") {
        throw createClientConfigurationError(authorityUriInsecure, this.correlationId);
      }
    }
    /**
     * Given a url and a query string return the url with provided query string appended
     * @param url
     * @param queryString
     */
    static appendQueryString(url, queryString) {
      if (!queryString) {
        return url;
      }
      return url.indexOf("?") < 0 ? `${url}?${queryString}` : `${url}&${queryString}`;
    }
    /**
     * Returns a url with the hash removed
     * @param url
     */
    static removeHashFromUrl(url) {
      return _UrlString.canonicalizeUri(url.split("#")[0]);
    }
    /**
     * Given a url like https://a:b/common/d?e=f#g, and a tenantId, returns https://a:b/tenantId/d
     * @param href The url
     * @param tenantId The tenant id to replace
     */
    replaceTenantPath(tenantId) {
      const urlObject = this.getUrlComponents();
      const pathArray = urlObject.PathSegments;
      if (tenantId && pathArray.length !== 0 && (pathArray[0] === AADAuthority.COMMON || pathArray[0] === AADAuthority.ORGANIZATIONS)) {
        pathArray[0] = tenantId;
      }
      return _UrlString.constructAuthorityUriFromObject(urlObject, this.correlationId);
    }
    /**
     * Parses out the components from a url string.
     * @returns An object with the various components. Please cache this value insted of calling this multiple times on the same url.
     */
    getUrlComponents() {
      var _a, _b;
      const regEx = RegExp("^(([^:/?#]+):)?(//([^/?#]*))?([^?#]*)(\\?([^#]*))?(#(.*))?");
      const match = this.urlString.match(regEx);
      if (!match) {
        throw createClientConfigurationError(urlParseError, this.correlationId);
      }
      const urlComponents = {
        Protocol: match[1],
        HostNameAndPort: match[4],
        AbsolutePath: match[5],
        QueryString: match[7]
      };
      let parsedUrl;
      try {
        parsedUrl = new URL(this.urlString);
      } catch (e) {
        throw createClientConfigurationError(urlParseError, this.correlationId);
      }
      const host = (_a = urlComponents.HostNameAndPort) == null ? void 0 : _a.toLowerCase();
      const schemeAndAuthority = `${urlComponents.Protocol}//${host}`;
      const defaultPort = (_b = DEFAULT_PORTS[parsedUrl.protocol]) != null ? _b : "";
      const hostMatches = host === parsedUrl.host || host === `${parsedUrl.host}${defaultPort}` || (host == null ? void 0 : host.startsWith("[")) && new URL(`${urlComponents.Protocol}//${host}`).host === parsedUrl.host;
      if (UNSAFE_AUTHORITY.test(schemeAndAuthority) || !hostMatches) {
        throw createClientConfigurationError(urlParseError, this.correlationId);
      }
      let pathSegments = urlComponents.AbsolutePath.split("/");
      pathSegments = pathSegments.filter((val) => val && val.length > 0);
      urlComponents.PathSegments = pathSegments;
      if (urlComponents.QueryString && urlComponents.QueryString.endsWith("/")) {
        urlComponents.QueryString = urlComponents.QueryString.substring(0, urlComponents.QueryString.length - 1);
      }
      return urlComponents;
    }
    static getDomainFromUrl(url, correlationId) {
      const regEx = RegExp("^([^:/?#]+://)?([^/?#]*)");
      const match = url.match(regEx);
      if (!match) {
        throw createClientConfigurationError(urlParseError, correlationId);
      }
      return match[2];
    }
    static getAbsoluteUrl(relativeUrl, baseUrl, correlationId) {
      if (relativeUrl[0] === FORWARD_SLASH) {
        const url = new _UrlString(baseUrl, correlationId);
        const baseComponents = url.getUrlComponents();
        return baseComponents.Protocol + "//" + baseComponents.HostNameAndPort + relativeUrl;
      }
      return relativeUrl;
    }
    static constructAuthorityUriFromObject(urlObject, correlationId) {
      return new _UrlString(urlObject.Protocol + "//" + urlObject.HostNameAndPort + "/" + urlObject.PathSegments.join("/"), correlationId);
    }
  };

  // node_modules/@azure/msal-common/dist-browser/authority/AuthorityMetadata.mjs
  var endpointHosts = [
    { host: "login.microsoftonline.com" },
    { host: "login.partner.microsoftonline.cn" },
    { host: "login.microsoftonline.us" },
    { host: "login.sovcloud-identity.fr" },
    { host: "login.sovcloud-identity.de" },
    { host: "login.sovcloud-identity.sg" }
  ];
  function buildOpenIdConfig(host, issuerHost) {
    return {
      token_endpoint: `https://${host}/{tenantid}/oauth2/v2.0/token`,
      jwks_uri: `https://${host}/{tenantid}/discovery/v2.0/keys`,
      issuer: `https://${issuerHost}/{tenantid}/v2.0`,
      authorization_endpoint: `https://${host}/{tenantid}/oauth2/v2.0/authorize`,
      end_session_endpoint: `https://${host}/{tenantid}/oauth2/v2.0/logout`
    };
  }
  var dynamicEndpointMetadata = endpointHosts.reduce((acc, { host, issuerHost }) => {
    acc[host] = buildOpenIdConfig(host, issuerHost || host);
    return acc;
  }, {});
  var rawMetdataJSON = {
    endpointMetadata: dynamicEndpointMetadata,
    instanceDiscoveryMetadata: {
      metadata: [
        {
          preferred_network: "login.microsoftonline.com",
          preferred_cache: "login.windows.net",
          aliases: [
            "login.microsoftonline.com",
            "login.windows.net",
            "login.microsoft.com",
            "sts.windows.net"
          ]
        },
        {
          preferred_network: "login.partner.microsoftonline.cn",
          preferred_cache: "login.partner.microsoftonline.cn",
          aliases: [
            "login.partner.microsoftonline.cn",
            "login.chinacloudapi.cn"
          ]
        },
        {
          preferred_network: "login.microsoftonline.de",
          preferred_cache: "login.microsoftonline.de",
          aliases: ["login.microsoftonline.de"]
        },
        {
          preferred_network: "login.microsoftonline.us",
          preferred_cache: "login.microsoftonline.us",
          aliases: [
            "login.microsoftonline.us",
            "login.usgovcloudapi.net"
          ]
        },
        {
          preferred_network: "login-us.microsoftonline.com",
          preferred_cache: "login-us.microsoftonline.com",
          aliases: ["login-us.microsoftonline.com"]
        },
        {
          preferred_network: "login.sovcloud-identity.fr",
          preferred_cache: "login.sovcloud-identity.fr",
          aliases: ["login.sovcloud-identity.fr"]
        },
        {
          preferred_network: "login.sovcloud-identity.de",
          preferred_cache: "login.sovcloud-identity.de",
          aliases: ["login.sovcloud-identity.de"]
        },
        {
          preferred_network: "login.sovcloud-identity.sg",
          preferred_cache: "login.sovcloud-identity.sg",
          aliases: ["login.sovcloud-identity.sg"]
        }
      ]
    }
  };
  var EndpointMetadata = rawMetdataJSON.endpointMetadata;
  var InstanceDiscoveryMetadata = rawMetdataJSON.instanceDiscoveryMetadata;
  var InstanceDiscoveryMetadataAliases = /* @__PURE__ */ new Set();
  InstanceDiscoveryMetadata.metadata.forEach((metadataEntry) => {
    metadataEntry.aliases.forEach((alias) => {
      InstanceDiscoveryMetadataAliases.add(alias);
    });
  });
  function getAliasesFromStaticSources(staticAuthorityOptions, logger, correlationId) {
    var _a;
    let staticAliases;
    const canonicalAuthority = staticAuthorityOptions.canonicalAuthority;
    if (canonicalAuthority) {
      const authorityHost = new UrlString(canonicalAuthority, correlationId).getUrlComponents().HostNameAndPort;
      staticAliases = getAliasesFromMetadata(logger, correlationId, authorityHost, (_a = staticAuthorityOptions.cloudDiscoveryMetadata) == null ? void 0 : _a.metadata, AuthorityMetadataSource.CONFIG) || getAliasesFromMetadata(logger, correlationId, authorityHost, InstanceDiscoveryMetadata.metadata, AuthorityMetadataSource.HARDCODED_VALUES) || staticAuthorityOptions.knownAuthorities;
    }
    return staticAliases || [];
  }
  function getAliasesFromMetadata(logger, correlationId, authorityHost, cloudDiscoveryMetadata, source) {
    logger.trace(`1bmquz ${source}`, correlationId);
    if (authorityHost && cloudDiscoveryMetadata) {
      const metadata = getCloudDiscoveryMetadataFromNetworkResponse(cloudDiscoveryMetadata, authorityHost);
      if (metadata) {
        logger.trace(`1fotbt ${source}`, correlationId);
        return metadata.aliases;
      } else {
        logger.trace(`14avvj ${source}`, correlationId);
      }
    }
    return null;
  }
  function getCloudDiscoveryMetadataFromHardcodedValues(authorityHost) {
    const metadata = getCloudDiscoveryMetadataFromNetworkResponse(InstanceDiscoveryMetadata.metadata, authorityHost);
    return metadata;
  }
  function getCloudDiscoveryMetadataFromNetworkResponse(response, authorityHost) {
    for (let i = 0; i < response.length; i++) {
      const metadata = response[i];
      if (metadata.aliases.includes(authorityHost)) {
        return metadata;
      }
    }
    return null;
  }

  // node_modules/@azure/msal-common/dist-browser/authority/AuthorityOptions.mjs
  var AzureCloudInstance = {
    // AzureCloudInstance is not specified.
    None: "none",
    // Microsoft Azure public cloud
    AzurePublic: "https://login.microsoftonline.com",
    // Microsoft Chinese national/regional cloud
    AzureChina: "https://login.chinacloudapi.cn",
    // Microsoft German national/regional cloud ("Black Forest")
    AzureGermany: "https://login.microsoftonline.de",
    // US Government cloud
    AzureUsGovernment: "https://login.microsoftonline.us"
  };

  // node_modules/@azure/msal-common/dist-browser/authority/CloudInstanceDiscoveryResponse.mjs
  function isCloudInstanceDiscoveryResponse(response) {
    return response.hasOwnProperty("tenant_discovery_endpoint") && response.hasOwnProperty("metadata");
  }

  // node_modules/@azure/msal-common/dist-browser/authority/CloudInstanceDiscoveryErrorResponse.mjs
  function isCloudInstanceDiscoveryErrorResponse(response) {
    return response.hasOwnProperty("error") && response.hasOwnProperty("error_description");
  }

  // node_modules/@azure/msal-common/dist-browser/telemetry/performance/PerformanceEvents.mjs
  var PerformanceEvents_exports = {};
  __export(PerformanceEvents_exports, {
    AuthClientCreateTokenRequestBody: () => AuthClientCreateTokenRequestBody,
    AuthClientExecuteTokenRequest: () => AuthClientExecuteTokenRequest,
    AuthorityGetCloudDiscoveryMetadataFromNetwork: () => AuthorityGetCloudDiscoveryMetadataFromNetwork,
    AuthorityGetEndpointMetadataFromNetwork: () => AuthorityGetEndpointMetadataFromNetwork,
    AuthorityResolveEndpointsAsync: () => AuthorityResolveEndpointsAsync,
    AuthorityUpdateCloudDiscoveryMetadata: () => AuthorityUpdateCloudDiscoveryMetadata,
    AuthorityUpdateEndpointMetadata: () => AuthorityUpdateEndpointMetadata,
    AuthorityUpdateMetadataWithRegionalInformation: () => AuthorityUpdateMetadataWithRegionalInformation,
    AuthorizationCodeClientExecutePostToTokenEndpoint: () => AuthorizationCodeClientExecutePostToTokenEndpoint,
    CacheManagerGetRefreshToken: () => CacheManagerGetRefreshToken,
    GetAuthCodeUrl: () => GetAuthCodeUrl,
    HandleCodeResponseFromServer: () => HandleCodeResponseFromServer,
    HandleServerTokenResponse: () => HandleServerTokenResponse,
    NetworkClientSendPostRequestAsync: () => NetworkClientSendPostRequestAsync,
    PopTokenGenerateCnf: () => PopTokenGenerateCnf,
    RefreshTokenClientAcquireToken: () => RefreshTokenClientAcquireToken,
    RefreshTokenClientAcquireTokenWithCachedRefreshToken: () => RefreshTokenClientAcquireTokenWithCachedRefreshToken,
    RefreshTokenClientCreateTokenRequestBody: () => RefreshTokenClientCreateTokenRequestBody,
    RefreshTokenClientExecutePostToTokenEndpoint: () => RefreshTokenClientExecutePostToTokenEndpoint,
    RefreshTokenClientExecuteTokenRequest: () => RefreshTokenClientExecuteTokenRequest,
    RegionDiscoveryDetectRegion: () => RegionDiscoveryDetectRegion,
    RegionDiscoveryGetCurrentVersion: () => RegionDiscoveryGetCurrentVersion,
    RegionDiscoveryGetRegionFromIMDS: () => RegionDiscoveryGetRegionFromIMDS,
    SetUserData: () => SetUserData,
    SilentFlowClientGenerateResultFromCacheRecord: () => SilentFlowClientGenerateResultFromCacheRecord,
    UpdateTokenEndpointAuthority: () => UpdateTokenEndpointAuthority
  });
  var NetworkClientSendPostRequestAsync = "networkClientSendPostRequestAsync";
  var RefreshTokenClientExecutePostToTokenEndpoint = "refreshTokenClientExecutePostToTokenEndpoint";
  var AuthorizationCodeClientExecutePostToTokenEndpoint = "authorizationCodeClientExecutePostToTokenEndpoint";
  var RefreshTokenClientExecuteTokenRequest = "refreshTokenClientExecuteTokenRequest";
  var RefreshTokenClientAcquireToken = "refreshTokenClientAcquireToken";
  var RefreshTokenClientAcquireTokenWithCachedRefreshToken = "refreshTokenClientAcquireTokenWithCachedRefreshToken";
  var RefreshTokenClientCreateTokenRequestBody = "refreshTokenClientCreateTokenRequestBody";
  var SilentFlowClientGenerateResultFromCacheRecord = "silentFlowClientGenerateResultFromCacheRecord";
  var GetAuthCodeUrl = "getAuthCodeUrl";
  var HandleCodeResponseFromServer = "handleCodeResponseFromServer";
  var AuthClientExecuteTokenRequest = "authClientExecuteTokenRequest";
  var AuthClientCreateTokenRequestBody = "authClientCreateTokenRequestBody";
  var UpdateTokenEndpointAuthority = "updateTokenEndpointAuthority";
  var PopTokenGenerateCnf = "popTokenGenerateCnf";
  var HandleServerTokenResponse = "handleServerTokenResponse";
  var AuthorityResolveEndpointsAsync = "authorityResolveEndpointsAsync";
  var AuthorityGetCloudDiscoveryMetadataFromNetwork = "authorityGetCloudDiscoveryMetadataFromNetwork";
  var AuthorityUpdateCloudDiscoveryMetadata = "authorityUpdateCloudDiscoveryMetadata";
  var AuthorityGetEndpointMetadataFromNetwork = "authorityGetEndpointMetadataFromNetwork";
  var AuthorityUpdateEndpointMetadata = "authorityUpdateEndpointMetadata";
  var AuthorityUpdateMetadataWithRegionalInformation = "authorityUpdateMetadataWithRegionalInformation";
  var RegionDiscoveryDetectRegion = "regionDiscoveryDetectRegion";
  var RegionDiscoveryGetRegionFromIMDS = "regionDiscoveryGetRegionFromIMDS";
  var RegionDiscoveryGetCurrentVersion = "regionDiscoveryGetCurrentVersion";
  var CacheManagerGetRefreshToken = "cacheManagerGetRefreshToken";
  var SetUserData = "setUserData";

  // node_modules/@azure/msal-common/dist-browser/utils/FunctionWrappers.mjs
  var invoke = (callback, eventName, logger, telemetryClient, correlationId) => {
    return (...args) => {
      logger.trace(`1plfzx ${eventName}`, correlationId);
      const inProgressEvent = telemetryClient.startMeasurement(eventName, correlationId);
      if (correlationId) {
        telemetryClient.incrementFields({ [`ext.${eventName}CallCount`]: 1 }, correlationId);
      }
      try {
        const result = callback(...args);
        inProgressEvent.end({
          success: true
        });
        logger.trace(`1g8n6a ${eventName}`, correlationId);
        return result;
      } catch (e) {
        logger.trace(`0cfd8i ${eventName}`, correlationId);
        try {
          logger.tracePii(`028ef8 ${JSON.stringify(e)}`, correlationId);
        } catch (e2) {
          logger.trace("00dty7", correlationId);
        }
        inProgressEvent.end({
          success: false
        }, e);
        throw e;
      }
    };
  };
  var invokeAsync = (callback, eventName, logger, telemetryClient, correlationId) => {
    return (...args) => {
      logger.trace(`1plfzx ${eventName}`, correlationId);
      const inProgressEvent = telemetryClient.startMeasurement(eventName, correlationId);
      if (correlationId) {
        telemetryClient.incrementFields({ [`ext.${eventName}CallCount`]: 1 }, correlationId);
      }
      return callback(...args).then((response) => {
        logger.trace(`1g8n6a ${eventName}`, correlationId);
        inProgressEvent.end({
          success: true
        });
        return response;
      }).catch((e) => {
        logger.trace(`0cfd8i ${eventName}`, correlationId);
        try {
          logger.tracePii(`028ef8 ${JSON.stringify(e)}`, correlationId);
        } catch (e2) {
          logger.trace("00dty7", correlationId);
        }
        inProgressEvent.end({
          success: false
        }, e);
        throw e;
      });
    };
  };

  // node_modules/@azure/msal-common/dist-browser/authority/RegionDiscovery.mjs
  var REGION_NAME_PATTERN = /^[a-z][a-z0-9-]*$/i;
  var MAX_REGION_NAME_LENGTH = 63;
  function isValidRegion(region) {
    return typeof region === "string" && region.length <= MAX_REGION_NAME_LENGTH && REGION_NAME_PATTERN.test(region) && // Keep the trailing-hyphen rule explicit rather than complicating the pattern.
    !region.endsWith("-");
  }
  var RegionDiscovery = class _RegionDiscovery {
    constructor(networkInterface, logger, performanceClient, correlationId) {
      this.networkInterface = networkInterface;
      this.logger = logger;
      this.performanceClient = performanceClient;
      this.correlationId = correlationId;
    }
    /**
     * Detect the region from the application's environment.
     *
     * @returns Promise<string | null>
     */
    detectRegion(environmentRegion, regionDiscoveryMetadata) {
      return __async(this, null, function* () {
        var _a, _b;
        let autodetectedRegionName = environmentRegion;
        if (!autodetectedRegionName) {
          const options = _RegionDiscovery.IMDS_OPTIONS;
          try {
            const localIMDSVersionResponse = yield invokeAsync(this.getRegionFromIMDS.bind(this), RegionDiscoveryGetRegionFromIMDS, this.logger, this.performanceClient, this.correlationId)(IMDS_VERSION, options);
            if (localIMDSVersionResponse.status === HTTP_SUCCESS) {
              autodetectedRegionName = (_a = localIMDSVersionResponse.body) == null ? void 0 : _a.location;
              if (autodetectedRegionName) {
                regionDiscoveryMetadata.region_source = RegionDiscoverySources.IMDS;
              }
            }
            if (localIMDSVersionResponse.status === HTTP_BAD_REQUEST) {
              const currentIMDSVersion = yield invokeAsync(this.getCurrentVersion.bind(this), RegionDiscoveryGetCurrentVersion, this.logger, this.performanceClient, this.correlationId)(options);
              if (!currentIMDSVersion) {
                regionDiscoveryMetadata.region_source = RegionDiscoverySources.FAILED_AUTO_DETECTION;
                return null;
              }
              const currentIMDSVersionResponse = yield invokeAsync(this.getRegionFromIMDS.bind(this), RegionDiscoveryGetRegionFromIMDS, this.logger, this.performanceClient, this.correlationId)(currentIMDSVersion, options);
              if (currentIMDSVersionResponse.status === HTTP_SUCCESS) {
                autodetectedRegionName = (_b = currentIMDSVersionResponse.body) == null ? void 0 : _b.location;
                if (autodetectedRegionName) {
                  regionDiscoveryMetadata.region_source = RegionDiscoverySources.IMDS;
                }
              }
            }
          } catch (e) {
            regionDiscoveryMetadata.region_source = RegionDiscoverySources.FAILED_AUTO_DETECTION;
            return null;
          }
        } else {
          regionDiscoveryMetadata.region_source = RegionDiscoverySources.ENVIRONMENT_VARIABLE;
        }
        if (!autodetectedRegionName || !isValidRegion(autodetectedRegionName)) {
          if (autodetectedRegionName) {
            this.logger.warning("0n83q0", this.correlationId);
          }
          regionDiscoveryMetadata.region_source = RegionDiscoverySources.FAILED_AUTO_DETECTION;
          return null;
        }
        return autodetectedRegionName;
      });
    }
    /**
     * Make the call to the IMDS endpoint
     *
     * @param version
     * @param options
     * @returns Promise<NetworkResponse<ImdsComputeResponse>>
     */
    getRegionFromIMDS(version3, options) {
      return __async(this, null, function* () {
        return this.networkInterface.sendGetRequestAsync(`${IMDS_ENDPOINT}?api-version=${version3}`, options, IMDS_TIMEOUT);
      });
    }
    /**
     * Get the most recent version of the IMDS endpoint available
     *
     * @returns Promise<string | null>
     */
    getCurrentVersion(options) {
      return __async(this, null, function* () {
        try {
          const response = yield this.networkInterface.sendGetRequestAsync(`${IMDS_ENDPOINT}?format=json`, options);
          if (response.status === HTTP_BAD_REQUEST && response.body && response.body["newest-versions"] && response.body["newest-versions"].length > 0) {
            return response.body["newest-versions"][0];
          }
          return null;
        } catch (e) {
          return null;
        }
      });
    }
  };
  RegionDiscovery.IMDS_OPTIONS = {
    headers: {
      Metadata: "true"
    }
  };

  // node_modules/@azure/msal-common/dist-browser/cache/utils/CacheHelpers.mjs
  var CacheHelpers_exports = {};
  __export(CacheHelpers_exports, {
    createAccessTokenEntity: () => createAccessTokenEntity,
    createIdTokenEntity: () => createIdTokenEntity,
    createRefreshTokenEntity: () => createRefreshTokenEntity,
    generateAppMetadataKey: () => generateAppMetadataKey,
    generateAuthorityMetadataExpiresAt: () => generateAuthorityMetadataExpiresAt,
    getAccessTokenCacheKeyComponents: () => getAccessTokenCacheKeyComponents,
    isAccessTokenEntity: () => isAccessTokenEntity,
    isAppMetadataEntity: () => isAppMetadataEntity,
    isAuthorityMetadataEntity: () => isAuthorityMetadataEntity,
    isAuthorityMetadataExpired: () => isAuthorityMetadataExpired,
    isCredentialEntity: () => isCredentialEntity,
    isIdTokenEntity: () => isIdTokenEntity,
    isRefreshTokenEntity: () => isRefreshTokenEntity,
    isServerTelemetryEntity: () => isServerTelemetryEntity,
    isThrottlingEntity: () => isThrottlingEntity,
    serializeAttributeTokens: () => serializeAttributeTokens,
    updateAuthorityEndpointMetadata: () => updateAuthorityEndpointMetadata,
    updateCloudDiscoveryMetadata: () => updateCloudDiscoveryMetadata
  });

  // node_modules/@azure/msal-common/dist-browser/request/ClaimsUtils.mjs
  var ClaimsUtils_exports = {};
  __export(ClaimsUtils_exports, {
    DEFAULT_ID_TOKEN_CLAIMS: () => DEFAULT_ID_TOKEN_CLAIMS,
    deepMergeClaims: () => deepMergeClaims,
    getClientCapabilities: () => getClientCapabilities,
    hasAdditionalClaims: () => hasAdditionalClaims,
    isPlainObject: () => isPlainObject,
    mergeClientCapabilities: () => mergeClientCapabilities,
    parseClaims: () => parseClaims,
    shouldSkipBrokerClaims: () => shouldSkipBrokerClaims
  });
  var DEFAULT_ID_TOKEN_CLAIMS = {
    [ClaimsRequestKeys.SIGNIN_STATE]: { essential: false },
    [ClaimsRequestKeys.LOGIN_HINT]: { essential: false },
    [ClaimsRequestKeys.TENANT_REGION_SUB_SCOPE]: { essential: false }
  };
  function shouldSkipBrokerClaims(request) {
    var _a;
    return !!(request.skipBrokerClaims && (request.embeddedClientId || ((_a = request.extraParameters) == null ? void 0 : _a[BROKER_CLIENT_ID])));
  }
  function parseClaims(claims, correlationId = "") {
    let parsed;
    try {
      parsed = JSON.parse(claims);
    } catch (e) {
      throw createClientConfigurationError(invalidClaims, correlationId);
    }
    if (!isPlainObject(parsed)) {
      throw createClientConfigurationError(invalidClaims, correlationId);
    }
    return parsed;
  }
  function isPlainObject(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
  }
  function mergeClientCapabilities(claims, clientCapabilities, correlationId = "", request) {
    if (!(clientCapabilities == null ? void 0 : clientCapabilities.length) || request && shouldSkipBrokerClaims(request)) {
      return claims;
    }
    const parsed = claims ? parseClaims(claims, correlationId) : {};
    const access = parsed.access_token;
    const capability = isPlainObject(access) ? access.xms_cc : void 0;
    if (access !== void 0 && !isPlainObject(access) || capability !== void 0 && !isPlainObject(capability) || isPlainObject(capability) && capability.values !== void 0 && (!Array.isArray(capability.values) || capability.values.some((value) => typeof value !== "string"))) {
      throw createClientConfigurationError(invalidClaims, correlationId);
    }
    return JSON.stringify(__spreadProps(__spreadValues({}, parsed), {
      access_token: __spreadProps(__spreadValues({}, isPlainObject(access) ? access : {}), {
        xms_cc: __spreadProps(__spreadValues({}, isPlainObject(capability) ? capability : {}), {
          values: clientCapabilities
        })
      })
    }));
  }
  function deepMergeClaims(baseClaims, claimsToMerge) {
    const merged = __spreadValues({}, baseClaims);
    for (const [key, value] of Object.entries(claimsToMerge)) {
      const baseValue = merged[key];
      merged[key] = isPlainObject(baseValue) && isPlainObject(value) ? deepMergeClaims(baseValue, value) : value;
    }
    return merged;
  }
  function getClientCapabilities(claims, correlationId = "") {
    const parsed = claims ? parseClaims(claims, correlationId) : {};
    const access = parsed.access_token;
    const capability = isPlainObject(access) ? access.xms_cc : void 0;
    const values = isPlainObject(capability) ? capability.values : void 0;
    if (values === void 0) {
      return [];
    }
    if (!Array.isArray(values) || values.some((value) => typeof value !== "string")) {
      throw createClientConfigurationError(invalidClaims, correlationId);
    }
    return [...new Set(values)].sort();
  }
  function hasAdditionalClaims(claims, correlationId = "") {
    if (!(claims == null ? void 0 : claims.trim())) {
      return false;
    }
    const parsed = parseClaims(claims, correlationId);
    const allowedSections = ["id_token", "access_token"];
    if (Object.keys(parsed).some((key) => !allowedSections.includes(key))) {
      return true;
    }
    const allowedAccessTokenKeys = ["xms_cc"];
    const allowedIdTokenKeys = Object.keys(DEFAULT_ID_TOKEN_CLAIMS);
    const sections = [
      [parsed.access_token, allowedAccessTokenKeys],
      [parsed.id_token, allowedIdTokenKeys]
    ];
    return sections.some(([section, allowedKeys]) => {
      if (section === void 0) {
        return false;
      }
      return !isPlainObject(section) || Object.keys(section).some((key) => !allowedKeys.includes(key));
    });
  }

  // node_modules/@azure/msal-common/dist-browser/utils/TimeUtils.mjs
  var TimeUtils_exports = {};
  __export(TimeUtils_exports, {
    delay: () => delay,
    isCacheExpired: () => isCacheExpired,
    isTokenExpired: () => isTokenExpired,
    nowSeconds: () => nowSeconds,
    toDateFromSeconds: () => toDateFromSeconds,
    toSecondsFromDate: () => toSecondsFromDate,
    wasClockTurnedBack: () => wasClockTurnedBack
  });
  function nowSeconds() {
    return Math.round((/* @__PURE__ */ new Date()).getTime() / 1e3);
  }
  function toSecondsFromDate(date) {
    return date.getTime() / 1e3;
  }
  function toDateFromSeconds(seconds) {
    if (seconds) {
      return new Date(Number(seconds) * 1e3);
    }
    return /* @__PURE__ */ new Date();
  }
  function isTokenExpired(expiresOn, offset) {
    const expirationSec = Number(expiresOn) || 0;
    const offsetCurrentTimeSec = nowSeconds() + offset;
    return offsetCurrentTimeSec > expirationSec;
  }
  function isCacheExpired(lastUpdatedAt, cacheRetentionDays) {
    const cacheExpirationTimestamp = Number(lastUpdatedAt) + cacheRetentionDays * 24 * 60 * 60 * 1e3;
    return Date.now() > cacheExpirationTimestamp;
  }
  function wasClockTurnedBack(cachedAt) {
    const cachedAtSec = Number(cachedAt);
    return cachedAtSec > nowSeconds();
  }
  function delay(t, value) {
    return new Promise((resolve) => setTimeout(() => resolve(value), t));
  }

  // node_modules/@azure/msal-common/dist-browser/cache/utils/CacheHelpers.mjs
  function createIdTokenEntity(homeAccountId, environment, idToken, clientId, tenantId) {
    const idTokenEntity = {
      credentialType: CredentialType.ID_TOKEN,
      homeAccountId,
      environment,
      clientId,
      secret: idToken,
      realm: tenantId,
      lastUpdatedAt: Date.now().toString()
      // Set the last updated time to now
    };
    return idTokenEntity;
  }
  function createAccessTokenEntity(homeAccountId, environment, accessToken, clientId, tenantId, scopes, expiresOn, extExpiresOn, base64Decode2, correlationId, refreshOn, tokenType, userAssertionHash, keyId, additionalCacheKeyComponents) {
    var _a, _b, _c;
    const atEntity = {
      homeAccountId,
      credentialType: CredentialType.ACCESS_TOKEN,
      secret: accessToken,
      cachedAt: nowSeconds().toString(),
      expiresOn: expiresOn.toString(),
      extendedExpiresOn: extExpiresOn.toString(),
      environment,
      clientId,
      realm: tenantId,
      target: scopes,
      tokenType: tokenType || AuthenticationScheme.BEARER,
      lastUpdatedAt: Date.now().toString()
      // Set the last updated time to now
    };
    if (userAssertionHash) {
      atEntity.userAssertionHash = userAssertionHash;
    }
    if (refreshOn) {
      atEntity.refreshOn = refreshOn.toString();
    }
    const normalizedTokenType = (_a = atEntity.tokenType) == null ? void 0 : _a.toLowerCase();
    if (((_b = atEntity.tokenType) == null ? void 0 : _b.toLowerCase()) !== AuthenticationScheme.BEARER.toLowerCase()) {
      atEntity.credentialType = CredentialType.ACCESS_TOKEN_WITH_AUTH_SCHEME;
      switch (normalizedTokenType) {
        case AuthenticationScheme.POP:
          const tokenClaims = extractTokenClaims(accessToken, base64Decode2, correlationId);
          if (!((_c = tokenClaims == null ? void 0 : tokenClaims.cnf) == null ? void 0 : _c.kid)) {
            throw createClientAuthError(tokenClaimsCnfRequiredForSignedJwt, correlationId);
          }
          atEntity.keyId = tokenClaims.cnf.kid;
          break;
        case "dpop":
          if (!keyId) {
            throw createClientAuthError(keyIdMissing, correlationId);
          }
          atEntity.keyId = keyId;
          break;
        case AuthenticationScheme.SSH:
          atEntity.keyId = keyId;
      }
    }
    if (additionalCacheKeyComponents && Object.keys(additionalCacheKeyComponents).length > 0) {
      atEntity.additionalCacheKeyComponents = additionalCacheKeyComponents;
    }
    return atEntity;
  }
  function createRefreshTokenEntity(homeAccountId, environment, refreshToken, clientId, familyId, userAssertionHash, expiresOn) {
    const rtEntity = {
      credentialType: CredentialType.REFRESH_TOKEN,
      homeAccountId,
      environment,
      clientId,
      secret: refreshToken,
      lastUpdatedAt: Date.now().toString()
    };
    if (userAssertionHash) {
      rtEntity.userAssertionHash = userAssertionHash;
    }
    if (familyId) {
      rtEntity.familyId = familyId;
    }
    if (expiresOn) {
      rtEntity.expiresOn = expiresOn.toString();
    }
    return rtEntity;
  }
  function isCredentialEntity(entity) {
    return entity.hasOwnProperty("homeAccountId") && entity.hasOwnProperty("environment") && entity.hasOwnProperty("credentialType") && entity.hasOwnProperty("clientId") && entity.hasOwnProperty("secret");
  }
  function isAccessTokenEntity(entity) {
    if (!entity) {
      return false;
    }
    return isCredentialEntity(entity) && entity.hasOwnProperty("realm") && entity.hasOwnProperty("target") && (entity["credentialType"] === CredentialType.ACCESS_TOKEN || entity["credentialType"] === CredentialType.ACCESS_TOKEN_WITH_AUTH_SCHEME);
  }
  function isIdTokenEntity(entity) {
    if (!entity) {
      return false;
    }
    return isCredentialEntity(entity) && entity.hasOwnProperty("realm") && entity["credentialType"] === CredentialType.ID_TOKEN;
  }
  function isRefreshTokenEntity(entity) {
    if (!entity) {
      return false;
    }
    return isCredentialEntity(entity) && entity["credentialType"] === CredentialType.REFRESH_TOKEN;
  }
  function isServerTelemetryEntity(key, entity) {
    const validateKey = key.indexOf(SERVER_TELEM_CACHE_KEY) === 0;
    let validateEntity = true;
    if (entity) {
      validateEntity = entity.hasOwnProperty("failedRequests") && entity.hasOwnProperty("errors") && entity.hasOwnProperty("cacheHits");
    }
    return validateKey && validateEntity;
  }
  function isThrottlingEntity(key, entity) {
    let validateKey = false;
    if (key) {
      validateKey = key.indexOf(THROTTLING_PREFIX) === 0;
    }
    let validateEntity = true;
    if (entity) {
      validateEntity = entity.hasOwnProperty("throttleTime");
    }
    return validateKey && validateEntity;
  }
  function generateAppMetadataKey({ environment, clientId }) {
    const appMetaDataKeyArray = [
      APP_METADATA,
      environment,
      clientId
    ];
    return appMetaDataKeyArray.join(CACHE_KEY_SEPARATOR).toLowerCase();
  }
  function isAppMetadataEntity(key, entity) {
    if (!entity) {
      return false;
    }
    return key.indexOf(APP_METADATA) === 0 && entity.hasOwnProperty("clientId") && entity.hasOwnProperty("environment");
  }
  function isAuthorityMetadataEntity(key, entity) {
    if (!entity) {
      return false;
    }
    return key.indexOf(AUTHORITY_METADATA_CACHE_KEY) === 0 && entity.hasOwnProperty("aliases") && entity.hasOwnProperty("preferred_cache") && entity.hasOwnProperty("preferred_network") && entity.hasOwnProperty("canonical_authority") && entity.hasOwnProperty("authorization_endpoint") && entity.hasOwnProperty("token_endpoint") && entity.hasOwnProperty("issuer") && entity.hasOwnProperty("aliasesFromNetwork") && entity.hasOwnProperty("endpointsFromNetwork") && entity.hasOwnProperty("expiresAt") && entity.hasOwnProperty("jwks_uri");
  }
  function generateAuthorityMetadataExpiresAt() {
    return nowSeconds() + AUTHORITY_METADATA_REFRESH_TIME_SECONDS;
  }
  function updateAuthorityEndpointMetadata(authorityMetadata, updatedValues, fromNetwork) {
    authorityMetadata.authorization_endpoint = updatedValues.authorization_endpoint;
    authorityMetadata.token_endpoint = updatedValues.token_endpoint;
    authorityMetadata.end_session_endpoint = updatedValues.end_session_endpoint;
    authorityMetadata.issuer = updatedValues.issuer;
    authorityMetadata.endpointsFromNetwork = fromNetwork;
    authorityMetadata.jwks_uri = updatedValues.jwks_uri;
  }
  function updateCloudDiscoveryMetadata(authorityMetadata, updatedValues, fromNetwork) {
    authorityMetadata.aliases = updatedValues.aliases;
    authorityMetadata.preferred_cache = updatedValues.preferred_cache;
    authorityMetadata.preferred_network = updatedValues.preferred_network;
    authorityMetadata.aliasesFromNetwork = fromNetwork;
  }
  function isAuthorityMetadataExpired(metadata) {
    return metadata.expiresAt <= nowSeconds();
  }
  function serializeAttributeTokens(attributeTokens) {
    if (!attributeTokens || attributeTokens.length === 0) {
      return void 0;
    }
    return [...attributeTokens].sort().join(" ");
  }
  function getAccessTokenCacheKeyComponents(request) {
    const attributeTokens = typeof request.attributeTokens === "string" ? request.attributeTokens : serializeAttributeTokens(request.attributeTokens);
    return __spreadProps(__spreadValues({}, attributeTokens ? { attribute_tokens: attributeTokens } : {}), {
      clientCapabilities: JSON.stringify(getClientCapabilities(request.claims, request.correlationId))
    });
  }

  // node_modules/@azure/msal-common/dist-browser/authority/Authority.mjs
  var Authority = class _Authority {
    constructor(authority, networkInterface, cacheManager, authorityOptions, logger, correlationId, performanceClient, managedIdentity) {
      this.correlationId = correlationId;
      this.canonicalAuthority = authority;
      this._canonicalAuthority.validateAsUri();
      this.networkInterface = networkInterface;
      this.cacheManager = cacheManager;
      this.authorityOptions = authorityOptions;
      this.regionDiscoveryMetadata = {
        region_used: void 0,
        region_source: void 0,
        region_outcome: void 0
      };
      this.logger = logger;
      this.performanceClient = performanceClient;
      this.managedIdentity = managedIdentity || false;
      this.regionDiscovery = new RegionDiscovery(networkInterface, this.logger, this.performanceClient, this.correlationId);
    }
    /**
     * Get {@link AuthorityType:type}
     * @param authorityUri {@link IUri}
     * @private
     */
    getAuthorityType(authorityUri) {
      if (authorityUri.HostNameAndPort.endsWith(CIAM_AUTH_URL)) {
        return AuthorityType.Ciam;
      }
      const pathSegments = authorityUri.PathSegments;
      if (pathSegments.length) {
        switch (pathSegments[0].toLowerCase()) {
          case ADFS:
            return AuthorityType.Adfs;
        }
      }
      return AuthorityType.Default;
    }
    // See above for AuthorityType
    get authorityType() {
      return this.getAuthorityType(this.canonicalAuthorityUrlComponents);
    }
    /**
     * ProtocolMode enum representing the way endpoints are constructed.
     */
    get protocolMode() {
      return this.authorityOptions.protocolMode;
    }
    /**
     * Returns authorityOptions which can be used to reinstantiate a new authority instance
     */
    get options() {
      return this.authorityOptions;
    }
    /**
     * A URL that is the authority set by the developer
     */
    get canonicalAuthority() {
      return this._canonicalAuthority.urlString;
    }
    /**
     * Sets canonical authority.
     */
    set canonicalAuthority(url) {
      if (url && (url.includes("?") || url.includes("#"))) {
        throw createClientConfigurationError(urlParseError, this.correlationId);
      }
      this._canonicalAuthority = new UrlString(url, this.correlationId);
      this._canonicalAuthority.validateAsUri();
      this._canonicalAuthorityUrlComponents = null;
    }
    /**
     * Get authority components.
     */
    get canonicalAuthorityUrlComponents() {
      if (!this._canonicalAuthorityUrlComponents) {
        this._canonicalAuthorityUrlComponents = this._canonicalAuthority.getUrlComponents();
      }
      return this._canonicalAuthorityUrlComponents;
    }
    /**
     * Get hostname and port i.e. login.microsoftonline.com
     */
    get hostnameAndPort() {
      return this.canonicalAuthorityUrlComponents.HostNameAndPort.toLowerCase();
    }
    /**
     * Get tenant for authority.
     */
    get tenant() {
      return this.canonicalAuthorityUrlComponents.PathSegments[0];
    }
    /**
     * OAuth /authorize endpoint for requests
     */
    get authorizationEndpoint() {
      if (this.discoveryComplete()) {
        return this.replacePath(this.metadata.authorization_endpoint);
      } else {
        throw createClientAuthError(endpointResolutionError, this.correlationId);
      }
    }
    /**
     * OAuth /token endpoint for requests
     */
    get tokenEndpoint() {
      if (this.discoveryComplete()) {
        return this.replacePath(this.metadata.token_endpoint);
      } else {
        throw createClientAuthError(endpointResolutionError, this.correlationId);
      }
    }
    get deviceCodeEndpoint() {
      if (this.discoveryComplete()) {
        return this.replacePath(this.metadata.token_endpoint.replace("/token", "/devicecode"));
      } else {
        throw createClientAuthError(endpointResolutionError, this.correlationId);
      }
    }
    /**
     * OAuth logout endpoint for requests
     */
    get endSessionEndpoint() {
      if (this.discoveryComplete()) {
        if (!this.metadata.end_session_endpoint) {
          throw createClientAuthError(endSessionEndpointNotSupported, this.correlationId);
        }
        return this.replacePath(this.metadata.end_session_endpoint);
      } else {
        throw createClientAuthError(endpointResolutionError, this.correlationId);
      }
    }
    /**
     * OAuth issuer for requests
     */
    get selfSignedJwtAudience() {
      if (this.discoveryComplete()) {
        return this.replacePath(this.metadata.issuer);
      } else {
        throw createClientAuthError(endpointResolutionError, this.correlationId);
      }
    }
    /**
     * Jwks_uri for token signing keys
     */
    get jwksUri() {
      if (this.discoveryComplete()) {
        return this.replacePath(this.metadata.jwks_uri);
      } else {
        throw createClientAuthError(endpointResolutionError, this.correlationId);
      }
    }
    /**
     * Returns a flag indicating that tenant name can be replaced in authority {@link IUri}
     * @param authorityUri {@link IUri}
     * @private
     */
    canReplaceTenant(authorityUri) {
      return authorityUri.PathSegments.length === 1 && !_Authority.reservedTenantDomains.has(authorityUri.PathSegments[0]) && this.getAuthorityType(authorityUri) === AuthorityType.Default && this.protocolMode !== ProtocolMode.OIDC;
    }
    /**
     * Replaces tenant in url path with current tenant. Defaults to common.
     * @param urlString
     */
    replaceTenant(urlString) {
      return urlString.replace(/{tenant}|{tenantid}/g, this.tenant);
    }
    /**
     * Replaces path such as tenant or policy with the current tenant or policy.
     * @param urlString
     */
    replacePath(urlString) {
      let endpoint = urlString;
      const cachedAuthorityUrl = new UrlString(this.metadata.canonical_authority, this.correlationId);
      const cachedAuthorityUrlComponents = cachedAuthorityUrl.getUrlComponents();
      const cachedAuthorityParts = cachedAuthorityUrlComponents.PathSegments;
      const currentAuthorityParts = this.canonicalAuthorityUrlComponents.PathSegments;
      currentAuthorityParts.forEach((currentPart, index) => {
        let cachedPart = cachedAuthorityParts[index];
        if (index === 0 && this.canReplaceTenant(cachedAuthorityUrlComponents)) {
          const tenantId = new UrlString(this.metadata.authorization_endpoint, this.correlationId).getUrlComponents().PathSegments[0];
          if (cachedPart !== tenantId) {
            this.logger.verbose(`1q3g2x ${cachedPart} ${tenantId}`, this.correlationId);
            cachedPart = tenantId;
          }
        }
        if (currentPart !== cachedPart) {
          endpoint = endpoint.replace(`/${cachedPart}/`, `/${currentPart}/`);
        }
      });
      return this.replaceTenant(endpoint);
    }
    /**
     * The default open id configuration endpoint for any canonical authority.
     */
    get defaultOpenIdConfigurationEndpoint() {
      const canonicalAuthorityHost = this.hostnameAndPort;
      if (this.canonicalAuthority.endsWith("v2.0/") || this.authorityType === AuthorityType.Adfs || this.protocolMode === ProtocolMode.OIDC && !this.isAliasOfKnownMicrosoftAuthority(canonicalAuthorityHost)) {
        return `${this.canonicalAuthority}.well-known/openid-configuration`;
      }
      return `${this.canonicalAuthority}v2.0/.well-known/openid-configuration`;
    }
    /**
     * Boolean that returns whether or not tenant discovery has been completed.
     */
    discoveryComplete() {
      return !!this.metadata;
    }
    /**
     * Perform endpoint discovery to discover aliases, preferred_cache, preferred_network
     * and the /authorize, /token and logout endpoints.
     */
    resolveEndpointsAsync() {
      return __async(this, null, function* () {
        var _a;
        const metadataEntity = this.getCurrentMetadataEntity();
        const cloudDiscoverySource = yield invokeAsync(this.updateCloudDiscoveryMetadata.bind(this), AuthorityUpdateCloudDiscoveryMetadata, this.logger, this.performanceClient, this.correlationId)(metadataEntity);
        this.canonicalAuthority = this.canonicalAuthority.replace(this.hostnameAndPort, metadataEntity.preferred_network);
        const endpointSource = yield invokeAsync(this.updateEndpointMetadata.bind(this), AuthorityUpdateEndpointMetadata, this.logger, this.performanceClient, this.correlationId)(metadataEntity);
        this.updateCachedMetadata(metadataEntity, cloudDiscoverySource, {
          source: endpointSource
        });
        (_a = this.performanceClient) == null ? void 0 : _a.addFields({
          cloudDiscoverySource,
          authorityEndpointSource: endpointSource
        }, this.correlationId);
      });
    }
    /**
     * Returns metadata entity from cache if it exists, otherwise returns a new metadata entity built
     * from the configured canonical authority
     * @returns
     */
    getCurrentMetadataEntity() {
      let metadataEntity = this.cacheManager.getAuthorityMetadataByAlias(this.hostnameAndPort, this.correlationId);
      if (!metadataEntity) {
        metadataEntity = {
          aliases: [],
          preferred_cache: this.hostnameAndPort,
          preferred_network: this.hostnameAndPort,
          canonical_authority: this.canonicalAuthority,
          authorization_endpoint: "",
          token_endpoint: "",
          end_session_endpoint: "",
          issuer: "",
          aliasesFromNetwork: false,
          endpointsFromNetwork: false,
          expiresAt: generateAuthorityMetadataExpiresAt(),
          jwks_uri: ""
        };
      }
      return metadataEntity;
    }
    /**
     * Updates cached metadata based on metadata source and sets the instance's metadata
     * property to the same value
     * @param metadataEntity
     * @param cloudDiscoverySource
     * @param endpointMetadataResult
     */
    updateCachedMetadata(metadataEntity, cloudDiscoverySource, endpointMetadataResult) {
      if (cloudDiscoverySource !== AuthorityMetadataSource.CACHE && (endpointMetadataResult == null ? void 0 : endpointMetadataResult.source) !== AuthorityMetadataSource.CACHE) {
        metadataEntity.expiresAt = generateAuthorityMetadataExpiresAt();
        metadataEntity.canonical_authority = this.canonicalAuthority;
      }
      const cacheKey = this.cacheManager.generateAuthorityMetadataCacheKey(metadataEntity.preferred_cache, this.correlationId);
      this.cacheManager.setAuthorityMetadata(cacheKey, metadataEntity, this.correlationId);
      this.metadata = metadataEntity;
    }
    /**
     * Update AuthorityMetadataEntity with new endpoints and return where the information came from
     * @param metadataEntity
     */
    updateEndpointMetadata(metadataEntity) {
      return __async(this, null, function* () {
        var _a, _b;
        const localMetadata = this.updateEndpointMetadataFromLocalSources(metadataEntity);
        if (localMetadata) {
          if (localMetadata.source === AuthorityMetadataSource.HARDCODED_VALUES) {
            if ((_a = this.authorityOptions.azureRegionConfiguration) == null ? void 0 : _a.azureRegion) {
              if (localMetadata.metadata) {
                const hardcodedMetadata = yield invokeAsync(this.updateMetadataWithRegionalInformation.bind(this), AuthorityUpdateMetadataWithRegionalInformation, this.logger, this.performanceClient, this.correlationId)(localMetadata.metadata);
                updateAuthorityEndpointMetadata(metadataEntity, hardcodedMetadata, false);
                metadataEntity.canonical_authority = this.canonicalAuthority;
              }
            }
          }
          return localMetadata.source;
        }
        let metadata = yield invokeAsync(this.getEndpointMetadataFromNetwork.bind(this), AuthorityGetEndpointMetadataFromNetwork, this.logger, this.performanceClient, this.correlationId)();
        if (metadata) {
          this.validateIssuer(metadata.issuer);
          if ((_b = this.authorityOptions.azureRegionConfiguration) == null ? void 0 : _b.azureRegion) {
            metadata = yield invokeAsync(this.updateMetadataWithRegionalInformation.bind(this), AuthorityUpdateMetadataWithRegionalInformation, this.logger, this.performanceClient, this.correlationId)(metadata);
          }
          updateAuthorityEndpointMetadata(metadataEntity, metadata, true);
          return AuthorityMetadataSource.NETWORK;
        } else {
          throw createClientAuthError(openIdConfigError, this.defaultOpenIdConfigurationEndpoint, this.correlationId);
        }
      });
    }
    /**
     * Updates endpoint metadata from local sources and returns where the information was retrieved from and the metadata config
     * response if the source is hardcoded metadata
     * @param metadataEntity
     * @returns
     */
    updateEndpointMetadataFromLocalSources(metadataEntity) {
      this.logger.verbose("1fi0kc", this.correlationId);
      const configMetadata = this.getEndpointMetadataFromConfig();
      if (configMetadata) {
        this.logger.verbose("06t0uj", this.correlationId);
        updateAuthorityEndpointMetadata(metadataEntity, configMetadata, false);
        return {
          source: AuthorityMetadataSource.CONFIG
        };
      }
      this.logger.verbose("151k0p", this.correlationId);
      const hardcodedMetadata = this.getEndpointMetadataFromHardcodedValues();
      if (hardcodedMetadata) {
        updateAuthorityEndpointMetadata(metadataEntity, hardcodedMetadata, false);
        return {
          source: AuthorityMetadataSource.HARDCODED_VALUES,
          metadata: hardcodedMetadata
        };
      } else {
        this.logger.verbose("1imop5", this.correlationId);
      }
      const metadataEntityExpired = isAuthorityMetadataExpired(metadataEntity);
      if (this.isAuthoritySameType(metadataEntity) && metadataEntity.endpointsFromNetwork && !metadataEntityExpired) {
        this.logger.verbose("16uq31", "");
        return { source: AuthorityMetadataSource.CACHE };
      } else if (metadataEntityExpired) {
        this.logger.verbose("0uoibc", "");
      }
      return null;
    }
    /**
     * Compares the number of url components after the domain to determine if the cached
     * authority metadata can be used for the requested authority. Protects against same domain different
     * authority such as login.microsoftonline.com/tenant and login.microsoftonline.com/tfp/tenant/policy
     * @param metadataEntity
     */
    isAuthoritySameType(metadataEntity) {
      const cachedAuthorityUrl = new UrlString(metadataEntity.canonical_authority, this.correlationId);
      const cachedParts = cachedAuthorityUrl.getUrlComponents().PathSegments;
      return cachedParts.length === this.canonicalAuthorityUrlComponents.PathSegments.length;
    }
    /**
     * Parse authorityMetadata config option
     */
    getEndpointMetadataFromConfig() {
      if (this.authorityOptions.authorityMetadata) {
        try {
          return JSON.parse(this.authorityOptions.authorityMetadata);
        } catch (e) {
          throw createClientConfigurationError(invalidAuthorityMetadata, this.correlationId);
        }
      }
      return null;
    }
    /**
     * Gets OAuth endpoints from the given OpenID configuration endpoint.
     *
     * @param hasHardcodedMetadata boolean
     */
    getEndpointMetadataFromNetwork() {
      return __async(this, null, function* () {
        const options = {};
        const openIdConfigurationEndpoint = this.defaultOpenIdConfigurationEndpoint;
        this.logger.verbose(`1y65x6 ${openIdConfigurationEndpoint}`, this.correlationId);
        try {
          const response = yield this.networkInterface.sendGetRequestAsync(openIdConfigurationEndpoint, options);
          const isValidResponse = isOpenIdConfigResponse(response.body);
          if (isValidResponse) {
            return response.body;
          } else {
            this.logger.verbose("1koyv8", this.correlationId);
            return null;
          }
        } catch (e) {
          this.logger.verbose(`0a9wik ${e}`, this.correlationId);
          return null;
        }
      });
    }
    /**
     * Get OAuth endpoints for common authorities.
     */
    getEndpointMetadataFromHardcodedValues() {
      if (this.hostnameAndPort in EndpointMetadata) {
        return EndpointMetadata[this.hostnameAndPort];
      }
      return null;
    }
    /**
     * Update the retrieved metadata with regional information.
     * User selected Azure region will be used if configured.
     */
    updateMetadataWithRegionalInformation(metadata) {
      return __async(this, null, function* () {
        var _a, _b;
        const userConfiguredAzureRegion = (_a = this.authorityOptions.azureRegionConfiguration) == null ? void 0 : _a.azureRegion;
        if (userConfiguredAzureRegion) {
          if (userConfiguredAzureRegion !== AZURE_REGION_AUTO_DISCOVER_FLAG) {
            this.regionDiscoveryMetadata.region_outcome = RegionDiscoveryOutcomes.CONFIGURED_NO_AUTO_DETECTION;
            this.regionDiscoveryMetadata.region_used = userConfiguredAzureRegion;
            return _Authority.replaceWithRegionalInformation(metadata, userConfiguredAzureRegion, this.correlationId);
          }
          const autodetectedRegionName = yield invokeAsync(this.regionDiscovery.detectRegion.bind(this.regionDiscovery), RegionDiscoveryDetectRegion, this.logger, this.performanceClient, this.correlationId)((_b = this.authorityOptions.azureRegionConfiguration) == null ? void 0 : _b.environmentRegion, this.regionDiscoveryMetadata);
          if (autodetectedRegionName) {
            this.regionDiscoveryMetadata.region_outcome = RegionDiscoveryOutcomes.AUTO_DETECTION_REQUESTED_SUCCESSFUL;
            this.regionDiscoveryMetadata.region_used = autodetectedRegionName;
            return _Authority.replaceWithRegionalInformation(metadata, autodetectedRegionName, this.correlationId);
          }
          this.regionDiscoveryMetadata.region_outcome = RegionDiscoveryOutcomes.AUTO_DETECTION_REQUESTED_FAILED;
        }
        return metadata;
      });
    }
    /**
     * Updates the AuthorityMetadataEntity with new aliases, preferred_network and preferred_cache
     * and returns where the information was retrieved from
     * @param metadataEntity
     * @returns AuthorityMetadataSource
     */
    updateCloudDiscoveryMetadata(metadataEntity) {
      return __async(this, null, function* () {
        const localMetadataSource = this.updateCloudDiscoveryMetadataFromLocalSources(metadataEntity);
        if (localMetadataSource) {
          return localMetadataSource;
        }
        const metadata = yield invokeAsync(this.getCloudDiscoveryMetadataFromNetwork.bind(this), AuthorityGetCloudDiscoveryMetadataFromNetwork, this.logger, this.performanceClient, this.correlationId)();
        if (metadata) {
          updateCloudDiscoveryMetadata(metadataEntity, metadata, true);
          return AuthorityMetadataSource.NETWORK;
        }
        throw createClientConfigurationError(untrustedAuthority, this.correlationId);
      });
    }
    updateCloudDiscoveryMetadataFromLocalSources(metadataEntity) {
      this.logger.verbose("1tpqlr", this.correlationId);
      this.logger.verbosePii(`1fy7uz ${this.authorityOptions.knownAuthorities || NOT_APPLICABLE}`, this.correlationId);
      this.logger.verbosePii(`08zabj ${this.authorityOptions.authorityMetadata || NOT_APPLICABLE}`, this.correlationId);
      this.logger.verbosePii(`1o1kv3 ${metadataEntity.canonical_authority || NOT_APPLICABLE}`, this.correlationId);
      const metadata = this.getCloudDiscoveryMetadataFromConfig();
      if (metadata) {
        this.logger.verbose("1nakio", this.correlationId);
        updateCloudDiscoveryMetadata(metadataEntity, metadata, false);
        return AuthorityMetadataSource.CONFIG;
      }
      this.logger.verbose("1x74aj", this.correlationId);
      const hardcodedMetadata = getCloudDiscoveryMetadataFromHardcodedValues(this.hostnameAndPort);
      if (hardcodedMetadata) {
        this.logger.verbose("0by47c", this.correlationId);
        updateCloudDiscoveryMetadata(metadataEntity, hardcodedMetadata, false);
        return AuthorityMetadataSource.HARDCODED_VALUES;
      }
      this.logger.verbose("0r2fzy", this.correlationId);
      const metadataEntityExpired = isAuthorityMetadataExpired(metadataEntity);
      if (this.isAuthoritySameType(metadataEntity) && metadataEntity.aliasesFromNetwork && !metadataEntityExpired) {
        this.logger.verbose("1uffgh", "");
        return AuthorityMetadataSource.CACHE;
      } else if (metadataEntityExpired) {
        this.logger.verbose("0uoibc", "");
      }
      return null;
    }
    /**
     * Parse cloudDiscoveryMetadata config or check knownAuthorities
     */
    getCloudDiscoveryMetadataFromConfig() {
      if (this.authorityType === AuthorityType.Ciam) {
        this.logger.verbose("04y84h", this.correlationId);
        return _Authority.createCloudDiscoveryMetadataFromHost(this.hostnameAndPort);
      }
      if (this.authorityOptions.cloudDiscoveryMetadata) {
        this.logger.verbose("0gszr3", this.correlationId);
        try {
          this.logger.verbose("1iifkx", this.correlationId);
          const parsedResponse = JSON.parse(this.authorityOptions.cloudDiscoveryMetadata);
          const metadata = getCloudDiscoveryMetadataFromNetworkResponse(parsedResponse.metadata, this.hostnameAndPort);
          this.logger.verbose("0q67e3", "");
          if (metadata) {
            this.logger.verbose("0hzfao", this.correlationId);
            return metadata;
          } else {
            this.logger.verbose("1ajz3u", this.correlationId);
          }
        } catch (e) {
          this.logger.verbose("1wq5tu", this.correlationId);
          throw createClientConfigurationError(invalidCloudDiscoveryMetadata, this.correlationId);
        }
      }
      if (this.isInKnownAuthorities(this.hostnameAndPort)) {
        this.logger.verbose("0mt9al", this.correlationId);
        return _Authority.createCloudDiscoveryMetadataFromHost(this.hostnameAndPort);
      }
      return null;
    }
    /**
     * Called to get metadata from network if CloudDiscoveryMetadata was not populated by config
     *
     * @param hasHardcodedMetadata boolean
     */
    getCloudDiscoveryMetadataFromNetwork() {
      return __async(this, null, function* () {
        const authorizationEndpoint = encodeURIComponent(`${this.canonicalAuthority}oauth2/v2.0/authorize`);
        const instanceDiscoveryEndpoint = `${AAD_INSTANCE_DISCOVERY_ENDPT}${authorizationEndpoint}`;
        const options = {};
        let match = null;
        try {
          const response = yield this.networkInterface.sendGetRequestAsync(instanceDiscoveryEndpoint, options);
          if (!(response.status >= 200 && response.status < 300)) {
            return null;
          }
          let typedResponseBody;
          let metadata;
          if (isCloudInstanceDiscoveryResponse(response.body)) {
            if ("error" in response.body) {
              return null;
            }
            typedResponseBody = response.body;
            metadata = typedResponseBody.metadata;
            this.logger.verbosePii(`1vglyt ${typedResponseBody.tenant_discovery_endpoint}`, this.correlationId);
          } else if (isCloudInstanceDiscoveryErrorResponse(response.body)) {
            this.logger.warning(`062uto ${response.status}`, this.correlationId);
            typedResponseBody = response.body;
            if (typedResponseBody.error === INVALID_INSTANCE) {
              this.logger.error("1x90tm", this.correlationId);
              return null;
            }
            this.logger.warning(`0wchdm ${typedResponseBody.error}`, this.correlationId);
            this.logger.warning(`1s5mpv ${typedResponseBody.error_description}`, this.correlationId);
            return null;
          } else {
            this.logger.error("0768g0", this.correlationId);
            return null;
          }
          this.logger.verbose("1lrobr", this.correlationId);
          match = getCloudDiscoveryMetadataFromNetworkResponse(metadata, this.hostnameAndPort);
          if (!match) {
            const endpoint = new URL(typedResponseBody.tenant_discovery_endpoint);
            if (endpoint.protocol !== "https:" || endpoint.origin !== new URL(this.canonicalAuthority).origin || endpoint.username || endpoint.password || endpoint.search || endpoint.hash) {
              return null;
            }
          }
        } catch (error) {
          if (error instanceof AuthError) {
            this.logger.error(`0vwhc7 ${error.errorCode} ${error.errorMessage}`, this.correlationId);
          } else {
            const typedError = error;
            this.logger.error(`0s2z41 ${typedError.name} ${typedError.message}`, this.correlationId);
          }
          return null;
        }
        if (!match) {
          this.logger.warning("0jp28q", this.correlationId);
          this.logger.verbose("130sd8", this.correlationId);
          match = _Authority.createCloudDiscoveryMetadataFromHost(this.hostnameAndPort);
        }
        return match;
      });
    }
    /**
     * Helper function to determine if a host is included in the knownAuthorities config option.
     */
    isInKnownAuthorities(host) {
      const normalizedHost = host.toLowerCase();
      const matches = this.authorityOptions.knownAuthorities.filter((authority) => {
        return authority && UrlString.getDomainFromUrl(authority, this.correlationId).toLowerCase() === normalizedHost;
      });
      return matches.length > 0;
    }
    /**
     * helper function to populate the authority based on azureCloudOptions
     * @param authorityString
     * @param azureCloudOptions
     */
    static generateAuthority(authorityString, azureCloudOptions) {
      let authorityAzureCloudInstance;
      if (azureCloudOptions && azureCloudOptions.azureCloudInstance !== AzureCloudInstance.None) {
        const tenant = azureCloudOptions.tenant ? azureCloudOptions.tenant : DEFAULT_COMMON_TENANT;
        authorityAzureCloudInstance = `${azureCloudOptions.azureCloudInstance}/${tenant}/`;
      }
      return authorityAzureCloudInstance ? authorityAzureCloudInstance : authorityString;
    }
    /**
     * Creates cloud discovery metadata object from a given host
     * @param host
     */
    static createCloudDiscoveryMetadataFromHost(host) {
      return {
        preferred_network: host,
        preferred_cache: host,
        aliases: [host]
      };
    }
    /**
     * helper function to generate environment from authority object
     */
    getPreferredCache() {
      if (this.managedIdentity) {
        return DEFAULT_AUTHORITY_HOST;
      } else if (this.discoveryComplete()) {
        return this.metadata.preferred_cache;
      } else {
        throw createClientAuthError(endpointResolutionError, this.correlationId);
      }
    }
    /**
     * Returns whether or not the provided host is an alias of this authority instance
     * @param host
     */
    isAlias(host) {
      return this.metadata.aliases.indexOf(host) > -1;
    }
    /**
     * Returns whether or not the provided host is an alias of a known Microsoft authority for purposes of endpoint discovery
     * @param host
     */
    isAliasOfKnownMicrosoftAuthority(host) {
      return InstanceDiscoveryMetadataAliases.has(host);
    }
    /**
     * Validates the `issuer` returned by an OIDC discovery document against
     * this authority, per
     * https://openid.net/specs/openid-connect-discovery-1_0.html#ProviderConfigurationValidation
     *
     * The issuer is accepted when ANY of the following holds:
     *  1. The issuer scheme + host + port match the authority's (path may
     *     differ). Applies to all authorities.
     *  2. The authority is a Microsoft cloud authority (public, sovereign,
     *     or CIAM), the issuer is HTTPS, and the issuer host is in the known
     *     Microsoft authority host set.
     *  3. Same as (2), but the issuer host is a single-label regional variant
     *     of a known Microsoft host (e.g. `westus.login.microsoftonline.com`).
     *  4. Same as (2), but the issuer host matches the CIAM tenant pattern
     *     `{tenant}.ciamlogin.com` with an optional `/{tenant}[.onmicrosoft.com][/v2.0]`
     *     path.
     *  5. The issuer host is HTTPS and is explicitly listed in the
     *     developer-configured `knownAuthorities`. This covers scenarios where
     *     the OIDC discovery document returns an issuer host that differs from
     *     the authority (e.g., a GUID-based issuer for a name-based CIAM authority).
     *
     * @param issuer The `issuer` value returned in the OIDC discovery document.
     * @throws ClientConfigurationError("issuer_validation_failed") on failure.
     */
    validateIssuer(issuer) {
      if (!issuer) {
        throw createClientConfigurationError(issuerValidationFailed, this.correlationId);
      }
      let issuerUrl;
      try {
        issuerUrl = new URL(issuer);
      } catch (e) {
        throw createClientConfigurationError(issuerValidationFailed, this.correlationId);
      }
      const issuerScheme = issuerUrl.protocol;
      const issuerHost = issuerUrl.host;
      const authorityScheme = (this.canonicalAuthorityUrlComponents.Protocol || "").toLowerCase();
      const authorityHost = (this.canonicalAuthorityUrlComponents.HostNameAndPort || "").toLowerCase();
      const matchesAuthorityOrigin = this.matchesAuthorityOrigin(issuerScheme, issuerHost, authorityScheme, authorityHost);
      const matchesKnownMicrosoftHost = issuerScheme === "https:" && this.isAliasOfKnownMicrosoftAuthority(issuerHost);
      const matchesRegionalMicrosoftHost = issuerScheme === "https:" && this.matchesRegionalMicrosoftHost(issuerHost);
      const matchesCiamTenantPattern = this.matchesCiamTenantPattern(issuerUrl, authorityHost, this.canonicalAuthorityUrlComponents.PathSegments);
      const matchesKnownAuthority = issuerScheme === "https:" && this.isInKnownAuthorities(issuerHost);
      if (matchesAuthorityOrigin || matchesKnownMicrosoftHost || matchesRegionalMicrosoftHost || matchesCiamTenantPattern || matchesKnownAuthority) {
        return;
      }
      throw createClientConfigurationError(issuerValidationFailed, this.correlationId);
    }
    /**
     * Rule 1: The issuer scheme + host (and port) match the authority's. Path
     * may differ. Applies to all authorities.
     */
    matchesAuthorityOrigin(issuerScheme, issuerHost, authorityScheme, authorityHost) {
      return issuerScheme === authorityScheme && issuerHost === authorityHost;
    }
    /**
     * Rule 3: The issuer host is a regional variant
     * (`{region}.{host}`) of a known Microsoft authority host.
     * E.g. `westus2.login.microsoft.com`.
     */
    matchesRegionalMicrosoftHost(issuerHost) {
      const firstDot = issuerHost.indexOf(".");
      if (firstDot > 0 && firstDot < issuerHost.length - 1) {
        const hostWithoutRegion = issuerHost.substring(firstDot + 1);
        return this.isAliasOfKnownMicrosoftAuthority(hostWithoutRegion);
      }
      return false;
    }
    /**
     * Rule 4: The issuer matches one of the well-known CIAM tenant patterns
     * (`https://{tenant}.ciamlogin.com[/{tenant}[.onmicrosoft.com][/v2.0]]`).
     *
     * The bare tenant name is extracted from the authority's first path segment
     * when available (stripping the `.onmicrosoft.com` suffix that
     * `transformCIAMAuthority` adds), or otherwise from the leftmost label of
     * the authority host (to support CIAM custom domain scenarios).
     *
     * Both `/{tenant}` and `/{tenant}.onmicrosoft.com` path forms are accepted
     * because the OIDC issuer may use either form depending on the authority URL
     * that was used to trigger discovery.
     */
    matchesCiamTenantPattern(issuerUrl, authorityHost, authorityPathSegments) {
      const pathSegment = authorityPathSegments[0];
      const tenantName = pathSegment ? pathSegment.endsWith(AAD_TENANT_DOMAIN_SUFFIX) ? pathSegment.slice(0, -AAD_TENANT_DOMAIN_SUFFIX.length) : pathSegment : authorityHost.split(".")[0];
      if (!tenantName) {
        return false;
      }
      const ciamBaseURL = `https://${tenantName}${CIAM_AUTH_URL}`;
      const validCiamPatterns = [
        ciamBaseURL,
        `${ciamBaseURL}/${tenantName}`,
        `${ciamBaseURL}/${tenantName}/v2.0`,
        `${ciamBaseURL}/${tenantName}${AAD_TENANT_DOMAIN_SUFFIX}`,
        `${ciamBaseURL}/${tenantName}${AAD_TENANT_DOMAIN_SUFFIX}/v2.0`
        // https://{tenant}.ciamlogin.com/{tenant}.onmicrosoft.com/v2.0
      ];
      const issuerPath = issuerUrl.pathname.replace(/\/+$/, "");
      const normalizedIssuer = `${issuerUrl.protocol}//${issuerUrl.host}${issuerPath}`;
      return validCiamPatterns.some((pattern) => pattern === normalizedIssuer);
    }
    /**
     * Checks whether the provided host is that of a public cloud authority
     *
     * @param authority string
     * @returns bool
     */
    static isPublicCloudAuthority(host) {
      return KNOWN_PUBLIC_CLOUDS.indexOf(host) >= 0;
    }
    /**
     * Rebuild the authority string with the region
     *
     * @param host string
     * @param region string
     */
    static buildRegionalAuthorityString(host, region, correlationId, queryString) {
      if (!isValidRegion(region)) {
        throw createClientConfigurationError(urlParseError, correlationId);
      }
      const authorityUrlInstance = new UrlString(host, correlationId);
      authorityUrlInstance.validateAsUri();
      const authorityUrlParts = authorityUrlInstance.getUrlComponents();
      let hostNameAndPort = `${region}.${authorityUrlParts.HostNameAndPort}`;
      if (this.isPublicCloudAuthority(authorityUrlParts.HostNameAndPort)) {
        hostNameAndPort = `${region}.${REGIONAL_AUTH_PUBLIC_CLOUD_SUFFIX}`;
      }
      const url = UrlString.constructAuthorityUriFromObject(__spreadProps(__spreadValues({}, authorityUrlParts), {
        HostNameAndPort: hostNameAndPort
      }), correlationId).urlString;
      if (queryString)
        return `${url}?${queryString}`;
      return url;
    }
    /**
     * Replace the endpoints in the metadata object with their regional equivalents.
     *
     * @param metadata OpenIdConfigResponse
     * @param azureRegion string
     */
    static replaceWithRegionalInformation(metadata, azureRegion, correlationId) {
      const regionalMetadata = __spreadValues({}, metadata);
      regionalMetadata.authorization_endpoint = _Authority.buildRegionalAuthorityString(regionalMetadata.authorization_endpoint, azureRegion, correlationId);
      regionalMetadata.token_endpoint = _Authority.buildRegionalAuthorityString(regionalMetadata.token_endpoint, azureRegion, correlationId);
      if (regionalMetadata.end_session_endpoint) {
        regionalMetadata.end_session_endpoint = _Authority.buildRegionalAuthorityString(regionalMetadata.end_session_endpoint, azureRegion, correlationId);
      }
      return regionalMetadata;
    }
    /**
     * Transform CIAM_AUTHORIY as per the below rules:
     * If no path segments found and it is a CIAM authority (hostname ends with .ciamlogin.com), then transform it
     *
     * NOTE: The transformation path should go away once STS supports CIAM with the format: `tenantIdorDomain.ciamlogin.com`
     * `ciamlogin.com` can also change in the future and we should accommodate the same
     *
     * @param authority
     */
    static transformCIAMAuthority(authority, correlationId) {
      let ciamAuthority = authority;
      const authorityUrl = new UrlString(authority, correlationId);
      const authorityUrlComponents = authorityUrl.getUrlComponents();
      if (authorityUrlComponents.PathSegments.length === 0 && authorityUrlComponents.HostNameAndPort.endsWith(CIAM_AUTH_URL)) {
        const tenantIdOrDomain = authorityUrlComponents.HostNameAndPort.split(".")[0];
        ciamAuthority = `${ciamAuthority}${tenantIdOrDomain}${AAD_TENANT_DOMAIN_SUFFIX}`;
      }
      return ciamAuthority;
    }
  };
  Authority.reservedTenantDomains = /* @__PURE__ */ new Set([
    "{tenant}",
    "{tenantid}",
    AADAuthority.COMMON,
    AADAuthority.CONSUMERS,
    AADAuthority.ORGANIZATIONS
  ]);
  function getTenantFromAuthorityString(authority, correlationId) {
    var _a;
    const authorityUrl = new UrlString(authority, correlationId);
    const authorityUrlComponents = authorityUrl.getUrlComponents();
    const tenantId = (_a = authorityUrlComponents.PathSegments.slice(-1)[0]) == null ? void 0 : _a.toLowerCase();
    switch (tenantId) {
      case AADAuthority.COMMON:
      case AADAuthority.ORGANIZATIONS:
      case AADAuthority.CONSUMERS:
        return void 0;
      default:
        return tenantId;
    }
  }
  function formatAuthorityUri(authorityUri) {
    return authorityUri.endsWith(FORWARD_SLASH) ? authorityUri : `${authorityUri}${FORWARD_SLASH}`;
  }
  function buildStaticAuthorityOptions(authOptions) {
    const rawCloudDiscoveryMetadata = authOptions.cloudDiscoveryMetadata;
    let cloudDiscoveryMetadata = void 0;
    if (rawCloudDiscoveryMetadata) {
      try {
        cloudDiscoveryMetadata = JSON.parse(rawCloudDiscoveryMetadata);
      } catch (e) {
        throw createClientConfigurationError(invalidCloudDiscoveryMetadata, "");
      }
    }
    return {
      canonicalAuthority: authOptions.authority ? formatAuthorityUri(authOptions.authority) : void 0,
      knownAuthorities: authOptions.knownAuthorities,
      cloudDiscoveryMetadata
    };
  }

  // node_modules/@azure/msal-common/dist-browser/authority/AuthorityFactory.mjs
  var AuthorityFactory_exports = {};
  __export(AuthorityFactory_exports, {
    createDiscoveredInstance: () => createDiscoveredInstance
  });
  function createDiscoveredInstance(authorityUri, networkClient, cacheManager, authorityOptions, logger, correlationId, performanceClient) {
    return __async(this, null, function* () {
      const authorityUriFinal = Authority.transformCIAMAuthority(formatAuthorityUri(authorityUri), correlationId);
      const acquireTokenAuthority = new Authority(authorityUriFinal, networkClient, cacheManager, authorityOptions, logger, correlationId, performanceClient);
      try {
        yield invokeAsync(acquireTokenAuthority.resolveEndpointsAsync.bind(acquireTokenAuthority), AuthorityResolveEndpointsAsync, logger, performanceClient, correlationId)();
        return acquireTokenAuthority;
      } catch (e) {
        throw createClientAuthError(endpointResolutionError, correlationId);
      }
    });
  }

  // node_modules/@azure/msal-common/dist-browser/request/RequestParameterBuilder.mjs
  var RequestParameterBuilder_exports = {};
  __export(RequestParameterBuilder_exports, {
    addApplicationTelemetry: () => addApplicationTelemetry,
    addAttributeTokens: () => addAttributeTokens,
    addAuthorizationCode: () => addAuthorizationCode,
    addBrokerParameters: () => addBrokerParameters,
    addCcsOid: () => addCcsOid,
    addCcsUpn: () => addCcsUpn,
    addClaims: () => addClaims,
    addCliData: () => addCliData,
    addClientAssertion: () => addClientAssertion,
    addClientAssertionType: () => addClientAssertionType,
    addClientId: () => addClientId,
    addClientInfo: () => addClientInfo,
    addClientSecret: () => addClientSecret,
    addCodeChallengeParams: () => addCodeChallengeParams,
    addCodeVerifier: () => addCodeVerifier,
    addCorrelationId: () => addCorrelationId,
    addDeviceCode: () => addDeviceCode,
    addDomainHint: () => addDomainHint,
    addEARParameters: () => addEARParameters,
    addExtraParameters: () => addExtraParameters,
    addGrantType: () => addGrantType,
    addIdTokenHint: () => addIdTokenHint,
    addInstanceAware: () => addInstanceAware,
    addLibraryInfo: () => addLibraryInfo,
    addLoginHint: () => addLoginHint,
    addLogoutHint: () => addLogoutHint,
    addNativeBroker: () => addNativeBroker,
    addNonce: () => addNonce,
    addOboAssertion: () => addOboAssertion,
    addPassword: () => addPassword,
    addPopToken: () => addPopToken,
    addPopupOriginCheckDone: () => addPopupOriginCheckDone,
    addPostLogoutRedirectUri: () => addPostLogoutRedirectUri,
    addPrompt: () => addPrompt,
    addRedirectUri: () => addRedirectUri,
    addRefreshToken: () => addRefreshToken,
    addRequestTokenUse: () => addRequestTokenUse,
    addResource: () => addResource,
    addResponseMode: () => addResponseMode,
    addResponseType: () => addResponseType,
    addScopes: () => addScopes,
    addServerTelemetry: () => addServerTelemetry,
    addSid: () => addSid,
    addSshJwk: () => addSshJwk,
    addState: () => addState,
    addThrottling: () => addThrottling,
    addUsername: () => addUsername,
    buildMergedClaims: () => buildMergedClaims,
    instrumentBrokerParams: () => instrumentBrokerParams
  });

  // node_modules/@azure/msal-common/dist-browser/request/ScopeSet.mjs
  var ScopeSet = class _ScopeSet {
    constructor(inputScopes, correlationId) {
      this.correlationId = correlationId;
      const scopeArr = inputScopes ? StringUtils.trimArrayEntries([...inputScopes]) : [];
      const filteredInput = scopeArr ? StringUtils.removeEmptyStringsFromArray(scopeArr) : [];
      if (!filteredInput || !filteredInput.length) {
        throw createClientConfigurationError(emptyInputScopesError, correlationId);
      }
      this.scopes = /* @__PURE__ */ new Set();
      filteredInput.forEach((scope) => this.scopes.add(scope));
    }
    /**
     * Factory method to create ScopeSet from space-delimited string
     * @param inputScopeString
     * @param appClientId
     * @param scopesRequired
     */
    static fromString(inputScopeString, correlationId) {
      const scopeString = inputScopeString || "";
      const inputScopes = scopeString.split(" ");
      return new _ScopeSet(inputScopes, correlationId);
    }
    /**
     * Creates the set of scopes to search for in cache lookups
     * @param inputScopeString
     * @returns
     */
    static createSearchScopes(inputScopeString, correlationId) {
      const scopesToUse = inputScopeString && inputScopeString.length > 0 ? inputScopeString : [...OIDC_DEFAULT_SCOPES];
      const scopeSet = new _ScopeSet(scopesToUse, correlationId);
      if (!scopeSet.containsOnlyOIDCScopes()) {
        scopeSet.removeOIDCScopes();
      } else {
        scopeSet.removeScope(OFFLINE_ACCESS_SCOPE);
      }
      return scopeSet;
    }
    /**
     * Check if a given scope is present in this set of scopes.
     * @param scope
     */
    containsScope(scope) {
      const lowerCaseScopes = this.printScopesLowerCase().split(" ");
      const lowerCaseScopesSet = new _ScopeSet(lowerCaseScopes, this.correlationId);
      return scope ? lowerCaseScopesSet.scopes.has(scope.toLowerCase()) : false;
    }
    /**
     * Check if a set of scopes is present in this set of scopes.
     * @param scopeSet
     */
    containsScopeSet(scopeSet) {
      if (!scopeSet || scopeSet.scopes.size <= 0) {
        return false;
      }
      return this.scopes.size >= scopeSet.scopes.size && scopeSet.asArray().every((scope) => this.containsScope(scope));
    }
    /**
     * Check if set of scopes contains only the defaults
     */
    containsOnlyOIDCScopes() {
      let defaultScopeCount = 0;
      OIDC_SCOPES.forEach((defaultScope) => {
        if (this.containsScope(defaultScope)) {
          defaultScopeCount += 1;
        }
      });
      return this.scopes.size === defaultScopeCount;
    }
    /**
     * Appends single scope if passed
     * @param newScope
     */
    appendScope(newScope) {
      if (newScope) {
        this.scopes.add(newScope.trim());
      }
    }
    /**
     * Appends multiple scopes if passed
     * @param newScopes
     */
    appendScopes(newScopes) {
      try {
        newScopes.forEach((newScope) => this.appendScope(newScope));
      } catch (e) {
        throw createClientAuthError(cannotAppendScopeSet, this.correlationId);
      }
    }
    /**
     * Removes element from set of scopes.
     * @param scope
     */
    removeScope(scope) {
      if (!scope) {
        throw createClientAuthError(cannotRemoveEmptyScope, this.correlationId);
      }
      this.scopes.delete(scope.trim());
    }
    /**
     * Removes default scopes from set of scopes
     * Primarily used to prevent cache misses if the default scopes are not returned from the server
     */
    removeOIDCScopes() {
      OIDC_SCOPES.forEach((defaultScope) => {
        this.scopes.delete(defaultScope);
      });
    }
    /**
     * Combines an array of scopes with the current set of scopes.
     * @param otherScopes
     */
    unionScopeSets(otherScopes) {
      if (!otherScopes) {
        throw createClientAuthError(emptyInputScopeSet, this.correlationId);
      }
      const unionScopes = /* @__PURE__ */ new Set();
      otherScopes.scopes.forEach((scope) => unionScopes.add(scope.toLowerCase()));
      this.scopes.forEach((scope) => unionScopes.add(scope.toLowerCase()));
      return unionScopes;
    }
    /**
     * Check if scopes intersect between this set and another.
     * @param otherScopes
     */
    intersectingScopeSets(otherScopes) {
      if (!otherScopes) {
        throw createClientAuthError(emptyInputScopeSet, this.correlationId);
      }
      if (!otherScopes.containsOnlyOIDCScopes()) {
        otherScopes.removeOIDCScopes();
      }
      const unionScopes = this.unionScopeSets(otherScopes);
      const sizeOtherScopes = otherScopes.getScopeCount();
      const sizeThisScopes = this.getScopeCount();
      const sizeUnionScopes = unionScopes.size;
      return sizeUnionScopes < sizeThisScopes + sizeOtherScopes;
    }
    /**
     * Returns size of set of scopes.
     */
    getScopeCount() {
      return this.scopes.size;
    }
    /**
     * Returns the scopes as an array of string values
     */
    asArray() {
      const array = [];
      this.scopes.forEach((val) => array.push(val));
      return array;
    }
    /**
     * Prints scopes into a space-delimited string
     */
    printScopes() {
      if (this.scopes) {
        const scopeArr = this.asArray();
        return scopeArr.join(" ");
      }
      return "";
    }
    /**
     * Prints scopes into a space-delimited lower-case string (used for caching)
     */
    printScopesLowerCase() {
      return this.printScopes().toLowerCase();
    }
  };

  // node_modules/@azure/msal-common/dist-browser/request/RequestParameterBuilder.mjs
  function instrumentBrokerParams(parameters, correlationId, performanceClient) {
    if (!correlationId) {
      return;
    }
    const clientId = parameters.get(CLIENT_ID);
    if (clientId && parameters.has(BROKER_CLIENT_ID)) {
      performanceClient == null ? void 0 : performanceClient.addFields({
        embeddedClientId: clientId,
        embeddedRedirectUri: parameters.get(REDIRECT_URI)
      }, correlationId);
    }
  }
  function addResponseType(parameters, responseType) {
    parameters.set(RESPONSE_TYPE, responseType);
  }
  function addResponseMode(parameters, responseMode) {
    parameters.set(RESPONSE_MODE, responseMode ? responseMode : ResponseMode.QUERY);
  }
  function addNativeBroker(parameters) {
    parameters.set(NATIVE_BROKER, "1");
  }
  function addScopes(parameters, scopes, correlationId, addOidcScopes = true, defaultScopes = OIDC_DEFAULT_SCOPES) {
    if (addOidcScopes && !defaultScopes.includes("openid") && !scopes.includes("openid")) {
      defaultScopes.push("openid");
    }
    const requestScopes = addOidcScopes ? [...scopes || [], ...defaultScopes] : scopes || [];
    const scopeSet = new ScopeSet(requestScopes, correlationId);
    parameters.set(SCOPE, scopeSet.printScopes());
  }
  function addClientId(parameters, clientId) {
    parameters.set(CLIENT_ID, clientId);
  }
  function addRedirectUri(parameters, redirectUri) {
    parameters.set(REDIRECT_URI, redirectUri);
  }
  function addPostLogoutRedirectUri(parameters, redirectUri) {
    parameters.set(POST_LOGOUT_URI, redirectUri);
  }
  function addIdTokenHint(parameters, idTokenHint) {
    parameters.set(ID_TOKEN_HINT, idTokenHint);
  }
  function addDomainHint(parameters, domainHint) {
    parameters.set(DOMAIN_HINT, domainHint);
  }
  function addLoginHint(parameters, loginHint) {
    parameters.set(LOGIN_HINT, loginHint);
  }
  function addCcsUpn(parameters, loginHint) {
    parameters.set(HeaderNames.CCS_HEADER, `UPN:${loginHint}`);
  }
  function addCcsOid(parameters, clientInfo) {
    parameters.set(HeaderNames.CCS_HEADER, `Oid:${clientInfo.uid}@${clientInfo.utid}`);
  }
  function addSid(parameters, sid) {
    parameters.set(SID, sid);
  }
  function addClaims(parameters, correlationId, claims, clientCapabilities, skipBrokerClaims, claimsToMerge, brokerRequest) {
    const mergedClaims = buildMergedClaims(claims, clientCapabilities, correlationId, claimsToMerge, brokerRequest != null ? brokerRequest : {
      skipBrokerClaims,
      embeddedClientId: parameters.get(BROKER_CLIENT_ID)
    });
    parameters.set(CLAIMS, mergedClaims);
  }
  function addCorrelationId(parameters, correlationId) {
    parameters.set(CLIENT_REQUEST_ID, correlationId);
  }
  function addLibraryInfo(parameters, libraryInfo) {
    parameters.set(X_CLIENT_SKU, libraryInfo.sku);
    parameters.set(X_CLIENT_VER, libraryInfo.version);
    if (libraryInfo.os) {
      parameters.set(X_CLIENT_OS, libraryInfo.os);
    }
    if (libraryInfo.cpu) {
      parameters.set(X_CLIENT_CPU, libraryInfo.cpu);
    }
  }
  function addApplicationTelemetry(parameters, appTelemetry) {
    if (appTelemetry == null ? void 0 : appTelemetry.appName) {
      parameters.set(X_APP_NAME, appTelemetry.appName);
    }
    if (appTelemetry == null ? void 0 : appTelemetry.appVersion) {
      parameters.set(X_APP_VER, appTelemetry.appVersion);
    }
  }
  function addPrompt(parameters, prompt) {
    parameters.set(PROMPT, prompt);
  }
  function addState(parameters, state) {
    if (state) {
      parameters.set(STATE, state);
    }
  }
  function addNonce(parameters, nonce) {
    parameters.set(NONCE, nonce);
  }
  function addCodeChallengeParams(parameters, codeChallenge, codeChallengeMethod) {
    if (codeChallenge && codeChallengeMethod) {
      parameters.set(CODE_CHALLENGE, codeChallenge);
      parameters.set(CODE_CHALLENGE_METHOD, codeChallengeMethod);
    } else {
      throw createClientConfigurationError(pkceParamsMissing, "");
    }
  }
  function addAuthorizationCode(parameters, code) {
    parameters.set(CODE, code);
  }
  function addDeviceCode(parameters, code) {
    parameters.set(DEVICE_CODE, code);
  }
  function addRefreshToken(parameters, refreshToken) {
    parameters.set(REFRESH_TOKEN, refreshToken);
  }
  function addCodeVerifier(parameters, codeVerifier) {
    parameters.set(CODE_VERIFIER, codeVerifier);
  }
  function addClientSecret(parameters, clientSecret) {
    parameters.set(CLIENT_SECRET, clientSecret);
  }
  function addClientAssertion(parameters, clientAssertion) {
    if (clientAssertion) {
      parameters.set(CLIENT_ASSERTION, clientAssertion);
    }
  }
  function addClientAssertionType(parameters, clientAssertionType) {
    if (clientAssertionType) {
      parameters.set(CLIENT_ASSERTION_TYPE, clientAssertionType);
    }
  }
  function addOboAssertion(parameters, oboAssertion) {
    parameters.set(OBO_ASSERTION, oboAssertion);
  }
  function addRequestTokenUse(parameters, tokenUse) {
    parameters.set(REQUESTED_TOKEN_USE, tokenUse);
  }
  function addGrantType(parameters, grantType) {
    parameters.set(GRANT_TYPE, grantType);
  }
  function addClientInfo(parameters) {
    parameters.set(CLIENT_INFO2, "1");
  }
  function addCliData(parameters) {
    parameters.set(CLI_DATA, "1");
  }
  function addInstanceAware(parameters) {
    if (!parameters.has(INSTANCE_AWARE)) {
      parameters.set(INSTANCE_AWARE, "true");
    }
  }
  function addPopupOriginCheckDone(parameters) {
    if (!parameters.has(POPUP_ORIGIN_CHECK_DONE)) {
      parameters.set(POPUP_ORIGIN_CHECK_DONE, "1");
    }
  }
  function addExtraParameters(parameters, extraParams) {
    Object.entries(extraParams).forEach(([key, value]) => {
      if (!parameters.has(key) && value) {
        parameters.set(key, value);
      }
    });
  }
  function buildMergedClaims(claims, clientCapabilities, correlationId = "", claimsToMerge, brokerRequest) {
    var _a;
    let mergedClaims = claims ? parseClaims(claims, correlationId) : {};
    if (claimsToMerge == null ? void 0 : claimsToMerge.trim()) {
      mergedClaims = deepMergeClaims(mergedClaims, parseClaims(claimsToMerge, correlationId));
    }
    if (!Object.prototype.hasOwnProperty.call(mergedClaims, ClaimsRequestKeys.ID_TOKEN)) {
      mergedClaims[ClaimsRequestKeys.ID_TOKEN] = {};
    }
    const idTokenClaims = mergedClaims[ClaimsRequestKeys.ID_TOKEN];
    for (const [key, value] of Object.entries(DEFAULT_ID_TOKEN_CLAIMS)) {
      if (!(key in idTokenClaims)) {
        idTokenClaims[key] = value;
      }
    }
    const serializedClaims = JSON.stringify(mergedClaims);
    return (_a = mergeClientCapabilities(serializedClaims, clientCapabilities, correlationId, brokerRequest)) != null ? _a : serializedClaims;
  }
  function addUsername(parameters, username) {
    parameters.set(PasswordGrantConstants.username, username);
  }
  function addPassword(parameters, password) {
    parameters.set(PasswordGrantConstants.password, password);
  }
  function addPopToken(parameters, cnfString) {
    if (cnfString) {
      parameters.set(TOKEN_TYPE, AuthenticationScheme.POP);
      parameters.set(REQ_CNF, cnfString);
    }
  }
  function addSshJwk(parameters, sshJwkString) {
    if (sshJwkString) {
      parameters.set(TOKEN_TYPE, AuthenticationScheme.SSH);
      parameters.set(REQ_CNF, sshJwkString);
    }
  }
  function addServerTelemetry(parameters, serverTelemetryManager) {
    parameters.set(X_CLIENT_CURR_TELEM, serverTelemetryManager.generateCurrentRequestHeaderValue());
    parameters.set(X_CLIENT_LAST_TELEM, serverTelemetryManager.generateLastRequestHeaderValue());
  }
  function addThrottling(parameters) {
    parameters.set(X_MS_LIB_CAPABILITY, X_MS_LIB_CAPABILITY_VALUE);
  }
  function addLogoutHint(parameters, logoutHint) {
    parameters.set(LOGOUT_HINT, logoutHint);
  }
  function addBrokerParameters(parameters, brokerClientId, brokerRedirectUri) {
    if (!parameters.has(BROKER_CLIENT_ID)) {
      parameters.set(BROKER_CLIENT_ID, brokerClientId);
    }
    if (!parameters.has(BROKER_REDIRECT_URI)) {
      parameters.set(BROKER_REDIRECT_URI, brokerRedirectUri);
    }
  }
  function addEARParameters(parameters, jwk, jweCrypto) {
    parameters.set(EAR_JWK, encodeURIComponent(jwk));
    const jweCryptoB64Encoded = "eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIn0";
    parameters.set(EAR_JWE_CRYPTO, jweCrypto != null ? jweCrypto : jweCryptoB64Encoded);
  }
  function addResource(parameters, resource) {
    if (resource) {
      parameters.set(RESOURCE, resource);
    }
  }
  function addAttributeTokens(parameters, attributeTokens) {
    const serialized = serializeAttributeTokens(attributeTokens);
    if (serialized) {
      parameters.set(ATTRIBUTE_TOKENS, serialized);
    } else {
      parameters.delete(ATTRIBUTE_TOKENS);
    }
  }

  // node_modules/@azure/msal-common/dist-browser/utils/UrlUtils.mjs
  var UrlUtils_exports = {};
  __export(UrlUtils_exports, {
    getDeserializedResponse: () => getDeserializedResponse,
    mapToQueryString: () => mapToQueryString,
    normalizeUrlForComparison: () => normalizeUrlForComparison,
    stripLeadingHashOrQuery: () => stripLeadingHashOrQuery,
    validateUrl: () => validateUrl
  });
  function stripLeadingHashOrQuery(responseString) {
    if (responseString.startsWith("#/")) {
      return responseString.substring(2);
    } else if (responseString.startsWith("#") || responseString.startsWith("?")) {
      return responseString.substring(1);
    }
    return responseString;
  }
  function getDeserializedResponse(responseString) {
    if (!responseString || responseString.indexOf("=") < 0) {
      return null;
    }
    try {
      const normalizedResponse = stripLeadingHashOrQuery(responseString);
      if (!/^[^=&?#/]+(?:=|&|$)/.test(normalizedResponse)) {
        return null;
      }
      const deserializedHash = Object.fromEntries(new URLSearchParams(normalizedResponse));
      if (deserializedHash.code || deserializedHash.ear_jwe || deserializedHash.error || deserializedHash.error_description || deserializedHash.state) {
        return deserializedHash;
      }
    } catch (e) {
      throw createClientAuthError(hashNotDeserialized, "");
    }
    return null;
  }
  function mapToQueryString(parameters) {
    const queryParameterArray = new Array();
    parameters.forEach((value, key) => {
      queryParameterArray.push(`${key}=${encodeURIComponent(value)}`);
    });
    return queryParameterArray.join("&");
  }
  function normalizeUrlForComparison(url, logger, correlationId) {
    if (!url) {
      return url;
    }
    const urlWithoutHash = url.split("#")[0];
    if (!urlWithoutHash) {
      return urlWithoutHash;
    }
    try {
      const urlObj = new URL(urlWithoutHash);
      if (!urlObj.search) {
        urlObj.search = "";
      }
      let pathname;
      try {
        pathname = decodeURIComponent(urlObj.pathname);
      } catch (e) {
        pathname = urlObj.pathname;
      }
      if (!pathname.endsWith("/")) {
        pathname += "/";
      }
      urlObj.pathname = pathname;
      return urlObj.href;
    } catch (e) {
      logger == null ? void 0 : logger.error(`15apdm ${e}`, correlationId || "");
      throw createClientConfigurationError(urlParseError, correlationId || "");
    }
  }
  function validateUrl(url, logger, correlationId) {
    try {
      new URL(url);
    } catch (e) {
      logger == null ? void 0 : logger.error(`1lrjz7 ${e}`, correlationId || "");
      throw createClientConfigurationError(urlParseError, correlationId || "");
    }
  }

  // node_modules/@azure/msal-common/dist-browser/crypto/ICrypto.mjs
  var JsonWebTokenAlgorithms = {
    ES256: "ES256",
    RS256: "RS256"
  };
  var DEFAULT_CRYPTO_IMPLEMENTATION = {
    createNewGuid: () => {
      throw createClientAuthError(methodNotImplemented, "");
    },
    base64Decode: () => {
      throw createClientAuthError(methodNotImplemented, "");
    },
    base64Encode: () => {
      throw createClientAuthError(methodNotImplemented, "");
    },
    base64UrlEncode: () => {
      throw createClientAuthError(methodNotImplemented, "");
    },
    encodeKid: () => {
      throw createClientAuthError(methodNotImplemented, "");
    },
    removeTokenBindingKey(kid, correlationId) {
      return __async(this, null, function* () {
        throw createClientAuthError(methodNotImplemented, correlationId);
      });
    },
    clearKeystore(correlationId) {
      return __async(this, null, function* () {
        throw createClientAuthError(methodNotImplemented, correlationId);
      });
    },
    signTokenBindingJwt(header, payload, kid, correlationId) {
      return __async(this, null, function* () {
        throw createClientAuthError(methodNotImplemented, correlationId);
      });
    },
    hashString() {
      return __async(this, null, function* () {
        throw createClientAuthError(methodNotImplemented, "");
      });
    }
  };

  // node_modules/@azure/msal-common/dist-browser/crypto/ITokenBindingKeyManager.mjs
  var DEFAULT_TOKEN_BINDING_KEY_MANAGER = {
    provisionTokenBindingKey(request) {
      return __async(this, null, function* () {
        throw createClientAuthError(methodNotImplemented, request.correlationId);
      });
    },
    removeTokenBindingKey(_kid, correlationId) {
      return __async(this, null, function* () {
        throw createClientAuthError(methodNotImplemented, correlationId);
      });
    },
    getTokenBindingPublicKeyJwk(_kid, correlationId) {
      return __async(this, null, function* () {
        throw createClientAuthError(methodNotImplemented, correlationId);
      });
    }
  };

  // node_modules/@azure/msal-common/dist-browser/logger/Logger.mjs
  var LogLevel;
  (function(LogLevel2) {
    LogLevel2[LogLevel2["Error"] = 0] = "Error";
    LogLevel2[LogLevel2["Warning"] = 1] = "Warning";
    LogLevel2[LogLevel2["Info"] = 2] = "Info";
    LogLevel2[LogLevel2["Verbose"] = 3] = "Verbose";
    LogLevel2[LogLevel2["Trace"] = 4] = "Trace";
  })(LogLevel || (LogLevel = {}));
  var CACHE_CAPACITY = 50;
  var MAX_LOGS_PER_CORRELATION = 500;
  var correlationCache = /* @__PURE__ */ new Map();
  function markAsRecentlyUsed(correlationId, data) {
    correlationCache.delete(correlationId);
    correlationCache.set(correlationId, data);
  }
  function addLogToCache(correlationId, loggedMessage) {
    const currentTime = Date.now();
    let data = correlationCache.get(correlationId);
    if (data) {
      markAsRecentlyUsed(correlationId, data);
    } else {
      data = { logs: [], firstEventTime: currentTime };
      correlationCache.set(correlationId, data);
      if (correlationCache.size > CACHE_CAPACITY) {
        const firstKey = correlationCache.keys().next().value;
        if (firstKey !== void 0) {
          correlationCache.delete(firstKey);
        }
      }
    }
    data.logs.push(__spreadProps(__spreadValues({}, loggedMessage), {
      milliseconds: currentTime - data.firstEventTime
    }));
    if (data.logs.length > MAX_LOGS_PER_CORRELATION) {
      data.logs.shift();
    }
  }
  function getMessageHash(str) {
    if (str.length < 6) {
      return null;
    }
    if (str.length > 6 && str[6] !== " ") {
      return null;
    }
    for (let i = 0; i < 6; i++) {
      const char = str[i];
      const isAlphaNumeric = char >= "a" && char <= "z" || char >= "A" && char <= "Z" || char >= "0" && char <= "9";
      if (!isAlphaNumeric) {
        return null;
      }
    }
    return str.substring(0, 6);
  }
  var Logger = class _Logger {
    constructor(loggerOptions, packageName, packageVersion) {
      this.level = LogLevel.Info;
      const defaultLoggerCallback = () => {
        return;
      };
      const setLoggerOptions = loggerOptions || _Logger.createDefaultLoggerOptions();
      this.localCallback = setLoggerOptions.loggerCallback || defaultLoggerCallback;
      this.piiLoggingEnabled = setLoggerOptions.piiLoggingEnabled || false;
      this.level = typeof setLoggerOptions.logLevel === "number" ? setLoggerOptions.logLevel : LogLevel.Info;
      this.packageName = packageName || "";
      this.packageVersion = packageVersion || "";
    }
    static createDefaultLoggerOptions() {
      return {
        loggerCallback: () => {
        },
        piiLoggingEnabled: false,
        logLevel: LogLevel.Info
      };
    }
    /**
     * Create new Logger with existing configurations.
     */
    clone(packageName, packageVersion) {
      return new _Logger({
        loggerCallback: this.localCallback,
        piiLoggingEnabled: this.piiLoggingEnabled,
        logLevel: this.level
      }, packageName, packageVersion);
    }
    /**
     * Log message with required options.
     */
    logMessage(logMessage, options) {
      const correlationId = options.correlationId;
      const messageHash = getMessageHash(logMessage);
      if (messageHash) {
        const loggedMessage = {
          hash: messageHash,
          level: options.logLevel,
          containsPii: options.containsPii || false,
          milliseconds: 0
          // Will be calculated in addLogToCache
        };
        addLogToCache(correlationId, loggedMessage);
      }
      if (options.logLevel > this.level || !this.piiLoggingEnabled && options.containsPii) {
        return;
      }
      const timestamp = (/* @__PURE__ */ new Date()).toUTCString();
      const logHeader = `[${timestamp}] : [${correlationId}]`;
      const log = `${logHeader} : ${this.packageName}@${this.packageVersion} : ${LogLevel[options.logLevel]} - ${logMessage}`;
      this.executeCallback(options.logLevel, log, options.containsPii || false);
    }
    /**
     * Execute callback with message.
     */
    executeCallback(level, message, containsPii) {
      if (this.localCallback) {
        this.localCallback(level, message, containsPii);
      }
    }
    /**
     * Logs error messages.
     */
    error(message, correlationId) {
      this.logMessage(message, {
        logLevel: LogLevel.Error,
        containsPii: false,
        correlationId
      });
    }
    /**
     * Logs error messages with PII.
     */
    errorPii(message, correlationId) {
      this.logMessage(message, {
        logLevel: LogLevel.Error,
        containsPii: true,
        correlationId
      });
    }
    /**
     * Logs warning messages.
     */
    warning(message, correlationId) {
      this.logMessage(message, {
        logLevel: LogLevel.Warning,
        containsPii: false,
        correlationId
      });
    }
    /**
     * Logs warning messages with PII.
     */
    warningPii(message, correlationId) {
      this.logMessage(message, {
        logLevel: LogLevel.Warning,
        containsPii: true,
        correlationId
      });
    }
    /**
     * Logs info messages.
     */
    info(message, correlationId) {
      this.logMessage(message, {
        logLevel: LogLevel.Info,
        containsPii: false,
        correlationId
      });
    }
    /**
     * Logs info messages with PII.
     */
    infoPii(message, correlationId) {
      this.logMessage(message, {
        logLevel: LogLevel.Info,
        containsPii: true,
        correlationId
      });
    }
    /**
     * Logs verbose messages.
     */
    verbose(message, correlationId) {
      this.logMessage(message, {
        logLevel: LogLevel.Verbose,
        containsPii: false,
        correlationId
      });
    }
    /**
     * Logs verbose messages with PII.
     */
    verbosePii(message, correlationId) {
      this.logMessage(message, {
        logLevel: LogLevel.Verbose,
        containsPii: true,
        correlationId
      });
    }
    /**
     * Logs trace messages.
     */
    trace(message, correlationId) {
      this.logMessage(message, {
        logLevel: LogLevel.Trace,
        containsPii: false,
        correlationId
      });
    }
    /**
     * Logs trace messages with PII.
     */
    tracePii(message, correlationId) {
      this.logMessage(message, {
        logLevel: LogLevel.Trace,
        containsPii: true,
        correlationId
      });
    }
    /**
     * Returns whether PII Logging is enabled or not.
     */
    isPiiLoggingEnabled() {
      return this.piiLoggingEnabled || false;
    }
  };

  // node_modules/@azure/msal-common/dist-browser/packageMetadata.mjs
  var name = "@azure/msal-common";
  var version = "16.18.1";

  // node_modules/@azure/msal-common/dist-browser/error/CacheErrorCodes.mjs
  var CacheErrorCodes_exports = {};
  __export(CacheErrorCodes_exports, {
    cacheErrorUnknown: () => cacheErrorUnknown,
    cacheQuotaExceeded: () => cacheQuotaExceeded
  });
  var cacheQuotaExceeded = "cache_quota_exceeded";
  var cacheErrorUnknown = "cache_error_unknown";

  // node_modules/@azure/msal-common/dist-browser/error/CacheError.mjs
  var CacheError = class _CacheError extends Error {
    constructor(errorCode, errorMessage) {
      const message = errorMessage || getDefaultErrorMessage(errorCode);
      super(message);
      Object.setPrototypeOf(this, _CacheError.prototype);
      this.name = "CacheError";
      this.errorCode = errorCode;
      this.errorMessage = message;
    }
  };
  function createCacheError(e) {
    if (!(e instanceof Error)) {
      return new CacheError(cacheErrorUnknown);
    }
    if (e.name === "QuotaExceededError" || e.name === "NS_ERROR_DOM_QUOTA_REACHED" || e.message.includes("exceeded the quota")) {
      return new CacheError(cacheQuotaExceeded);
    } else {
      return new CacheError(e.name, e.message);
    }
  }

  // node_modules/@azure/msal-common/dist-browser/cache/CacheManager.mjs
  var CacheManager = class {
    constructor(clientId, cryptoImpl, logger, performanceClient, staticAuthorityOptions, tokenBindingKeyManager) {
      this.clientId = clientId;
      this.cryptoImpl = cryptoImpl;
      this.tokenBindingKeyManager = tokenBindingKeyManager;
      this.commonLogger = logger.clone(name, version);
      this.staticAuthorityOptions = staticAuthorityOptions;
      this.performanceClient = performanceClient;
    }
    /**
     * Returns all the accounts in the cache that match the optional filter. If no filter is provided, all accounts are returned.
     * @param accountFilter - (Optional) filter to narrow down the accounts returned
     * @returns Array of AccountInfo objects in cache
     */
    getAllAccounts(accountFilter = {}, correlationId) {
      return this.buildTenantProfiles(this.getAccountsFilteredBy(accountFilter, correlationId), correlationId, accountFilter);
    }
    /**
     * Gets first tenanted AccountInfo object found based on provided filters
     */
    getAccountInfoFilteredBy(accountFilter, correlationId) {
      if (Object.keys(accountFilter).length === 0 || Object.values(accountFilter).every((value) => value === null || value === void 0 || value === "")) {
        this.commonLogger.warning("1skb02", correlationId);
        return null;
      }
      const allAccounts = this.getAllAccounts(accountFilter, correlationId);
      if (allAccounts.length > 1) {
        const sortedAccounts = allAccounts.sort((a, b) => {
          const aHasClaims = a.idTokenClaims ? 1 : 0;
          const bHasClaims = b.idTokenClaims ? 1 : 0;
          return bHasClaims - aHasClaims;
        });
        return sortedAccounts[0];
      } else if (allAccounts.length === 1) {
        return allAccounts[0];
      } else {
        return null;
      }
    }
    /**
     * Returns a single matching
     * @param accountFilter
     * @returns
     */
    getBaseAccountInfo(accountFilter, correlationId) {
      const accountEntities = this.getAccountsFilteredBy(accountFilter, correlationId);
      if (accountEntities.length > 0) {
        return getAccountInfo(accountEntities[0]);
      } else {
        return null;
      }
    }
    /**
     * Matches filtered account entities with cached ID tokens that match the tenant profile-specific account filters
     * and builds the account info objects from the matching ID token's claims
     * @param cachedAccounts
     * @param accountFilter
     * @returns Array of AccountInfo objects that match account and tenant profile filters
     */
    buildTenantProfiles(cachedAccounts, correlationId, accountFilter) {
      return cachedAccounts.flatMap((accountEntity) => {
        return this.getTenantProfilesFromAccountEntity(accountEntity, correlationId, accountFilter == null ? void 0 : accountFilter.tenantId, accountFilter);
      });
    }
    getTenantedAccountInfoByFilter(accountInfo, tokenKeys, tenantProfile, correlationId, tenantProfileFilter) {
      let tenantedAccountInfo = null;
      let idTokenClaims;
      if (tenantProfileFilter) {
        if (!this.tenantProfileMatchesFilter(tenantProfile, tenantProfileFilter)) {
          return null;
        }
      }
      const idToken = this.getIdToken(accountInfo, correlationId, tokenKeys, tenantProfile.tenantId);
      if (idToken) {
        idTokenClaims = extractTokenClaims(idToken.secret, this.cryptoImpl.base64Decode, correlationId);
        if (!this.idTokenClaimsMatchTenantProfileFilter(idTokenClaims, tenantProfileFilter)) {
          return null;
        }
      }
      tenantedAccountInfo = updateAccountTenantProfileData(accountInfo, tenantProfile, idTokenClaims, idToken == null ? void 0 : idToken.secret);
      return tenantedAccountInfo;
    }
    getTenantProfilesFromAccountEntity(accountEntity, correlationId, targetTenantId, tenantProfileFilter) {
      const accountInfo = getAccountInfo(accountEntity);
      let searchTenantProfiles = accountInfo.tenantProfiles || /* @__PURE__ */ new Map();
      const tokenKeys = this.getTokenKeys();
      if (targetTenantId) {
        const tenantProfile = searchTenantProfiles.get(targetTenantId);
        if (tenantProfile) {
          searchTenantProfiles = /* @__PURE__ */ new Map([
            [targetTenantId, tenantProfile]
          ]);
        } else {
          return [];
        }
      }
      const matchingTenantProfiles = [];
      searchTenantProfiles.forEach((tenantProfile) => {
        const tenantedAccountInfo = this.getTenantedAccountInfoByFilter(accountInfo, tokenKeys, tenantProfile, correlationId, tenantProfileFilter);
        if (tenantedAccountInfo) {
          matchingTenantProfiles.push(tenantedAccountInfo);
        }
      });
      return matchingTenantProfiles;
    }
    tenantProfileMatchesFilter(tenantProfile, tenantProfileFilter) {
      if (!!tenantProfileFilter.localAccountId && !this.matchLocalAccountIdFromTenantProfile(tenantProfile, tenantProfileFilter.localAccountId)) {
        return false;
      }
      if (!!tenantProfileFilter.name && !(tenantProfile.name === tenantProfileFilter.name)) {
        return false;
      }
      if (tenantProfileFilter.isHomeTenant !== void 0 && !(tenantProfile.isHomeTenant === tenantProfileFilter.isHomeTenant)) {
        return false;
      }
      if (!!tenantProfileFilter.username && !this.matchUsername(tenantProfile.username, tenantProfileFilter.username) && !this.matchUsername(tenantProfile.upn, tenantProfileFilter.username)) {
        return false;
      }
      if (!!tenantProfileFilter.loginHint && !this.matchLoginHintWithTenantProfile(tenantProfile, tenantProfileFilter.loginHint)) {
        return false;
      }
      if (!!tenantProfileFilter.upn && !(tenantProfile.upn === tenantProfileFilter.upn)) {
        return false;
      }
      if (!!tenantProfileFilter.nativeAccountId && tenantProfile.nativeAccountId !== tenantProfileFilter.nativeAccountId) {
        return false;
      }
      return true;
    }
    idTokenClaimsMatchTenantProfileFilter(idTokenClaims, tenantProfileFilter) {
      if (tenantProfileFilter) {
        if (!!tenantProfileFilter.localAccountId && !this.matchLocalAccountIdFromTokenClaims(idTokenClaims, tenantProfileFilter.localAccountId)) {
          return false;
        }
        if (!!tenantProfileFilter.loginHint && !this.matchLoginHintFromTokenClaims(idTokenClaims, tenantProfileFilter.loginHint)) {
          return false;
        }
        if (!!tenantProfileFilter.username && !this.matchUsername(idTokenClaims.preferred_username, tenantProfileFilter.username) && !this.matchUsername(idTokenClaims.upn, tenantProfileFilter.username)) {
          return false;
        }
        if (!!tenantProfileFilter.name && !this.matchName(idTokenClaims, tenantProfileFilter.name)) {
          return false;
        }
        if (!!tenantProfileFilter.sid && !this.matchSid(idTokenClaims, tenantProfileFilter.sid)) {
          return false;
        }
      }
      return true;
    }
    /**
     * saves a cache record
     * @param cacheRecord {CacheRecord}
     * @param storeInCache {?StoreInCache}
     * @param correlationId {?string} correlation id
     */
    saveCacheRecord(cacheRecord, correlationId, kmsi, apiId, storeInCache) {
      return __async(this, null, function* () {
        var _a;
        if (!cacheRecord) {
          throw createClientAuthError(invalidCacheRecord, correlationId);
        }
        try {
          if (!!cacheRecord.account) {
            yield this.setAccount(cacheRecord.account, correlationId, kmsi, apiId);
          }
          if (!!cacheRecord.idToken && (storeInCache == null ? void 0 : storeInCache.idToken) !== false) {
            yield this.setIdTokenCredential(cacheRecord.idToken, correlationId, kmsi);
          }
          if (!!cacheRecord.accessToken && (storeInCache == null ? void 0 : storeInCache.accessToken) !== false) {
            yield this.saveAccessToken(cacheRecord.accessToken, correlationId, kmsi);
          }
          if (!!cacheRecord.refreshToken && (storeInCache == null ? void 0 : storeInCache.refreshToken) !== false) {
            yield this.setRefreshTokenCredential(cacheRecord.refreshToken, correlationId, kmsi);
          }
          if (!!cacheRecord.appMetadata) {
            this.setAppMetadata(cacheRecord.appMetadata, correlationId);
          }
        } catch (e) {
          (_a = this.commonLogger) == null ? void 0 : _a.error("0j476p", correlationId);
          if (e instanceof AuthError) {
            throw e;
          } else {
            throw createCacheError(e);
          }
        }
      });
    }
    /**
     * saves access token credential
     * @param credential - the access token entity to save
     * @param correlationId - unique identifier for the request
     * @param kmsi - keep me signed in flag
     */
    saveAccessToken(credential, correlationId, kmsi) {
      return __async(this, null, function* () {
        let additionalCacheKeyHash;
        if (credential.additionalCacheKeyComponents && Object.keys(credential.additionalCacheKeyComponents).length > 0) {
          additionalCacheKeyHash = yield this.getCacheKeySuffix(credential.additionalCacheKeyComponents);
        }
        const accessTokenFilter = {
          clientId: credential.clientId,
          credentialType: credential.credentialType,
          environment: credential.environment,
          homeAccountId: credential.homeAccountId,
          realm: credential.realm,
          tokenType: credential.tokenType,
          additionalCacheKeyComponents: credential.additionalCacheKeyComponents
        };
        const tokenKeys = this.getTokenKeys();
        const currentScopes = ScopeSet.fromString(credential.target, correlationId);
        const accessTokenKeysToRemove = [];
        tokenKeys.accessToken.forEach((key) => {
          if (!this.accessTokenKeyMatchesFilter(key, accessTokenFilter, false)) {
            return;
          }
          const tokenEntity = this.getAccessTokenCredential(key, correlationId);
          if (tokenEntity && this.credentialMatchesFilter(tokenEntity, accessTokenFilter, correlationId)) {
            const tokenScopeSet = ScopeSet.fromString(tokenEntity.target, correlationId);
            if (tokenScopeSet.intersectingScopeSets(currentScopes)) {
              accessTokenKeysToRemove.push(key);
            }
          }
        });
        for (const key of accessTokenKeysToRemove) {
          yield this.removeAccessTokenAndTokenBindingKey(key, correlationId, credential.keyId);
        }
        yield this.setAccessTokenCredential(credential, correlationId, kmsi, additionalCacheKeyHash);
      });
    }
    /** Returns the cache-key suffix for additional credential dimensions. */
    getCacheKeySuffix(components) {
      return __async(this, null, function* () {
        return this.cryptoImpl.hashString(JSON.stringify(components));
      });
    }
    /**
     * Builds access-token dimensions from semantic request inputs.
     * Node FMI and client claims retain precedence over the attribute-token fallback.
     */
    getAccessTokenCacheKeyComponents(request) {
      const components = {};
      if (request.fmiPath) {
        components.fmi_path = request.fmiPath;
      }
      if (request.claimsFromClient && !StringUtils.isEmptyObj(request.claimsFromClient)) {
        components.client_claims = request.claimsFromClient;
      }
      if (Object.keys(components).length) {
        return components;
      }
      const attributeTokens = serializeAttributeTokens(request.attributeTokens);
      return attributeTokens ? { attribute_tokens: attributeTokens } : void 0;
    }
    /** Whether a claims request requires renewal instead of a cache lookup. */
    hasAdditionalClaims(request) {
      return !StringUtils.isEmptyObj(request.claims);
    }
    /**
     * Retrieve account entities matching all provided tenant-agnostic filters; if no filter is set, get all account entities in the cache
     * Not checking for casing as keys are all generated in lower case, remember to convert to lower case if object properties are compared
     * @param accountFilter - An object containing Account properties to filter by
     */
    getAccountsFilteredBy(accountFilter, correlationId) {
      const allAccountKeys = this.getAccountKeys();
      const matchingAccounts = [];
      allAccountKeys.forEach((cacheKey) => {
        var _a;
        const entity = this.getAccount(cacheKey, correlationId);
        if (!entity) {
          return;
        }
        if (!!accountFilter.homeAccountId && !this.matchHomeAccountId(entity, accountFilter.homeAccountId)) {
          return;
        }
        if (!!accountFilter.environment && !this.matchEnvironment(entity, accountFilter.environment, correlationId)) {
          return;
        }
        if (!!accountFilter.realm && !this.matchRealm(entity, accountFilter.realm)) {
          return;
        }
        if (!!accountFilter.authorityType && !this.matchAuthorityType(entity, accountFilter.authorityType)) {
          return;
        }
        const tenantProfileFilter = {
          localAccountId: accountFilter == null ? void 0 : accountFilter.localAccountId,
          name: accountFilter == null ? void 0 : accountFilter.name,
          username: accountFilter == null ? void 0 : accountFilter.username,
          loginHint: accountFilter == null ? void 0 : accountFilter.loginHint,
          upn: accountFilter == null ? void 0 : accountFilter.upn,
          nativeAccountId: accountFilter == null ? void 0 : accountFilter.nativeAccountId
        };
        const matchingTenantProfiles = (_a = entity.tenantProfiles) == null ? void 0 : _a.filter((tenantProfile) => {
          return this.tenantProfileMatchesFilter(tenantProfile, tenantProfileFilter);
        });
        if (matchingTenantProfiles && matchingTenantProfiles.length === 0) {
          return;
        }
        matchingAccounts.push(entity);
      });
      return matchingAccounts;
    }
    /**
     * Returns whether or not the given credential entity matches the filter
     * @param entity
     * @param filter
     * @param correlationId
     * @returns
     */
    credentialMatchesFilter(entity, filter, correlationId) {
      if (!!filter.clientId && !this.matchClientId(entity, filter.clientId)) {
        return false;
      }
      if (!!filter.userAssertionHash && !this.matchUserAssertionHash(entity, filter.userAssertionHash)) {
        return false;
      }
      if (typeof filter.homeAccountId === "string" && !this.matchHomeAccountId(entity, filter.homeAccountId)) {
        return false;
      }
      if (!!filter.environment && !this.matchEnvironment(entity, filter.environment, correlationId)) {
        return false;
      }
      if (!!filter.realm && !this.matchRealm(entity, filter.realm)) {
        return false;
      }
      if (!!filter.credentialType && !this.matchCredentialType(entity, filter.credentialType)) {
        return false;
      }
      if (!!filter.familyId && !this.matchFamilyId(entity, filter.familyId)) {
        return false;
      }
      if (!!filter.target && !this.matchTarget(entity, filter.target, correlationId)) {
        return false;
      }
      if (entity.credentialType === CredentialType.ACCESS_TOKEN_WITH_AUTH_SCHEME) {
        if (!this.matchAccessTokenWithAuthScheme(entity, filter)) {
          return false;
        }
      }
      const entityComponents = entity.additionalCacheKeyComponents;
      const filterComponents = filter.additionalCacheKeyComponents;
      const entityHasComponents = !!entityComponents && Object.keys(entityComponents).length > 0;
      const filterHasComponents = !!filterComponents && Object.keys(filterComponents).length > 0;
      if (entityHasComponents !== filterHasComponents) {
        return false;
      }
      if (entityHasComponents && filterHasComponents) {
        const entityKeys = Object.keys(entityComponents).sort();
        const filterKeys = Object.keys(filterComponents).sort();
        if (entityKeys.length !== filterKeys.length) {
          return false;
        }
        for (let i = 0; i < entityKeys.length; i++) {
          if (entityKeys[i] !== filterKeys[i] || entityComponents[entityKeys[i]] !== filterComponents[filterKeys[i]]) {
            return false;
          }
        }
      }
      return true;
    }
    /**
     * retrieve appMetadata matching all provided filters; if no filter is set, get all appMetadata
     * @param filter
     * @param correlationId
     */
    getAppMetadataFilteredBy(filter, correlationId) {
      const allCacheKeys = this.getKeys();
      const matchingAppMetadata = {};
      allCacheKeys.forEach((cacheKey) => {
        if (!this.isAppMetadata(cacheKey)) {
          return;
        }
        const entity = this.getAppMetadata(cacheKey, correlationId);
        if (!entity) {
          return;
        }
        if (!!filter.environment && !this.matchEnvironment(entity, filter.environment, correlationId)) {
          return;
        }
        if (!!filter.clientId && !this.matchClientId(entity, filter.clientId)) {
          return;
        }
        matchingAppMetadata[cacheKey] = entity;
      });
      return matchingAppMetadata;
    }
    /**
     * retrieve authorityMetadata that contains a matching alias
     * @param host
     * @param correlationId
     */
    getAuthorityMetadataByAlias(host, correlationId) {
      const allCacheKeys = this.getAuthorityMetadataKeys();
      let matchedEntity = null;
      allCacheKeys.forEach((cacheKey) => {
        if (!this.isAuthorityMetadata(cacheKey) || cacheKey.indexOf(this.clientId) === -1) {
          return;
        }
        const entity = this.getAuthorityMetadata(cacheKey, correlationId);
        if (!entity) {
          return;
        }
        if (entity.aliases.indexOf(host) === -1) {
          return;
        }
        matchedEntity = entity;
      });
      return matchedEntity;
    }
    /**
     * Removes all accounts and related tokens from cache.
     */
    removeAllAccounts(correlationId) {
      const accounts = this.getAllAccounts({}, correlationId);
      accounts.forEach((account) => {
        this.removeAccount(account, correlationId);
      });
    }
    /**
     * Removes the account and related tokens for a given account key
     * @param account
     */
    removeAccount(account, correlationId) {
      const accountKeys = this.getAccountKeys();
      const keyFilter = (key) => {
        return key.includes(account.homeAccountId) && key.includes(account.environment);
      };
      this.getTokenKeys().idToken.filter(keyFilter).forEach((key) => {
        this.removeIdToken(key, correlationId);
      });
      this.removeAccountContext(account, correlationId);
      accountKeys.filter(keyFilter).forEach((key) => {
        this.removeItem(key, correlationId);
        this.performanceClient.incrementFields({ accountsRemoved: 1 }, correlationId);
      });
    }
    /**
     * Removes access and refresh tokens associated with the provided account,
     * preserving the account and its ID tokens.
     * @param account
     */
    removeAccountContext(account, correlationId) {
      const allTokenKeys = this.getTokenKeys();
      const keyFilter = (key) => {
        return key.includes(account.homeAccountId) && key.includes(account.environment);
      };
      allTokenKeys.accessToken.filter(keyFilter).forEach((key) => {
        this.removeAccessToken(key, correlationId);
      });
      allTokenKeys.refreshToken.filter(keyFilter).forEach((key) => {
        this.removeRefreshToken(key, correlationId);
      });
    }
    /**
     * returns a boolean if the given credential is removed
     * @param key
     * @param correlationId
     */
    removeAccessToken(key, correlationId) {
      const credential = this.removeAccessTokenCredential(key, correlationId);
      if (credential) {
        void this.removeTokenBindingKeyForCredential(credential, correlationId);
      }
    }
    /**
     * Removes an access token and waits for any unreferenced token-binding key
     * cleanup. Internal callers that require deterministic cleanup should use
     * this method instead of the synchronous public cache contract.
     */
    removeAccessTokenAndTokenBindingKey(key, correlationId, preservedKeyId) {
      return __async(this, null, function* () {
        const credential = this.removeAccessTokenCredential(key, correlationId);
        if (credential) {
          yield this.removeTokenBindingKeyForCredential(credential, correlationId, preservedKeyId);
        }
      });
    }
    removeAccessTokenCredential(key, correlationId) {
      const credential = this.getAccessTokenCredential(key, correlationId);
      if (!credential) {
        return null;
      }
      this.removeItem(key, correlationId);
      this.performanceClient.incrementFields({ accessTokensRemoved: 1 }, correlationId);
      return credential;
    }
    removeTokenBindingKeyForCredential(credential, correlationId, preservedKeyId) {
      return __async(this, null, function* () {
        var _a, _b;
        if (credential.credentialType.toLowerCase() === CredentialType.ACCESS_TOKEN_WITH_AUTH_SCHEME.toLowerCase()) {
          const tokenType = (_a = credential.tokenType) == null ? void 0 : _a.toLowerCase();
          switch (tokenType) {
            case AuthenticationScheme.POP:
            case AuthenticationScheme.DPOP.toLowerCase(): {
              const accessTokenWithAuthSchemeEntity = credential;
              const kid = accessTokenWithAuthSchemeEntity.keyId;
              if (kid && kid !== preservedKeyId && !this.isTokenBindingKeyReferenced(kid, correlationId)) {
                try {
                  yield this.tokenBindingKeyManager.removeTokenBindingKey(kid, correlationId);
                } catch (e) {
                  this.commonLogger.error("0id34f", correlationId);
                  (_b = this.performanceClient) == null ? void 0 : _b.incrementFields({ removeTokenBindingKeyFailure: 1 }, correlationId);
                }
              }
              break;
            }
          }
        }
      });
    }
    isTokenBindingKeyReferenced(keyId, correlationId) {
      return this.getTokenKeys().accessToken.some((accessTokenKey) => {
        const accessToken = this.getAccessTokenCredential(accessTokenKey, correlationId);
        return (accessToken == null ? void 0 : accessToken.keyId) === keyId;
      });
    }
    /**
     * Removes all app metadata objects from cache.
     */
    removeAppMetadata(correlationId) {
      const allCacheKeys = this.getKeys();
      allCacheKeys.forEach((cacheKey) => {
        if (this.isAppMetadata(cacheKey)) {
          this.removeItem(cacheKey, correlationId);
        }
      });
      return true;
    }
    /**
     * Retrieve IdTokenEntity from cache
     * @param account {AccountInfo}
     * @param tokenKeys {?TokenKeys}
     * @param targetRealm {?string}
     * @param performanceClient {?IPerformanceClient}
     * @param correlationId {?string}
     */
    getIdToken(account, correlationId, tokenKeys, targetRealm) {
      var _a, _b, _c;
      this.commonLogger.trace("1drz22", correlationId);
      const idTokenFilter = {
        homeAccountId: account.homeAccountId,
        environment: account.environment,
        credentialType: CredentialType.ID_TOKEN,
        clientId: this.clientId,
        realm: targetRealm
      };
      const idTokenMap = this.getIdTokensByFilter(idTokenFilter, correlationId, tokenKeys);
      const numIdTokens = idTokenMap.size;
      if (numIdTokens < 1) {
        this.commonLogger.info("1atvtd", correlationId);
        return null;
      } else if (numIdTokens > 1) {
        let tokensToBeRemoved = idTokenMap;
        if (!targetRealm) {
          const homeIdTokenMap = /* @__PURE__ */ new Map();
          idTokenMap.forEach((idToken, key) => {
            if (idToken.realm === account.tenantId) {
              homeIdTokenMap.set(key, idToken);
            }
          });
          const numHomeIdTokens = homeIdTokenMap.size;
          if (numHomeIdTokens < 1) {
            this.commonLogger.info("0ooalx", correlationId);
            return (_a = idTokenMap.values().next().value) != null ? _a : null;
          } else if (numHomeIdTokens === 1) {
            this.commonLogger.info("1eq2vc", correlationId);
            return (_b = homeIdTokenMap.values().next().value) != null ? _b : null;
          } else {
            tokensToBeRemoved = homeIdTokenMap;
          }
        }
        this.commonLogger.info("1ws328", correlationId);
        tokensToBeRemoved.forEach((idToken, key) => {
          this.removeIdToken(key, correlationId);
        });
        this.performanceClient.addFields({ multiMatchedID: idTokenMap.size }, correlationId);
        return null;
      }
      this.commonLogger.info("1sm769", correlationId);
      return (_c = idTokenMap.values().next().value) != null ? _c : null;
    }
    /**
     * Gets all idTokens matching the given filter
     * @param filter
     * @returns
     */
    getIdTokensByFilter(filter, correlationId, tokenKeys) {
      const idTokenKeys = tokenKeys && tokenKeys.idToken || this.getTokenKeys().idToken;
      const idTokens = /* @__PURE__ */ new Map();
      idTokenKeys.forEach((key) => {
        if (!this.idTokenKeyMatchesFilter(key, __spreadValues({
          clientId: this.clientId
        }, filter))) {
          return;
        }
        const idToken = this.getIdTokenCredential(key, correlationId);
        if (idToken && this.credentialMatchesFilter(idToken, filter, correlationId)) {
          idTokens.set(key, idToken);
        }
      });
      return idTokens;
    }
    /**
     * Validate the cache key against filter before retrieving and parsing cache value
     * @param key
     * @param filter
     * @returns
     */
    idTokenKeyMatchesFilter(inputKey, filter) {
      const key = inputKey.toLowerCase();
      if (filter.clientId && key.indexOf(filter.clientId.toLowerCase()) === -1) {
        return false;
      }
      if (filter.homeAccountId && key.indexOf(filter.homeAccountId.toLowerCase()) === -1) {
        return false;
      }
      return true;
    }
    /**
     * Removes idToken from the cache
     * @param key
     */
    removeIdToken(key, correlationId) {
      this.removeItem(key, correlationId);
    }
    /**
     * Removes refresh token from the cache
     * @param key
     */
    removeRefreshToken(key, correlationId) {
      this.removeItem(key, correlationId);
    }
    /**
     * Retrieve AccessTokenEntity from cache
     * @param account {AccountInfo}
     * @param request {BaseAuthRequest}
     * @param tokenKeys {?TokenKeys}
     * @param performanceClient {?IPerformanceClient}
     */
    getAccessToken(account, request, tokenKeys, targetRealm) {
      const correlationId = request.correlationId;
      this.commonLogger.trace("1t7hz1", correlationId);
      const scopes = ScopeSet.createSearchScopes(request.scopes, correlationId);
      const authScheme = request.authenticationScheme || AuthenticationScheme.BEARER;
      const normalizedAuthScheme = authScheme.toLowerCase();
      const credentialType = authScheme && authScheme.toLowerCase() !== AuthenticationScheme.BEARER.toLowerCase() ? CredentialType.ACCESS_TOKEN_WITH_AUTH_SCHEME : CredentialType.ACCESS_TOKEN;
      const additionalCacheKeyComponents = this.getAccessTokenCacheKeyComponents(request);
      const accessTokenFilter = {
        homeAccountId: account.homeAccountId,
        environment: account.environment,
        credentialType,
        clientId: this.clientId,
        realm: targetRealm || account.tenantId,
        target: scopes,
        tokenType: authScheme,
        keyId: authScheme === AuthenticationScheme.SSH ? request.sshKid : normalizedAuthScheme === AuthenticationScheme.DPOP.toLowerCase() ? request.popKid || request.dpopJkt : normalizedAuthScheme === AuthenticationScheme.POP.toLowerCase() ? request.popKid : void 0,
        additionalCacheKeyComponents
      };
      const accessTokenKeys = tokenKeys && tokenKeys.accessToken || this.getTokenKeys().accessToken;
      const accessTokens = [];
      const matchedKeys = [];
      accessTokenKeys.forEach((key) => {
        if (this.accessTokenKeyMatchesFilter(key, accessTokenFilter, true)) {
          const accessToken = this.getAccessTokenCredential(key, correlationId);
          if (accessToken && this.credentialMatchesFilter(accessToken, accessTokenFilter, correlationId)) {
            accessTokens.push(accessToken);
            matchedKeys.push(key);
          }
        }
      });
      if (accessTokens.length < 1) {
        this.commonLogger.info("1nckna", correlationId);
        return null;
      } else if (accessTokens.length > 1) {
        this.commonLogger.info("1wkfwp", correlationId);
        matchedKeys.forEach((key) => {
          this.removeAccessToken(key, correlationId);
        });
        this.performanceClient.addFields({ multiMatchedAT: accessTokens.length }, correlationId);
        return null;
      }
      this.commonLogger.info("06yt98", correlationId);
      return accessTokens[0];
    }
    /**
     * Validate the cache key against filter before retrieving and parsing cache value
     * @param key
     * @param filter
     * @param keyMustContainAllScopes
     * @returns
     */
    accessTokenKeyMatchesFilter(inputKey, filter, keyMustContainAllScopes) {
      const key = inputKey.toLowerCase();
      if (filter.clientId && key.indexOf(filter.clientId.toLowerCase()) === -1) {
        return false;
      }
      if (filter.homeAccountId && key.indexOf(filter.homeAccountId.toLowerCase()) === -1) {
        return false;
      }
      if (filter.realm && key.indexOf(filter.realm.toLowerCase()) === -1) {
        return false;
      }
      if (filter.target) {
        const scopes = filter.target.asArray();
        for (let i = 0; i < scopes.length; i++) {
          if (keyMustContainAllScopes && !key.includes(scopes[i].toLowerCase())) {
            return false;
          } else if (!keyMustContainAllScopes && key.includes(scopes[i].toLowerCase())) {
            return true;
          }
        }
      }
      return true;
    }
    /**
     * Gets all access tokens matching the filter
     * @param filter
     * @returns
     */
    getAccessTokensByFilter(filter, correlationId) {
      const tokenKeys = this.getTokenKeys();
      const accessTokens = [];
      tokenKeys.accessToken.forEach((key) => {
        if (!this.accessTokenKeyMatchesFilter(key, filter, true)) {
          return;
        }
        const accessToken = this.getAccessTokenCredential(key, correlationId);
        if (accessToken && this.credentialMatchesFilter(accessToken, filter, correlationId)) {
          accessTokens.push(accessToken);
        }
      });
      return accessTokens;
    }
    /**
     * Helper to retrieve the appropriate refresh token from cache
     * @param account {AccountInfo}
     * @param familyRT {boolean}
     * @param tokenKeys {?TokenKeys}
     * @param performanceClient {?IPerformanceClient}
     * @param correlationId {?string}
     */
    getRefreshToken(account, familyRT, correlationId, tokenKeys) {
      this.commonLogger.trace("0x53vi", correlationId);
      const id = familyRT ? THE_FAMILY_ID : void 0;
      const refreshTokenFilter = {
        homeAccountId: account.homeAccountId,
        environment: account.environment,
        credentialType: CredentialType.REFRESH_TOKEN,
        clientId: this.clientId,
        familyId: id
      };
      const refreshTokenKeys = tokenKeys && tokenKeys.refreshToken || this.getTokenKeys().refreshToken;
      const refreshTokens = [];
      refreshTokenKeys.forEach((key) => {
        if (this.refreshTokenKeyMatchesFilter(key, refreshTokenFilter)) {
          const refreshToken = this.getRefreshTokenCredential(key, correlationId);
          if (refreshToken && this.credentialMatchesFilter(refreshToken, refreshTokenFilter, correlationId)) {
            refreshTokens.push(refreshToken);
          }
        }
      });
      const numRefreshTokens = refreshTokens.length;
      if (numRefreshTokens < 1) {
        this.commonLogger.info("0dlw11", correlationId);
        return null;
      }
      if (numRefreshTokens > 1) {
        this.performanceClient.addFields({ multiMatchedRT: numRefreshTokens }, correlationId);
      }
      this.commonLogger.info("0wcnep", correlationId);
      return refreshTokens[0];
    }
    /**
     * Validate the cache key against filter before retrieving and parsing cache value
     * @param key
     * @param filter
     */
    refreshTokenKeyMatchesFilter(inputKey, filter) {
      const key = inputKey.toLowerCase();
      if (filter.familyId && key.indexOf(filter.familyId.toLowerCase()) === -1) {
        return false;
      }
      if (!filter.familyId && filter.clientId && key.indexOf(filter.clientId.toLowerCase()) === -1) {
        return false;
      }
      if (filter.homeAccountId && key.indexOf(filter.homeAccountId.toLowerCase()) === -1) {
        return false;
      }
      return true;
    }
    /**
     * Retrieve AppMetadataEntity from cache
     */
    readAppMetadataFromCache(environment, correlationId) {
      const appMetadataFilter = {
        environment,
        clientId: this.clientId
      };
      const appMetadata = this.getAppMetadataFilteredBy(appMetadataFilter, correlationId);
      const appMetadataEntries = Object.keys(appMetadata).map((key) => appMetadata[key]);
      const numAppMetadata = appMetadataEntries.length;
      if (numAppMetadata < 1) {
        return null;
      } else if (numAppMetadata > 1) {
        throw createClientAuthError(multipleMatchingAppMetadata, correlationId);
      }
      return appMetadataEntries[0];
    }
    /**
     * Return the family_id value associated  with FOCI
     * @param environment
     * @param clientId
     */
    isAppMetadataFOCI(environment, correlationId) {
      const appMetadata = this.readAppMetadataFromCache(environment, correlationId);
      return !!(appMetadata && appMetadata.familyId === THE_FAMILY_ID);
    }
    /**
     * helper to match account ids
     * @param value
     * @param homeAccountId
     */
    matchHomeAccountId(entity, homeAccountId) {
      return !!(typeof entity.homeAccountId === "string" && homeAccountId === entity.homeAccountId);
    }
    /**
     * helper to match account ids
     * @param entity
     * @param localAccountId
     * @returns
     */
    matchLocalAccountIdFromTokenClaims(tokenClaims, localAccountId) {
      const idTokenLocalAccountId = tokenClaims.oid || tokenClaims.sub;
      return localAccountId === idTokenLocalAccountId;
    }
    matchLocalAccountIdFromTenantProfile(tenantProfile, localAccountId) {
      return tenantProfile.localAccountId === localAccountId;
    }
    /**
     * helper to match names
     * @param entity
     * @param name
     * @returns true if the downcased name properties are present and match in the filter and the entity
     */
    matchName(claims, name3) {
      var _a;
      return !!(name3.toLowerCase() === ((_a = claims.name) == null ? void 0 : _a.toLowerCase()));
    }
    /**
     * helper to match usernames
     * @param entity
     * @param username
     * @returns
     */
    matchUsername(cachedUsername, filterUsername) {
      return !!(cachedUsername && typeof cachedUsername === "string" && (filterUsername == null ? void 0 : filterUsername.toLowerCase()) === cachedUsername.toLowerCase());
    }
    /**
     * helper to match loginhints
     * @param entity
     * @param loginHint
     * @returns
     */
    matchLoginHintWithTenantProfile(tenantProfile, loginHintFilter) {
      return tenantProfile.loginHint === loginHintFilter || tenantProfile.username === loginHintFilter || tenantProfile.upn === loginHintFilter;
    }
    /**
     * helper to match assertion
     * @param value
     * @param oboAssertion
     */
    matchUserAssertionHash(entity, userAssertionHash) {
      return !!(entity.userAssertionHash && userAssertionHash === entity.userAssertionHash);
    }
    /**
     * helper to match environment
     * @param value
     * @param environment
     */
    matchEnvironment(entity, environment, correlationId) {
      if (this.staticAuthorityOptions) {
        const staticAliases = getAliasesFromStaticSources(this.staticAuthorityOptions, this.commonLogger, correlationId);
        if (staticAliases.includes(environment) && staticAliases.includes(entity.environment)) {
          return true;
        }
      }
      const cloudMetadata = this.getAuthorityMetadataByAlias(environment, correlationId);
      if (cloudMetadata && cloudMetadata.aliases.indexOf(entity.environment) > -1) {
        return true;
      }
      return false;
    }
    /**
     * helper to match credential type
     * @param entity
     * @param credentialType
     */
    matchCredentialType(entity, credentialType) {
      return entity.credentialType && credentialType.toLowerCase() === entity.credentialType.toLowerCase();
    }
    /**
     * helper to match client ids
     * @param entity
     * @param clientId
     */
    matchClientId(entity, clientId) {
      return !!(entity.clientId && clientId === entity.clientId);
    }
    /**
     * helper to match family ids
     * @param entity
     * @param familyId
     */
    matchFamilyId(entity, familyId) {
      return !!(entity.familyId && familyId === entity.familyId);
    }
    /**
     * helper to match realm
     * @param entity
     * @param realm
     */
    matchRealm(entity, realm) {
      var _a;
      return !!(((_a = entity.realm) == null ? void 0 : _a.toLowerCase()) === realm.toLowerCase());
    }
    /**
     * helper to match loginHint which can be either:
     * 1. login_hint ID token claim
     * 2. username in cached account object
     * 3. upn in ID token claims
     * @param entity
     * @param loginHint
     * @returns
     */
    matchLoginHintFromTokenClaims(tokenClaims, loginHint) {
      if (tokenClaims.login_hint === loginHint) {
        return true;
      }
      if (tokenClaims.preferred_username === loginHint) {
        return true;
      }
      if (tokenClaims.upn === loginHint) {
        return true;
      }
      if (tokenClaims.emails && tokenClaims.emails.includes(loginHint)) {
        return true;
      }
      return false;
    }
    /**
     * Helper to match sid
     * @param entity
     * @param sid
     * @returns true if the sid claim is present and matches the filter
     */
    matchSid(idTokenClaims, sid) {
      return idTokenClaims.sid === sid;
    }
    matchAuthorityType(entity, authorityType) {
      return !!(entity.authorityType && authorityType.toLowerCase() === entity.authorityType.toLowerCase());
    }
    /**
     * Returns true if the target scopes are a subset of the current entity's scopes, false otherwise.
     * @param entity
     * @param target
     */
    matchTarget(entity, target, correlationId) {
      const isNotAccessTokenCredential = entity.credentialType !== CredentialType.ACCESS_TOKEN && entity.credentialType !== CredentialType.ACCESS_TOKEN_WITH_AUTH_SCHEME;
      if (isNotAccessTokenCredential || !entity.target) {
        return false;
      }
      const entityScopeSet = ScopeSet.fromString(entity.target, correlationId);
      return entityScopeSet.containsScopeSet(target);
    }
    /**
     * Returns true if the credential's tokenType or Authentication Scheme matches the one in the request, false otherwise
     * @param entity
     * @param tokenType
     */
    matchTokenType(entity, tokenType) {
      return !!(entity.tokenType && entity.tokenType.toLowerCase() === tokenType.toLowerCase());
    }
    matchAccessTokenWithAuthScheme(entity, filter) {
      var _a;
      const normalizedFilterTokenType = (_a = filter.tokenType) == null ? void 0 : _a.toLowerCase();
      if (!!filter.tokenType && !this.matchTokenType(entity, filter.tokenType)) {
        return false;
      }
      switch (normalizedFilterTokenType) {
        case "dpop":
        case AuthenticationScheme.POP.toLowerCase():
        case AuthenticationScheme.SSH:
          return this.matchKeyBoundAccessToken(entity, filter);
        default:
          return true;
      }
    }
    matchKeyBoundAccessToken(entity, filter) {
      if (!filter.keyId) {
        return true;
      }
      return this.matchKeyId(entity, filter.keyId);
    }
    /**
     * Returns true if the credential's keyId matches the one in the request, false otherwise
     * @param entity
     * @param keyId
     */
    matchKeyId(entity, keyId) {
      return !!(entity.keyId && entity.keyId === keyId);
    }
    /**
     * returns if a given cache entity is of the type appmetadata
     * @param key
     */
    isAppMetadata(key) {
      return key.indexOf(APP_METADATA) !== -1;
    }
    /**
     * returns if a given cache entity is of the type authoritymetadata
     * @param key
     */
    isAuthorityMetadata(key) {
      return key.indexOf(AUTHORITY_METADATA_CACHE_KEY) !== -1;
    }
    /**
     * returns cache key used for cloud instance metadata
     */
    generateAuthorityMetadataCacheKey(authority) {
      return `${AUTHORITY_METADATA_CACHE_KEY}-${this.clientId}-${authority}`;
    }
    /**
     * Helper to convert serialized data to object
     * @param obj
     * @param json
     */
    static toObject(obj, json) {
      for (const propertyName in json) {
        obj[propertyName] = json[propertyName];
      }
      return obj;
    }
  };
  var DefaultStorageClass = class extends CacheManager {
    setAccount() {
      return __async(this, null, function* () {
        throw createClientAuthError(methodNotImplemented, "");
      });
    }
    getAccount() {
      throw createClientAuthError(methodNotImplemented, "");
    }
    setIdTokenCredential() {
      return __async(this, null, function* () {
        throw createClientAuthError(methodNotImplemented, "");
      });
    }
    getIdTokenCredential() {
      throw createClientAuthError(methodNotImplemented, "");
    }
    setAccessTokenCredential() {
      return __async(this, null, function* () {
        throw createClientAuthError(methodNotImplemented, "");
      });
    }
    getAccessTokenCredential() {
      throw createClientAuthError(methodNotImplemented, "");
    }
    setRefreshTokenCredential() {
      return __async(this, null, function* () {
        throw createClientAuthError(methodNotImplemented, "");
      });
    }
    getRefreshTokenCredential() {
      throw createClientAuthError(methodNotImplemented, "");
    }
    setAppMetadata() {
      throw createClientAuthError(methodNotImplemented, "");
    }
    getAppMetadata() {
      throw createClientAuthError(methodNotImplemented, "");
    }
    setServerTelemetry() {
      throw createClientAuthError(methodNotImplemented, "");
    }
    getServerTelemetry() {
      throw createClientAuthError(methodNotImplemented, "");
    }
    setAuthorityMetadata() {
      throw createClientAuthError(methodNotImplemented, "");
    }
    getAuthorityMetadata() {
      throw createClientAuthError(methodNotImplemented, "");
    }
    getAuthorityMetadataKeys() {
      throw createClientAuthError(methodNotImplemented, "");
    }
    setThrottlingCache() {
      throw createClientAuthError(methodNotImplemented, "");
    }
    getThrottlingCache() {
      throw createClientAuthError(methodNotImplemented, "");
    }
    removeItem() {
      throw createClientAuthError(methodNotImplemented, "");
    }
    getKeys() {
      throw createClientAuthError(methodNotImplemented, "");
    }
    getAccountKeys() {
      throw createClientAuthError(methodNotImplemented, "");
    }
    getTokenKeys() {
      throw createClientAuthError(methodNotImplemented, "");
    }
    /* eslint-disable @typescript-eslint/no-unused-vars */
    generateCredentialKey(_credential, _hash) {
      throw createClientAuthError(methodNotImplemented, "");
    }
    generateAccountKey() {
      throw createClientAuthError(methodNotImplemented, "");
    }
  };

  // node_modules/@azure/msal-common/dist-browser/telemetry/performance/PerformanceEvent.mjs
  var PerformanceEventStatus = {
    NotStarted: 0,
    InProgress: 1,
    Completed: 2
  };

  // node_modules/@azure/msal-common/dist-browser/telemetry/performance/StubPerformanceClient.mjs
  var StubPerformanceClient = class {
    generateId() {
      return "callback-id";
    }
    startMeasurement(measureName, correlationId) {
      return {
        end: () => null,
        discard: () => {
        },
        add: () => {
        },
        increment: () => {
        },
        event: {
          eventId: this.generateId(),
          status: PerformanceEventStatus.InProgress,
          authority: "",
          libraryName: "",
          libraryVersion: "",
          clientId: "",
          name: measureName,
          startTimeMs: Date.now(),
          correlationId: correlationId || ""
        }
      };
    }
    endMeasurement() {
      return null;
    }
    discardMeasurements() {
      return;
    }
    removePerformanceCallback() {
      return true;
    }
    addPerformanceCallback() {
      return "";
    }
    emitEvents() {
      return;
    }
    addFields() {
      return;
    }
    addGlobalFields() {
      return;
    }
    incrementFields() {
      return;
    }
    cacheEventByCorrelationId() {
      return;
    }
  };

  // node_modules/@azure/msal-common/dist-browser/config/ClientConfiguration.mjs
  var DEFAULT_SYSTEM_OPTIONS = {
    tokenRenewalOffsetSeconds: DEFAULT_TOKEN_RENEWAL_OFFSET_SEC,
    preventCorsPreflight: false
  };
  var DEFAULT_LOGGER_IMPLEMENTATION = {
    loggerCallback: () => {
    },
    piiLoggingEnabled: false,
    logLevel: LogLevel.Info,
    correlationId: ""
  };
  var DEFAULT_NETWORK_IMPLEMENTATION = {
    sendGetRequestAsync() {
      return __async(this, null, function* () {
        throw createClientAuthError(methodNotImplemented, "");
      });
    },
    sendPostRequestAsync() {
      return __async(this, null, function* () {
        throw createClientAuthError(methodNotImplemented, "");
      });
    }
  };
  var DEFAULT_LIBRARY_INFO = {
    sku: SKU,
    version,
    cpu: "",
    os: ""
  };
  var DEFAULT_CLIENT_CREDENTIALS = {
    clientSecret: "",
    clientAssertion: void 0
  };
  var DEFAULT_AZURE_CLOUD_OPTIONS = {
    azureCloudInstance: AzureCloudInstance.None,
    tenant: `${DEFAULT_COMMON_TENANT}`
  };
  var DEFAULT_TELEMETRY_OPTIONS = {
    application: {
      appName: "",
      appVersion: ""
    }
  };
  function buildClientConfiguration({ authOptions: userAuthOptions, systemOptions: userSystemOptions, loggerOptions: userLoggerOption, storageInterface: storageImplementation, networkInterface: networkImplementation, cryptoInterface: cryptoImplementation, tokenBindingKeyManager, dpopNonceProvider, clientCredentials, libraryInfo, telemetry, serverTelemetryManager, persistencePlugin, serializableCache }) {
    const loggerOptions = __spreadValues(__spreadValues({}, DEFAULT_LOGGER_IMPLEMENTATION), userLoggerOption);
    const resolvedTokenBindingKeyManager = tokenBindingKeyManager || DEFAULT_TOKEN_BINDING_KEY_MANAGER;
    return {
      authOptions: buildAuthOptions(userAuthOptions),
      systemOptions: __spreadValues(__spreadValues({}, DEFAULT_SYSTEM_OPTIONS), userSystemOptions),
      loggerOptions,
      storageInterface: storageImplementation || new DefaultStorageClass(userAuthOptions.clientId, DEFAULT_CRYPTO_IMPLEMENTATION, new Logger(loggerOptions, name, version), new StubPerformanceClient(), void 0, resolvedTokenBindingKeyManager),
      networkInterface: networkImplementation || DEFAULT_NETWORK_IMPLEMENTATION,
      cryptoInterface: cryptoImplementation || DEFAULT_CRYPTO_IMPLEMENTATION,
      tokenBindingKeyManager: resolvedTokenBindingKeyManager,
      dpopNonceProvider,
      clientCredentials: clientCredentials || DEFAULT_CLIENT_CREDENTIALS,
      libraryInfo: __spreadValues(__spreadValues({}, DEFAULT_LIBRARY_INFO), libraryInfo),
      telemetry: __spreadValues(__spreadValues({}, DEFAULT_TELEMETRY_OPTIONS), telemetry),
      serverTelemetryManager: serverTelemetryManager || null,
      persistencePlugin: persistencePlugin || null,
      serializableCache: serializableCache || null
    };
  }
  function buildAuthOptions(authOptions) {
    return __spreadValues({
      clientCapabilities: [],
      azureCloudOptions: DEFAULT_AZURE_CLOUD_OPTIONS,
      instanceAware: false,
      isMcp: false
    }, authOptions);
  }
  function isOidcProtocolMode(config) {
    return config.authOptions.authority.options.protocolMode === ProtocolMode.OIDC;
  }

  // node_modules/@azure/msal-common/dist-browser/cache/persistence/TokenCacheContext.mjs
  var TokenCacheContext = class {
    constructor(tokenCache, hasChanged) {
      this.cache = tokenCache;
      this.hasChanged = hasChanged;
    }
    /**
     * boolean which indicates the changes in cache
     */
    get cacheHasChanged() {
      return this.hasChanged;
    }
    /**
     * function to retrieve the token cache
     */
    get tokenCache() {
      return this.cache;
    }
  };

  // node_modules/@azure/msal-common/dist-browser/error/JoseHeaderError.mjs
  var JoseHeaderError = class _JoseHeaderError extends AuthError {
    constructor(errorCode, correlationId, errorMessage) {
      super(errorCode, correlationId, errorMessage);
      this.name = "JoseHeaderError";
      Object.setPrototypeOf(this, _JoseHeaderError.prototype);
    }
  };
  function createJoseHeaderError(code, correlationId) {
    return new JoseHeaderError(code, correlationId);
  }

  // node_modules/@azure/msal-common/dist-browser/utils/ObjectUtils.mjs
  function isPlainObject2(value) {
    if (typeof value !== "object" || value === null || Object.prototype.toString.call(value) !== "[object Object]") {
      return false;
    }
    if (Object.getPrototypeOf(value) === null) {
      return true;
    }
    let proto = value;
    while (Object.getPrototypeOf(proto) !== null) {
      proto = Object.getPrototypeOf(proto);
    }
    return Object.getPrototypeOf(value) === proto;
  }

  // node_modules/@azure/msal-common/dist-browser/error/JoseHeaderErrorCodes.mjs
  var missingKidError = "missing_kid_error";
  var missingAlgError = "missing_alg_error";
  var missingJwkError = "missing_jwk_error";
  var invalidJwkError = "invalid_jwk_error";

  // node_modules/@azure/msal-common/dist-browser/crypto/JoseHeader.mjs
  var JoseHeader = class _JoseHeader {
    constructor(options, correlationId) {
      if (typeof options.alg !== "string" || !options.alg) {
        throw createJoseHeaderError(missingAlgError, correlationId);
      }
      this.typ = options.typ;
      this.alg = options.alg;
      this.kid = options.kid;
      this.jwk = options.jwk;
    }
    /**
     * Builds SignedHttpRequest formatted JOSE Header from the
     * JOSE Header options provided or previously set on the object.
     * Throws if keyId or algorithm aren't provided since they are required for Access Token Binding.
     * @param shrHeaderOptions
     * @param correlationId
     * @returns
     */
    static getShrHeader(shrHeaderOptions, correlationId) {
      if (!shrHeaderOptions.kid) {
        throw createJoseHeaderError(missingKidError, correlationId);
      }
      if (!shrHeaderOptions.alg) {
        throw createJoseHeaderError(missingAlgError, correlationId);
      }
      return new _JoseHeader({
        // Access Token PoP headers must have type pop, but the type header can be overriden for special cases
        typ: shrHeaderOptions.typ || JsonWebTokenTypes.Pop,
        kid: shrHeaderOptions.kid,
        alg: shrHeaderOptions.alg
      }, correlationId);
    }
    /**
     * Builds a DPoP formatted JOSE Header from the JOSE Header options provided.
     * Throws if public JWK or algorithm aren't provided since they are required for DPoP.
     * @param dpopHeaderOptions
     * @param correlationId
     * @returns
     */
    static getDpopHeader(dpopHeaderOptions, correlationId) {
      if (!isPlainObject2(dpopHeaderOptions.jwk)) {
        throw createJoseHeaderError(missingJwkError, correlationId);
      }
      if (!dpopHeaderOptions.alg) {
        throw createJoseHeaderError(missingAlgError, correlationId);
      }
      if (Object.keys(dpopHeaderOptions.jwk).length === 0) {
        throw createJoseHeaderError(invalidJwkError, correlationId);
      }
      return new _JoseHeader({
        typ: JsonWebTokenTypes.Dpop,
        alg: dpopHeaderOptions.alg,
        jwk: dpopHeaderOptions.jwk
      }, correlationId);
    }
  };

  // node_modules/@azure/msal-common/dist-browser/crypto/PopTokenGenerator.mjs
  var KeyLocation = {
    SW: "sw"
  };
  var SHR_TOKEN_BINDING_KEY_TYPE = "shr";
  var SHR_TOKEN_BINDING_KEY_ALGORITHM = JsonWebTokenAlgorithms.RS256;
  var PopTokenGenerator = class {
    constructor(cryptoUtils, tokenBindingKeyManager, performanceClient) {
      this.cryptoUtils = cryptoUtils;
      this.tokenBindingKeyManager = tokenBindingKeyManager;
      this.performanceClient = performanceClient;
    }
    /**
     * Generates the req_cnf validated at the RP in the POP protocol for SHR parameters
     * and returns an object containing the keyid, the full req_cnf string and the req_cnf string hash
     * @param request
     * @returns
     */
    generateCnf(request, logger) {
      return __async(this, null, function* () {
        const reqCnf = yield invokeAsync(this.generateKid.bind(this), PopTokenGenerateCnf, logger, this.performanceClient, request.correlationId)(request);
        const reqCnfString = this.cryptoUtils.base64UrlEncode(JSON.stringify(reqCnf));
        return {
          kid: reqCnf.kid,
          reqCnfString
        };
      });
    }
    /**
     * Generates key_id for a SHR token request
     * @param request
     * @returns
     */
    generateKid(request) {
      return __async(this, null, function* () {
        const kidThumbprint = yield this.tokenBindingKeyManager.provisionTokenBindingKey({
          correlationId: request.correlationId,
          tokenBindingKeyType: SHR_TOKEN_BINDING_KEY_TYPE,
          tokenBindingKeyAlgorithm: SHR_TOKEN_BINDING_KEY_ALGORITHM
        });
        return {
          kid: kidThumbprint,
          xms_ksl: KeyLocation.SW
        };
      });
    }
    /**
     * Signs the POP access_token with the local generated key-pair
     * @param accessToken
     * @param request
     * @returns
     */
    signPopToken(accessToken, keyId, request) {
      return __async(this, null, function* () {
        return this.signPayload(accessToken, keyId, request);
      });
    }
    /**
     * Utility function to generate the signed JWT for an access_token
     * @param payload
     * @param kid
     * @param request
     * @param claims
     * @returns
     */
    signPayload(payload, keyId, request, claims) {
      return __async(this, null, function* () {
        var _a;
        const { resourceRequestMethod, resourceRequestUri, shrClaims, shrNonce, shrOptions } = request;
        const resourceUrlString = resourceRequestUri ? new UrlString(resourceRequestUri, request.correlationId) : void 0;
        const resourceUrlComponents = resourceUrlString == null ? void 0 : resourceUrlString.getUrlComponents();
        const publicKeyJwk = yield this.tokenBindingKeyManager.getTokenBindingPublicKeyJwk(keyId, request.correlationId);
        const encodedKeyIdThumbprint = this.cryptoUtils.base64UrlEncode(JSON.stringify({ kid: keyId }));
        const shrAlgorithm = ((_a = shrOptions == null ? void 0 : shrOptions.header) == null ? void 0 : _a.alg) || publicKeyJwk.alg || SHR_TOKEN_BINDING_KEY_ALGORITHM;
        const shrHeader = JoseHeader.getShrHeader(__spreadProps(__spreadValues({}, shrOptions == null ? void 0 : shrOptions.header), {
          alg: shrAlgorithm,
          kid: encodedKeyIdThumbprint
        }), request.correlationId);
        const shrPayload = __spreadProps(__spreadValues({
          at: payload,
          ts: nowSeconds(),
          m: resourceRequestMethod == null ? void 0 : resourceRequestMethod.toUpperCase(),
          u: resourceUrlComponents == null ? void 0 : resourceUrlComponents.HostNameAndPort,
          nonce: shrNonce || this.cryptoUtils.createNewGuid(),
          p: resourceUrlComponents == null ? void 0 : resourceUrlComponents.AbsolutePath,
          q: (resourceUrlComponents == null ? void 0 : resourceUrlComponents.QueryString) ? [[], resourceUrlComponents.QueryString] : void 0,
          client_claims: shrClaims || void 0
        }, claims), {
          cnf: {
            jwk: publicKeyJwk
          }
        });
        return this.cryptoUtils.signTokenBindingJwt(shrHeader, shrPayload, keyId, request.correlationId);
      });
    }
  };

  // node_modules/@azure/msal-common/dist-browser/crypto/DpopNonceUtils.mjs
  function validateDpopNonce(nonce, correlationId = "") {
    if (typeof nonce !== "string" || nonce.length === 0) {
      throw createClientConfigurationError(invalidDpopNonce, correlationId);
    }
    return nonce;
  }
  function canonicalizeDpopResourceServer(resourceRequestUri, correlationId = "") {
    if (typeof resourceRequestUri !== "string" || !/^https:\/\//i.test(resourceRequestUri)) {
      throw createClientConfigurationError(invalidDpopHtu, correlationId);
    }
    let parsedUrl;
    try {
      parsedUrl = new URL(resourceRequestUri);
    } catch (e) {
      throw createClientConfigurationError(invalidDpopHtu, correlationId);
    }
    if (parsedUrl.protocol !== "https:" || parsedUrl.origin === "null" || !parsedUrl.hostname || parsedUrl.username || parsedUrl.password) {
      throw createClientConfigurationError(invalidDpopHtu, correlationId);
    }
    return parsedUrl.origin;
  }

  // node_modules/@azure/msal-common/dist-browser/crypto/DpopProofGenerator.mjs
  var DPOP_HTM_REGEX = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
  var DPOP_TOKEN_BINDING_KEY_TYPE = "dpop";
  var DPOP_JWT_HEADER_ALGORITHM = JsonWebTokenAlgorithms.ES256;
  function buildProofHeader(publicJwk, correlationId) {
    return JoseHeader.getDpopHeader({
      alg: DPOP_JWT_HEADER_ALGORITHM,
      jwk: publicJwk
    }, correlationId);
  }
  function normalizeHtm(htm, correlationId) {
    if (typeof htm !== "string" || !DPOP_HTM_REGEX.test(htm)) {
      throw createClientConfigurationError(invalidDpopHtm, correlationId);
    }
    return htm.toUpperCase();
  }
  function normalizeHtu(url, correlationId) {
    let parsedUrl;
    try {
      parsedUrl = new URL(url);
    } catch (e) {
      throw createClientConfigurationError(urlParseError, correlationId);
    }
    if (!/^https:\/\//i.test(url) || parsedUrl.protocol !== "https:" || parsedUrl.username || parsedUrl.password) {
      throw createClientConfigurationError(invalidDpopHtu, correlationId);
    }
    parsedUrl.search = "";
    parsedUrl.hash = "";
    return parsedUrl.href;
  }
  function normalizeDpopResourceRequestContext(context, correlationId = "") {
    return {
      htm: normalizeHtm(context.htm, correlationId),
      htu: normalizeHtu(context.htu, correlationId)
    };
  }
  var DpopProofGenerator = class {
    constructor(cryptoUtils, tokenBindingKeyManager) {
      this.cryptoUtils = cryptoUtils;
      this.tokenBindingKeyManager = tokenBindingKeyManager;
    }
    /**
     * Provisions a fresh DPoP key and returns the RFC 7638 JWK thumbprint used
     * as `dpop_jkt`.
     */
    generateJkt(correlationId = "") {
      return __async(this, null, function* () {
        return this.tokenBindingKeyManager.provisionTokenBindingKey({
          tokenBindingKeyType: DPOP_TOKEN_BINDING_KEY_TYPE,
          tokenBindingKeyAlgorithm: DPOP_JWT_HEADER_ALGORITHM,
          correlationId
        });
      });
    }
    /**
     * Builds RFC 9449 claims for a token-endpoint DPoP proof.
     * - htm is always "POST" because token endpoint requests use HTTP POST (RFC 9449 §5).
     * - htu is the normalized token endpoint URI (query and fragment stripped).
     * - jti is a fresh CSPRNG-backed unique identifier for every proof.
     */
    buildTokenProofClaims(params, correlationId = "") {
      const claims = {
        jti: this.cryptoUtils.createNewGuid(),
        htm: "POST",
        htu: normalizeHtu(params.tokenEndpoint, correlationId),
        iat: nowSeconds()
      };
      if (params.nonce !== void 0) {
        claims.nonce = validateDpopNonce(params.nonce, correlationId);
      }
      return claims;
    }
    /**
     * Builds and signs a compact DPoP proof JWT for a token-endpoint request.
     */
    generateTokenProof(params, keyId, correlationId = "") {
      return __async(this, null, function* () {
        return this.generateProof(this.buildTokenProofClaims(params, correlationId), keyId, correlationId);
      });
    }
    /**
     * Builds RFC 9449 claims for a resource-endpoint DPoP proof.
     * - htm is uppercased per RFC 9449 §4.2.
     * - htu is the normalized resource URI (query and fragment stripped).
     * - ath is the base64url-encoded SHA-256 hash of the ASCII access token.
     * - jti is a fresh CSPRNG-backed unique identifier for every proof.
     */
    buildResourceProofClaims(params, correlationId = "") {
      const resourceContext = normalizeDpopResourceRequestContext(params, correlationId);
      const claims = {
        jti: this.cryptoUtils.createNewGuid(),
        htm: resourceContext.htm,
        htu: resourceContext.htu,
        ath: params.ath,
        iat: nowSeconds()
      };
      if (params.nonce !== void 0) {
        claims.nonce = validateDpopNonce(params.nonce, correlationId);
      }
      return claims;
    }
    /**
     * Builds and signs a compact DPoP proof JWT for a resource request.
     */
    generateResourceProof(params, keyId, correlationId = "") {
      return __async(this, null, function* () {
        const { htu, htm, nonce } = params;
        if (!htu || !htm) {
          throw createClientConfigurationError(dpopMissingResourceContext, correlationId);
        }
        const ath = yield this.cryptoUtils.hashString(params.accessToken);
        return this.generateProof(this.buildResourceProofClaims({
          htu,
          htm,
          ath,
          nonce
        }, correlationId), keyId, correlationId);
      });
    }
    generateProof(claims, keyId, correlationId) {
      return __async(this, null, function* () {
        const publicJwk = yield this.tokenBindingKeyManager.getTokenBindingPublicKeyJwk(keyId, correlationId);
        return this.cryptoUtils.signTokenBindingJwt(buildProofHeader(publicJwk, correlationId), claims, keyId, correlationId);
      });
    }
  };

  // node_modules/@azure/msal-common/dist-browser/error/InteractionRequiredAuthErrorCodes.mjs
  var InteractionRequiredAuthErrorCodes_exports = {};
  __export(InteractionRequiredAuthErrorCodes_exports, {
    badToken: () => badToken,
    consentRequired: () => consentRequired,
    interactionRequired: () => interactionRequired,
    interruptedUser: () => interruptedUser,
    loginRequired: () => loginRequired,
    nativeAccountUnavailable: () => nativeAccountUnavailable,
    noTokensFound: () => noTokensFound,
    refreshTokenExpired: () => refreshTokenExpired,
    uiNotAllowed: () => uiNotAllowed
  });
  var noTokensFound = "no_tokens_found";
  var nativeAccountUnavailable = "native_account_unavailable";
  var refreshTokenExpired = "refresh_token_expired";
  var uiNotAllowed = "ui_not_allowed";
  var interactionRequired = "interaction_required";
  var consentRequired = "consent_required";
  var loginRequired = "login_required";
  var badToken = "bad_token";
  var interruptedUser = "interrupted_user";

  // node_modules/@azure/msal-common/dist-browser/error/InteractionRequiredAuthError.mjs
  var InteractionRequiredServerErrorMessage = [
    interactionRequired,
    consentRequired,
    loginRequired,
    badToken,
    uiNotAllowed,
    interruptedUser
  ];
  var InteractionRequiredAuthSubErrorMessage = [
    "message_only",
    "additional_action",
    "basic_action",
    "user_password_expired",
    "consent_required",
    "bad_token",
    "ui_not_allowed",
    "interrupted_user"
  ];
  var InteractionRequiredAuthError = class _InteractionRequiredAuthError extends AuthError {
    constructor(errorCode, correlationId, errorMessage, subError, timestamp, traceId, claims, errorNo) {
      super(errorCode, correlationId, errorMessage, subError);
      Object.setPrototypeOf(this, _InteractionRequiredAuthError.prototype);
      this.timestamp = timestamp || "";
      this.traceId = traceId || "";
      this.claims = claims || "";
      this.name = "InteractionRequiredAuthError";
      this.errorNo = errorNo;
    }
  };
  function isInteractionRequiredError(errorCode, errorString, subError) {
    const isInteractionRequiredErrorCode = !!errorCode && InteractionRequiredServerErrorMessage.indexOf(errorCode) > -1;
    const isInteractionRequiredSubError = !!subError && InteractionRequiredAuthSubErrorMessage.indexOf(subError) > -1;
    const isInteractionRequiredErrorDesc = !!errorString && InteractionRequiredServerErrorMessage.some((irErrorCode) => {
      return errorString.indexOf(irErrorCode) > -1;
    });
    return isInteractionRequiredErrorCode || isInteractionRequiredErrorDesc || isInteractionRequiredSubError;
  }
  function createInteractionRequiredAuthError(errorCode, correlationId, errorMessage) {
    return new InteractionRequiredAuthError(errorCode, correlationId, errorMessage);
  }

  // node_modules/@azure/msal-common/dist-browser/error/ServerError.mjs
  var ServerError = class _ServerError extends AuthError {
    constructor(errorCode, correlationId, errorMessage, subError, errorNo, status) {
      super(errorCode, correlationId, errorMessage, subError);
      this.name = "ServerError";
      this.errorNo = errorNo;
      this.status = status;
      Object.setPrototypeOf(this, _ServerError.prototype);
    }
  };

  // node_modules/@azure/msal-common/dist-browser/utils/ProtocolUtils.mjs
  var ProtocolUtils_exports = {};
  __export(ProtocolUtils_exports, {
    generateLibraryState: () => generateLibraryState,
    parseRequestState: () => parseRequestState,
    setRequestState: () => setRequestState
  });
  function setRequestState(cryptoObj, userState, meta, correlationId) {
    const libraryState = generateLibraryState(cryptoObj, correlationId, meta);
    return userState ? `${libraryState}${RESOURCE_DELIM}${userState}` : libraryState;
  }
  function generateLibraryState(cryptoObj, correlationId, meta) {
    if (!cryptoObj) {
      throw createClientAuthError(noCryptoObject, correlationId);
    }
    const stateObj = {
      id: cryptoObj.createNewGuid()
    };
    if (meta) {
      stateObj.meta = meta;
    }
    const stateString = JSON.stringify(stateObj);
    return cryptoObj.base64Encode(stateString);
  }
  function parseRequestState(base64Decode2, state, correlationId) {
    if (!base64Decode2) {
      throw createClientAuthError(noCryptoObject, correlationId);
    }
    if (!state) {
      throw createClientAuthError(invalidState, correlationId);
    }
    try {
      const splitState = state.split(RESOURCE_DELIM);
      const libraryState = splitState[0];
      const userState = splitState.length > 1 ? splitState.slice(1).join(RESOURCE_DELIM) : "";
      const libraryStateString = base64Decode2(libraryState);
      const libraryStateObj = JSON.parse(libraryStateString);
      return {
        userRequestState: userState || "",
        libraryState: libraryStateObj
      };
    } catch (e) {
      throw createClientAuthError(invalidState, correlationId);
    }
  }

  // node_modules/@azure/msal-common/dist-browser/response/ResponseHandler.mjs
  var dpopKeyIdByAuthenticationResult = /* @__PURE__ */ new WeakMap();
  function getDpopNonceForRequest(dpopNonceProvider, request) {
    if (!request.resourceRequestUri || !dpopNonceProvider) {
      return void 0;
    }
    return dpopNonceProvider.getDpopNonce(request.resourceRequestUri, request.correlationId);
  }
  var ResponseHandler = class _ResponseHandler {
    constructor(clientId, cacheStorage, cryptoObj, logger, performanceClient, serializableCache, persistencePlugin, tokenBindingKeyManager = DEFAULT_TOKEN_BINDING_KEY_MANAGER, dpopNonceProvider) {
      this.clientId = clientId;
      this.cacheStorage = cacheStorage;
      this.cryptoObj = cryptoObj;
      this.tokenBindingKeyManager = tokenBindingKeyManager;
      this.logger = logger;
      this.performanceClient = performanceClient;
      this.serializableCache = serializableCache;
      this.persistencePlugin = persistencePlugin;
      this.dpopNonceProvider = dpopNonceProvider;
    }
    /**
     * Function which validates server authorization token response.
     * @param serverResponse
     * @param correlationId
     * @param refreshAccessToken
     */
    validateTokenResponse(serverResponse, correlationId, refreshAccessToken) {
      var _a;
      if (serverResponse.error || serverResponse.error_description || serverResponse.suberror) {
        const errString = `Error(s): ${serverResponse.error_codes || NOT_AVAILABLE} - Timestamp: ${serverResponse.timestamp || NOT_AVAILABLE} - Description: ${serverResponse.error_description || NOT_AVAILABLE} - Correlation ID: ${serverResponse.correlation_id || NOT_AVAILABLE} - Trace ID: ${serverResponse.trace_id || NOT_AVAILABLE}`;
        const serverErrorNo = ((_a = serverResponse.error_codes) == null ? void 0 : _a.length) ? serverResponse.error_codes[0] : void 0;
        const serverError = new ServerError(serverResponse.error || "", serverResponse.correlation_id || "", errString, serverResponse.suberror, serverErrorNo, serverResponse.status);
        if (refreshAccessToken && serverResponse.status && serverResponse.status >= HTTP_SERVER_ERROR_RANGE_START && serverResponse.status <= HTTP_SERVER_ERROR_RANGE_END) {
          this.logger.warning(`16ks7j ${serverError}`, correlationId);
          return;
        } else if (refreshAccessToken && serverResponse.status && serverResponse.status >= HTTP_CLIENT_ERROR_RANGE_START && serverResponse.status <= HTTP_CLIENT_ERROR_RANGE_END) {
          this.logger.warning(`0g61x3 ${serverError}`, correlationId);
          return;
        }
        if (isInteractionRequiredError(serverResponse.error, serverResponse.error_description, serverResponse.suberror)) {
          throw new InteractionRequiredAuthError(serverResponse.error || "", serverResponse.correlation_id || "", serverResponse.error_description, serverResponse.suberror, serverResponse.timestamp || "", serverResponse.trace_id || "", serverResponse.claims || "", serverErrorNo);
        }
        throw serverError;
      }
    }
    /**
     * Returns a constructed token response based on given string. Also manages the cache updates and cleanups.
     * @param serverTokenResponse
     * @param authority
     */
    handleServerTokenResponse(serverTokenResponse, authority, reqTimestamp, request, apiId, authCodePayload, userAssertionHash, handlingRefreshTokenResponse, forceCacheRefreshTokenResponse, serverRequestId) {
      return __async(this, null, function* () {
        var _a, _b, _c;
        let idTokenClaims;
        if (serverTokenResponse.id_token) {
          idTokenClaims = extractTokenClaims(serverTokenResponse.id_token || "", this.cryptoObj.base64Decode, request.correlationId);
        }
        if (authCodePayload && Object.prototype.hasOwnProperty.call(authCodePayload, "nonce")) {
          const expectedNonce = authCodePayload.nonce;
          const tokenNonce = idTokenClaims == null ? void 0 : idTokenClaims.nonce;
          if (tokenNonce !== void 0 && expectedNonce === void 0) {
            this.logger.warning("0thba9", request.correlationId);
            throw createClientAuthError(nonceMismatch, request.correlationId);
          }
          if (expectedNonce !== void 0 && (typeof expectedNonce !== "string" || typeof tokenNonce !== "string" || expectedNonce !== tokenNonce)) {
            throw createClientAuthError(nonceMismatch, request.correlationId);
          }
        }
        this.homeAccountIdentifier = generateHomeAccountId(serverTokenResponse.client_info || "", authority.authorityType, this.logger, this.cryptoObj, request.correlationId, idTokenClaims);
        let requestStateObj;
        if (!!authCodePayload && !!authCodePayload.state) {
          requestStateObj = parseRequestState(this.cryptoObj.base64Decode, authCodePayload.state, request.correlationId);
        }
        serverTokenResponse.key_id = serverTokenResponse.key_id || request.dpopJkt || request.sshKid || void 0;
        if (request.authenticationScheme === AuthenticationScheme.DPOP) {
          if (((_a = serverTokenResponse.token_type) == null ? void 0 : _a.toLowerCase()) !== AuthenticationScheme.DPOP.toLowerCase()) {
            (_b = this.performanceClient) == null ? void 0 : _b.addFields({
              dpopTokenTypeMismatch: serverTokenResponse.token_type
            }, request.correlationId);
            throw createClientAuthError(dpopTokenTypeMismatch, request.correlationId);
          }
          serverTokenResponse.token_type = AuthenticationScheme.DPOP;
        }
        const cacheKeyComponents = this.cacheStorage.getAccessTokenCacheKeyComponents(request);
        const cacheRecord = this.generateCacheRecord(serverTokenResponse, authority, reqTimestamp, request, idTokenClaims, userAssertionHash, authCodePayload, cacheKeyComponents);
        let cacheContext;
        try {
          if (this.persistencePlugin && this.serializableCache) {
            this.logger.verbose("0jbz5k", request.correlationId);
            cacheContext = new TokenCacheContext(this.serializableCache, true);
            yield this.persistencePlugin.beforeCacheAccess(cacheContext);
          }
          if (handlingRefreshTokenResponse && !forceCacheRefreshTokenResponse && cacheRecord.account) {
            const cachedAccounts = this.cacheStorage.getAllAccounts({
              homeAccountId: cacheRecord.account.homeAccountId,
              environment: cacheRecord.account.environment
            }, request.correlationId);
            if (cachedAccounts.length < 1) {
              this.logger.warning("1gmt66", request.correlationId);
              (_c = this.performanceClient) == null ? void 0 : _c.addFields({
                acntLoggedOut: true
              }, request.correlationId);
              return yield _ResponseHandler.generateAuthenticationResult(this.cryptoObj, authority, cacheRecord, false, request, this.performanceClient, {
                idTokenClaims,
                requestState: requestStateObj,
                requestId: serverRequestId,
                tokenBindingKeyManager: this.tokenBindingKeyManager,
                dpopNonceProvider: this.dpopNonceProvider
              });
            }
          }
          yield this.cacheStorage.saveCacheRecord(cacheRecord, request.correlationId, isKmsi(idTokenClaims || {}), apiId, request.storeInCache);
        } finally {
          if (this.persistencePlugin && this.serializableCache && cacheContext) {
            this.logger.verbose("1bh17u", request.correlationId);
            yield this.persistencePlugin.afterCacheAccess(cacheContext);
          }
        }
        return _ResponseHandler.generateAuthenticationResult(this.cryptoObj, authority, cacheRecord, false, request, this.performanceClient, {
          idTokenClaims,
          requestState: requestStateObj,
          serverTokenResponse,
          requestId: serverRequestId,
          tokenBindingKeyManager: this.tokenBindingKeyManager,
          dpopNonceProvider: this.dpopNonceProvider
        });
      });
    }
    /**
     * Generates CacheRecord
     * @param serverTokenResponse
     * @param idTokenObj
     * @param authority
     */
    generateCacheRecord(serverTokenResponse, authority, reqTimestamp, request, idTokenClaims, userAssertionHash, authCodePayload, additionalCacheKeyComponents) {
      var _a;
      const env = authority.getPreferredCache();
      if (!env) {
        throw createClientAuthError(invalidCacheEnvironment, request.correlationId);
      }
      const claimsTenantId = getTenantIdFromIdTokenClaims(idTokenClaims);
      let cachedIdToken;
      let cachedAccount;
      if (serverTokenResponse.id_token && !!idTokenClaims) {
        cachedIdToken = createIdTokenEntity(this.homeAccountIdentifier, env, serverTokenResponse.id_token, this.clientId, claimsTenantId || "");
        cachedAccount = buildAccountToCache(
          this.cacheStorage,
          authority,
          this.homeAccountIdentifier,
          this.cryptoObj.base64Decode,
          request.correlationId,
          idTokenClaims,
          serverTokenResponse.client_info,
          env,
          claimsTenantId,
          authCodePayload,
          void 0,
          // nativeAccountId
          this.logger,
          this.performanceClient
        );
      }
      let cachedAccessToken = null;
      if (serverTokenResponse.access_token) {
        const responseScopes = serverTokenResponse.scope ? ScopeSet.fromString(serverTokenResponse.scope, request.correlationId) : new ScopeSet(request.scopes || [], request.correlationId);
        const expiresIn = (typeof serverTokenResponse.expires_in === "string" ? parseInt(serverTokenResponse.expires_in, 10) : serverTokenResponse.expires_in) || 0;
        const extExpiresIn = (typeof serverTokenResponse.ext_expires_in === "string" ? parseInt(serverTokenResponse.ext_expires_in, 10) : serverTokenResponse.ext_expires_in) || 0;
        const refreshIn = (typeof serverTokenResponse.refresh_in === "string" ? parseInt(serverTokenResponse.refresh_in, 10) : serverTokenResponse.refresh_in) || void 0;
        const tokenExpirationSeconds = reqTimestamp + expiresIn;
        const extendedTokenExpirationSeconds = tokenExpirationSeconds + extExpiresIn;
        const refreshOnSeconds = refreshIn && refreshIn > 0 ? reqTimestamp + refreshIn : void 0;
        cachedAccessToken = createAccessTokenEntity(this.homeAccountIdentifier, env, serverTokenResponse.access_token, this.clientId, claimsTenantId || authority.tenant || "", responseScopes.printScopes(), tokenExpirationSeconds, extendedTokenExpirationSeconds, this.cryptoObj.base64Decode, request.correlationId, refreshOnSeconds, serverTokenResponse.token_type, userAssertionHash, serverTokenResponse.key_id, additionalCacheKeyComponents);
        const resource = request.resource || null;
        if (resource) {
          cachedAccessToken.resource = resource;
        }
      }
      let cachedRefreshToken = null;
      if (serverTokenResponse.refresh_token) {
        let rtExpiresOn;
        if (serverTokenResponse.refresh_token_expires_in) {
          const rtExpiresIn = typeof serverTokenResponse.refresh_token_expires_in === "string" ? parseInt(serverTokenResponse.refresh_token_expires_in, 10) : serverTokenResponse.refresh_token_expires_in;
          rtExpiresOn = reqTimestamp + rtExpiresIn;
          (_a = this.performanceClient) == null ? void 0 : _a.addFields({ ntwkRtExpiresOnSeconds: rtExpiresOn }, request.correlationId);
        }
        cachedRefreshToken = createRefreshTokenEntity(this.homeAccountIdentifier, env, serverTokenResponse.refresh_token, this.clientId, serverTokenResponse.foci, userAssertionHash, rtExpiresOn);
      }
      let cachedAppMetadata = null;
      if (serverTokenResponse.foci) {
        cachedAppMetadata = {
          clientId: this.clientId,
          environment: env,
          familyId: serverTokenResponse.foci
        };
      }
      return {
        account: cachedAccount,
        idToken: cachedIdToken,
        accessToken: cachedAccessToken,
        refreshToken: cachedRefreshToken,
        appMetadata: cachedAppMetadata
      };
    }
    /**
     * Creates an @AuthenticationResult from @CacheRecord , @IdToken , and a boolean that states whether or not the result is from cache.
     *
     * Optionally takes a state string that is set as-is in the response.
     *
     * @param cacheRecord
     * @param idTokenObj
     * @param fromTokenCache
     * @param stateString
     */
    static generateAuthenticationResult(_0, _1, _2, _3, _4, _5) {
      return __async(this, arguments, function* (cryptoObj, authority, cacheRecord, fromTokenCache, request, performanceClient, options = {}) {
        var _a, _b, _c, _d, _e, _f;
        const { idTokenClaims, requestState, serverTokenResponse, requestId, tokenBindingKeyManager = DEFAULT_TOKEN_BINDING_KEY_MANAGER, dpopNonceProvider } = options;
        let accessToken = "";
        let responseScopes = [];
        let expiresOn = null;
        let extExpiresOn;
        let refreshOn;
        let familyId = "";
        let dpopProof;
        const cachedAccessTokenType = ((_a = cacheRecord.accessToken) == null ? void 0 : _a.tokenType) || "";
        const isDpopAccessToken = cachedAccessTokenType.toLowerCase() === AuthenticationScheme.DPOP.toLowerCase();
        const resultTokenType = isDpopAccessToken ? AuthenticationScheme.DPOP : cachedAccessTokenType;
        if (cacheRecord.accessToken) {
          if (cacheRecord.accessToken.tokenType === AuthenticationScheme.POP && !request.popKid) {
            const popTokenGenerator = new PopTokenGenerator(cryptoObj, tokenBindingKeyManager, performanceClient);
            const { secret, keyId } = cacheRecord.accessToken;
            if (!keyId) {
              throw createClientAuthError(keyIdMissing, request.correlationId);
            }
            accessToken = yield popTokenGenerator.signPopToken(secret, keyId, request);
          } else {
            accessToken = cacheRecord.accessToken.secret;
          }
          if (isDpopAccessToken) {
            if (!cacheRecord.accessToken.keyId) {
              throw createClientAuthError(keyIdMissing, request.correlationId);
            }
            const dpopProofGenerator = new DpopProofGenerator(cryptoObj, tokenBindingKeyManager);
            const dpopNonce = getDpopNonceForRequest(dpopNonceProvider, request);
            performanceClient == null ? void 0 : performanceClient.addFields({ dpopNonceAppliedToProof: Boolean(dpopNonce) }, request.correlationId);
            dpopProof = yield dpopProofGenerator.generateResourceProof({
              htu: request.resourceRequestUri,
              htm: request.resourceRequestMethod,
              nonce: dpopNonce,
              accessToken: cacheRecord.accessToken.secret
            }, cacheRecord.accessToken.keyId, request.correlationId);
          }
          responseScopes = ScopeSet.fromString(cacheRecord.accessToken.target, request.correlationId).asArray();
          expiresOn = toDateFromSeconds(cacheRecord.accessToken.expiresOn);
          extExpiresOn = toDateFromSeconds(cacheRecord.accessToken.extendedExpiresOn);
          if (cacheRecord.accessToken.refreshOn) {
            refreshOn = toDateFromSeconds(cacheRecord.accessToken.refreshOn);
          }
        }
        if (cacheRecord.appMetadata) {
          familyId = cacheRecord.appMetadata.familyId === THE_FAMILY_ID ? THE_FAMILY_ID : "";
        }
        const uid = (idTokenClaims == null ? void 0 : idTokenClaims.oid) || (idTokenClaims == null ? void 0 : idTokenClaims.sub) || "";
        const tid = (idTokenClaims == null ? void 0 : idTokenClaims.tid) || "";
        const regionSubScope = idTokenClaims == null ? void 0 : idTokenClaims.tenant_region_sub_scope;
        if (typeof regionSubScope === "string") {
          performanceClient == null ? void 0 : performanceClient.addFields({ regionSubScope }, request.correlationId);
        }
        if ((serverTokenResponse == null ? void 0 : serverTokenResponse.spa_accountid) && !!cacheRecord.account) {
          cacheRecord.account.nativeAccountId = serverTokenResponse == null ? void 0 : serverTokenResponse.spa_accountid;
          const targetTenantId = tid || cacheRecord.account.realm;
          if (cacheRecord.account.tenantProfiles) {
            const matchingProfile = cacheRecord.account.tenantProfiles.find((tp) => tp.tenantId === targetTenantId);
            if (matchingProfile) {
              matchingProfile.nativeAccountId = serverTokenResponse.spa_accountid;
            }
          }
        }
        const accountInfo = cacheRecord.account ? updateAccountTenantProfileData(
          getAccountInfo(cacheRecord.account),
          void 0,
          // tenantProfile optional
          idTokenClaims,
          (_b = cacheRecord.idToken) == null ? void 0 : _b.secret
        ) : null;
        const authenticationResult = {
          authority: authority.canonicalAuthority,
          uniqueId: uid,
          tenantId: tid,
          scopes: responseScopes,
          account: accountInfo,
          idToken: ((_c = cacheRecord == null ? void 0 : cacheRecord.idToken) == null ? void 0 : _c.secret) || "",
          idTokenClaims: idTokenClaims || {},
          accessToken,
          dpopProof,
          fromCache: fromTokenCache,
          expiresOn,
          extExpiresOn,
          refreshOn,
          correlationId: request.correlationId,
          requestId: requestId || "",
          familyId,
          tokenType: resultTokenType,
          state: requestState ? requestState.userRequestState : "",
          cloudGraphHostName: ((_d = cacheRecord.account) == null ? void 0 : _d.cloudGraphHostName) || "",
          msGraphHost: ((_e = cacheRecord.account) == null ? void 0 : _e.msGraphHost) || "",
          code: serverTokenResponse == null ? void 0 : serverTokenResponse.spa_code,
          fromPlatformBroker: false
        };
        if (isDpopAccessToken && ((_f = cacheRecord.accessToken) == null ? void 0 : _f.keyId)) {
          _ResponseHandler.setDpopKeyId(authenticationResult, cacheRecord.accessToken.keyId);
        }
        return authenticationResult;
      });
    }
    /**
     * Retains an MSAL-owned DPoP key for fresh proofs on deduplicated calls.
     * @internal
     */
    static setDpopKeyId(authenticationResult, keyId) {
      dpopKeyIdByAuthenticationResult.set(authenticationResult, keyId);
    }
    /**
     * Returns whether MSAL can generate another proof for this result.
     * @internal
     */
    static hasDpopKeyId(authenticationResult) {
      return dpopKeyIdByAuthenticationResult.has(authenticationResult);
    }
    /**
     * Generates a fresh resource proof for a previously constructed DPoP result.
     * @internal
     */
    static generateDpopResourceProof(_0, _1, _2, _3) {
      return __async(this, arguments, function* (cryptoObj, authenticationResult, request, performanceClient, options = {}) {
        var _a;
        const keyId = dpopKeyIdByAuthenticationResult.get(authenticationResult);
        if (!keyId) {
          throw createClientAuthError(keyIdMissing, request.correlationId);
        }
        const dpopNonce = getDpopNonceForRequest(options.dpopNonceProvider, request);
        performanceClient.addFields({ dpopNonceAppliedToProof: Boolean(dpopNonce) }, request.correlationId);
        return new DpopProofGenerator(cryptoObj, (_a = options.tokenBindingKeyManager) != null ? _a : DEFAULT_TOKEN_BINDING_KEY_MANAGER).generateResourceProof({
          htu: request.resourceRequestUri,
          htm: request.resourceRequestMethod,
          nonce: dpopNonce,
          accessToken: authenticationResult.accessToken
        }, keyId, request.correlationId);
      });
    }
  };
  function buildAccountToCache(cacheStorage, authority, homeAccountId, base64Decode2, correlationId, idTokenClaims, clientInfo, environment, claimsTenantId, authCodePayload, nativeAccountId, logger, performanceClient) {
    logger == null ? void 0 : logger.verbose("09jz0t", correlationId);
    const accountEnvironment = environment || authority.getPreferredCache();
    const matchedAccounts = cacheStorage.getAccountsFilteredBy({ homeAccountId, environment: accountEnvironment }, correlationId);
    performanceClient == null ? void 0 : performanceClient.addFields({ cacheMatchedAccounts: matchedAccounts.length }, correlationId);
    if (matchedAccounts.length > 1) {
      logger == null ? void 0 : logger.warning("0x7ad1", correlationId);
    }
    const cachedAccount = matchedAccounts.length === 1 ? matchedAccounts[0] : null;
    const baseAccount = cachedAccount || createAccountEntity({
      homeAccountId,
      idTokenClaims,
      clientInfo,
      environment,
      cloudGraphHostName: authCodePayload == null ? void 0 : authCodePayload.cloud_graph_host_name,
      msGraphHost: authCodePayload == null ? void 0 : authCodePayload.msgraph_host,
      nativeAccountId
    }, authority, correlationId, base64Decode2);
    const tenantProfiles = baseAccount.tenantProfiles || [];
    const tenantId = claimsTenantId || baseAccount.realm;
    if (tenantId && !tenantProfiles.find((tenantProfile) => {
      return tenantProfile.tenantId === tenantId;
    })) {
      const newTenantProfile = buildTenantProfile(homeAccountId, baseAccount.localAccountId, tenantId, nativeAccountId, idTokenClaims);
      tenantProfiles.push(newTenantProfile);
    }
    baseAccount.tenantProfiles = tenantProfiles;
    return baseAccount;
  }

  // node_modules/@azure/msal-common/dist-browser/account/CcsCredential.mjs
  var CcsCredentialType = {
    HOME_ACCOUNT_ID: "home_account_id",
    UPN: "UPN"
  };

  // node_modules/@azure/msal-common/dist-browser/utils/ClientAssertionUtils.mjs
  function getClientAssertion(clientAssertion, clientId, tokenEndpoint, fmiPath) {
    return __async(this, null, function* () {
      if (typeof clientAssertion === "string") {
        return clientAssertion;
      } else {
        const config = {
          clientId,
          tokenEndpoint,
          fmiPath
        };
        return clientAssertion(config);
      }
    });
  }

  // node_modules/@azure/msal-common/dist-browser/network/RequestThumbprint.mjs
  function getRequestThumbprint(clientId, request, homeAccountId) {
    var _a;
    return {
      clientId,
      authority: request.authority,
      scopes: request.scopes,
      homeAccountIdentifier: homeAccountId,
      claims: request.claims,
      authenticationScheme: request.authenticationScheme,
      resourceRequestMethod: request.resourceRequestMethod,
      resourceRequestUri: request.resourceRequestUri,
      shrClaims: request.shrClaims,
      sshKid: request.sshKid,
      popKid: request.popKid,
      embeddedClientId: request.embeddedClientId || ((_a = request.extraParameters) == null ? void 0 : _a.clientId),
      resource: request.resource,
      attributeTokens: serializeAttributeTokens(request.attributeTokens)
    };
  }

  // node_modules/@azure/msal-common/dist-browser/network/ThrottlingUtils.mjs
  var ThrottlingUtils = class _ThrottlingUtils {
    /**
     * Prepares a RequestThumbprint to be stored as a key.
     * @param thumbprint
     */
    static generateThrottlingStorageKey(thumbprint) {
      return `${THROTTLING_PREFIX}.${JSON.stringify(thumbprint)}`;
    }
    /**
     * Performs necessary throttling checks before a network request.
     * @param cacheManager
     * @param thumbprint
     */
    static preProcess(cacheManager, thumbprint, correlationId) {
      var _a;
      const key = _ThrottlingUtils.generateThrottlingStorageKey(thumbprint);
      const value = cacheManager.getThrottlingCache(key, correlationId);
      if (value) {
        if (value.throttleTime < Date.now()) {
          cacheManager.removeItem(key, correlationId);
          return;
        }
        throw new ServerError(((_a = value.errorCodes) == null ? void 0 : _a.join(" ")) || "", correlationId, value.errorMessage, value.subError);
      }
    }
    /**
     * Performs necessary throttling checks after a network request.
     * @param cacheManager
     * @param thumbprint
     * @param response - Token response with case-insensitive header names.
     */
    static postProcess(cacheManager, thumbprint, response, correlationId) {
      const retryAfter = getRetryAfterHeader(response);
      if (_ThrottlingUtils.checkResponseStatus(response) || retryAfter !== void 0) {
        const thumbprintValue = {
          throttleTime: _ThrottlingUtils.calculateThrottleTime(parseInt(retryAfter || "")),
          error: response.body.error,
          errorCodes: response.body.error_codes,
          errorMessage: response.body.error_description,
          subError: response.body.suberror
        };
        cacheManager.setThrottlingCache(_ThrottlingUtils.generateThrottlingStorageKey(thumbprint), thumbprintValue, correlationId);
      }
    }
    /**
     * Checks a NetworkResponse object's status codes against 429 or 5xx
     * @param response
     */
    static checkResponseStatus(response) {
      return response.status === 429 || response.status >= 500 && response.status < 600;
    }
    /**
     * Checks a NetworkResponse object's RetryAfter header
     * @param response - Token response with case-insensitive header names.
     */
    static checkResponseForRetryAfter(response) {
      return getRetryAfterHeader(response) !== void 0;
    }
    /**
     * Calculates the Unix-time value for a throttle to expire given throttleTime in seconds.
     * @param throttleTime
     */
    static calculateThrottleTime(throttleTime) {
      const time = throttleTime <= 0 ? 0 : throttleTime;
      const currentSeconds = Date.now() / 1e3;
      return Math.floor(Math.min(currentSeconds + (time || DEFAULT_THROTTLE_TIME_SECONDS), currentSeconds + DEFAULT_MAX_THROTTLE_TIME_SECONDS) * 1e3);
    }
    static removeThrottle(cacheManager, clientId, request, homeAccountIdentifier) {
      const thumbprint = getRequestThumbprint(clientId, request, homeAccountIdentifier);
      const key = this.generateThrottlingStorageKey(thumbprint);
      cacheManager.removeItem(key, request.correlationId);
    }
  };
  function getRetryAfterHeader(response) {
    if ((response.status < 200 || response.status >= 300) && response.headers) {
      return getResponseHeader(response.headers, HeaderNames.RETRY_AFTER);
    }
    return void 0;
  }

  // node_modules/@azure/msal-common/dist-browser/error/NetworkError.mjs
  var NetworkError = class _NetworkError extends AuthError {
    constructor(error, httpStatus, responseHeaders) {
      super(error.errorCode, error.correlationId, error.errorMessage, error.subError);
      Object.setPrototypeOf(this, _NetworkError.prototype);
      this.name = "NetworkError";
      this.error = error;
      this.httpStatus = httpStatus;
      this.responseHeaders = responseHeaders;
    }
  };
  function createNetworkError(error, httpStatus, responseHeaders, additionalError) {
    error.errorMessage = `${error.errorMessage}, additionalErrorInfo: error.name:${additionalError == null ? void 0 : additionalError.name}, error.message:${additionalError == null ? void 0 : additionalError.message}`;
    return new NetworkError(error, httpStatus, responseHeaders);
  }

  // node_modules/@azure/msal-common/dist-browser/protocol/Token.mjs
  function createTokenRequestHeaders(logger, preventCorsPreflight, ccsCred) {
    const headers = {};
    headers[HeaderNames.CONTENT_TYPE] = URL_FORM_CONTENT_TYPE;
    if (!preventCorsPreflight && ccsCred) {
      switch (ccsCred.type) {
        case CcsCredentialType.HOME_ACCOUNT_ID:
          try {
            const clientInfo = buildClientInfoFromHomeAccountId(ccsCred.credential);
            headers[HeaderNames.CCS_HEADER] = `Oid:${clientInfo.uid}@${clientInfo.utid}`;
          } catch (e) {
            logger.verbose(`1qhtee ${e}`, "");
          }
          break;
        case CcsCredentialType.UPN:
          headers[HeaderNames.CCS_HEADER] = `UPN: ${ccsCred.credential}`;
          break;
      }
    }
    return headers;
  }
  function addDpopTokenProofHeader(headers, request, tokenEndpoint, cryptoUtils, tokenBindingKeyManager) {
    return __async(this, null, function* () {
      if (request.authenticationScheme !== AuthenticationScheme.DPOP) {
        return;
      }
      const dpopProofGenerator = new DpopProofGenerator(cryptoUtils, tokenBindingKeyManager);
      const keyId = request.dpopJkt;
      if (!(keyId == null ? void 0 : keyId.trim())) {
        throw createClientAuthError(keyIdMissing, request.correlationId);
      }
      headers[HeaderNames.DPOP] = yield dpopProofGenerator.generateTokenProof({
        tokenEndpoint
      }, keyId, request.correlationId);
    });
  }
  function createTokenQueryParameters(request, clientId, redirectUri, performanceClient) {
    const parameters = /* @__PURE__ */ new Map();
    if (request.embeddedClientId) {
      addBrokerParameters(parameters, clientId, redirectUri);
    }
    if (request.extraQueryParameters) {
      addExtraParameters(parameters, request.extraQueryParameters);
    }
    addCorrelationId(parameters, request.correlationId);
    instrumentBrokerParams(parameters, request.correlationId, performanceClient);
    return mapToQueryString(parameters);
  }
  function executePostToTokenEndpoint(tokenEndpoint, queryString, headers, thumbprint, correlationId, cacheManager, networkClient, logger, performanceClient, serverTelemetryManager) {
    return __async(this, null, function* () {
      const response = yield sendPostRequest(thumbprint, tokenEndpoint, { body: queryString, headers }, correlationId, cacheManager, networkClient, logger, performanceClient);
      if (serverTelemetryManager && response.status < 500 && response.status !== 429) {
        serverTelemetryManager.clearTelemetryCache();
      }
      return response;
    });
  }
  function sendPostRequest(thumbprint, tokenEndpoint, options, correlationId, cacheManager, networkClient, logger, performanceClient) {
    return __async(this, null, function* () {
      var _a;
      ThrottlingUtils.preProcess(cacheManager, thumbprint, correlationId);
      let response;
      try {
        response = yield invokeAsync(networkClient.sendPostRequestAsync.bind(networkClient), NetworkClientSendPostRequestAsync, logger, performanceClient, correlationId)(tokenEndpoint, __spreadProps(__spreadValues({}, options), { correlationId, performanceClient }));
        const responseHeaders = normalizeResponseHeaders(response.headers || {});
        response = __spreadProps(__spreadValues({}, response), { headers: responseHeaders });
        performanceClient == null ? void 0 : performanceClient.addFields({
          refreshTokenSize: ((_a = response.body.refresh_token) == null ? void 0 : _a.length) || 0,
          httpVerToken: responseHeaders[HeaderNames.X_MS_HTTP_VERSION] || "",
          requestId: responseHeaders[HeaderNames.X_MS_REQUEST_ID] || ""
        }, correlationId);
      } catch (e) {
        if (e instanceof NetworkError) {
          const responseHeaders = e.responseHeaders ? normalizeResponseHeaders(e.responseHeaders) : void 0;
          if (responseHeaders) {
            performanceClient == null ? void 0 : performanceClient.addFields({
              httpVerToken: responseHeaders[HeaderNames.X_MS_HTTP_VERSION] || "",
              requestId: responseHeaders[HeaderNames.X_MS_REQUEST_ID] || "",
              contentTypeHeader: getResponseHeader(responseHeaders, HeaderNames.CONTENT_TYPE) || void 0,
              contentLengthHeader: getResponseHeader(responseHeaders, HeaderNames.CONTENT_LENGTH) || void 0,
              httpStatus: e.httpStatus
            }, correlationId);
          }
          throw e.error;
        }
        if (e instanceof AuthError) {
          throw e;
        } else {
          throw createClientAuthError(networkError, correlationId);
        }
      }
      ThrottlingUtils.postProcess(cacheManager, thumbprint, response, correlationId);
      return response;
    });
  }

  // node_modules/@azure/msal-common/dist-browser/client/AuthorizationCodeClient.mjs
  var AuthorizationCodeClient = class _AuthorizationCodeClient {
    constructor(configuration, performanceClient) {
      var _a;
      this.includeRedirectUri = true;
      this.config = buildClientConfiguration(configuration);
      this.logger = new Logger(this.config.loggerOptions, name, version);
      this.cryptoUtils = this.config.cryptoInterface;
      this.cacheManager = this.config.storageInterface;
      this.networkClient = this.config.networkInterface;
      this.serverTelemetryManager = this.config.serverTelemetryManager;
      this.authority = this.config.authOptions.authority;
      this.performanceClient = performanceClient;
      this.oidcDefaultScopes = (_a = this.config.authOptions.authority.options.OIDCOptions) == null ? void 0 : _a.defaultScopes;
    }
    /**
     * API to acquire a token in exchange of 'authorization_code` acquired by the user in the first leg of the
     * authorization_code_grant
     * @param request
     */
    acquireToken(request, apiId, authCodePayload) {
      return __async(this, null, function* () {
        var _a;
        if (!request.code) {
          throw createClientAuthError(requestCannotBeMade, request.correlationId);
        }
        if (this.config.authOptions.instanceAware === true && (authCodePayload == null ? void 0 : authCodePayload.cloud_instance_host_name)) {
          yield invokeAsync(this.updateTokenEndpointAuthority.bind(this), UpdateTokenEndpointAuthority, this.logger, this.performanceClient, request.correlationId)(authCodePayload.cloud_instance_host_name, request.correlationId);
        }
        const reqTimestamp = nowSeconds();
        const response = yield invokeAsync(this.executeTokenRequest.bind(this), AuthClientExecuteTokenRequest, this.logger, this.performanceClient, request.correlationId)(this.authority, request, this.serverTelemetryManager);
        const requestId = (_a = response.headers) == null ? void 0 : _a[HeaderNames.X_MS_REQUEST_ID];
        const responseHandler = new ResponseHandler(this.config.authOptions.clientId, this.cacheManager, this.cryptoUtils, this.logger, this.performanceClient, this.config.serializableCache, this.config.persistencePlugin, this.config.tokenBindingKeyManager, this.config.dpopNonceProvider);
        responseHandler.validateTokenResponse(response.body, request.correlationId);
        return invokeAsync(responseHandler.handleServerTokenResponse.bind(responseHandler), HandleServerTokenResponse, this.logger, this.performanceClient, request.correlationId)(response.body, this.authority, reqTimestamp, request, apiId, authCodePayload, void 0, void 0, void 0, requestId);
      });
    }
    /**
     * Used to log out the current user, and redirect the user to the postLogoutRedirectUri.
     * Default behaviour is to redirect the user to `window.location.href`.
     * @param authorityUri
     */
    getLogoutUri(logoutRequest) {
      if (!logoutRequest) {
        throw createClientConfigurationError(logoutRequestEmpty, "");
      }
      const queryString = this.createLogoutUrlQueryString(logoutRequest);
      return UrlString.appendQueryString(this.authority.endSessionEndpoint, queryString);
    }
    /**
     * Executes POST request to token endpoint
     * @param authority
     * @param request
     */
    executeTokenRequest(authority, request, serverTelemetryManager) {
      return __async(this, null, function* () {
        const queryParametersString = createTokenQueryParameters(request, this.config.authOptions.clientId, this.config.authOptions.redirectUri, this.performanceClient);
        const endpoint = UrlString.appendQueryString(authority.tokenEndpoint, queryParametersString);
        const requestBody = yield invokeAsync(this.createTokenRequestBody.bind(this), AuthClientCreateTokenRequestBody, this.logger, this.performanceClient, request.correlationId)(request);
        let ccsCredential = void 0;
        if (request.clientInfo) {
          try {
            const clientInfo = buildClientInfo(request.clientInfo, this.cryptoUtils.base64Decode);
            ccsCredential = {
              credential: `${clientInfo.uid}${CLIENT_INFO_SEPARATOR}${clientInfo.utid}`,
              type: CcsCredentialType.HOME_ACCOUNT_ID
            };
          } catch (e) {
            this.logger.verbose(`0wznt3 ${e}`, request.correlationId);
          }
        }
        const headers = createTokenRequestHeaders(this.logger, this.config.systemOptions.preventCorsPreflight, ccsCredential || request.ccsCredential);
        yield addDpopTokenProofHeader(headers, request, endpoint, this.cryptoUtils, this.config.tokenBindingKeyManager);
        const thumbprint = getRequestThumbprint(this.config.authOptions.clientId, request);
        return invokeAsync(executePostToTokenEndpoint, AuthorizationCodeClientExecutePostToTokenEndpoint, this.logger, this.performanceClient, request.correlationId)(endpoint, requestBody, headers, thumbprint, request.correlationId, this.cacheManager, this.networkClient, this.logger, this.performanceClient, serverTelemetryManager);
      });
    }
    /**
     * Generates a map for all the params to be sent to the service
     * @param request
     */
    createTokenRequestBody(request) {
      return __async(this, null, function* () {
        var _a, _b, _c;
        const parameters = /* @__PURE__ */ new Map();
        addClientId(parameters, request.embeddedClientId || ((_a = request.extraParameters) == null ? void 0 : _a[CLIENT_ID]) || this.config.authOptions.clientId);
        if (!this.includeRedirectUri) {
          if (!request.redirectUri) {
            throw createClientConfigurationError(redirectUriEmpty, request.correlationId);
          }
        } else {
          addRedirectUri(parameters, request.redirectUri);
        }
        addScopes(parameters, request.scopes, request.correlationId, true, this.oidcDefaultScopes);
        addResource(parameters, request.resource);
        if (request.attributeTokens) {
          addAttributeTokens(parameters, request.attributeTokens);
        }
        (_c = this.performanceClient) == null ? void 0 : _c.addFields({
          hasAttributeTokens: !!((_b = request.attributeTokens) == null ? void 0 : _b.length)
        }, request.correlationId);
        addAuthorizationCode(parameters, request.code);
        addLibraryInfo(parameters, this.config.libraryInfo);
        addApplicationTelemetry(parameters, this.config.telemetry.application);
        addThrottling(parameters);
        if (this.serverTelemetryManager && !isOidcProtocolMode(this.config)) {
          addServerTelemetry(parameters, this.serverTelemetryManager);
        }
        if (request.codeVerifier) {
          addCodeVerifier(parameters, request.codeVerifier);
        }
        if (this.config.clientCredentials.clientSecret) {
          addClientSecret(parameters, this.config.clientCredentials.clientSecret);
        }
        if (this.config.clientCredentials.clientAssertion) {
          const clientAssertion = this.config.clientCredentials.clientAssertion;
          addClientAssertion(parameters, yield getClientAssertion(clientAssertion.assertion, this.config.authOptions.clientId, request.resourceRequestUri));
          addClientAssertionType(parameters, clientAssertion.assertionType);
        }
        addGrantType(parameters, GrantType.AUTHORIZATION_CODE_GRANT);
        addClientInfo(parameters);
        if (request.authenticationScheme === AuthenticationScheme.POP) {
          const popTokenGenerator = new PopTokenGenerator(this.cryptoUtils, this.config.tokenBindingKeyManager, this.performanceClient);
          let reqCnfData;
          if (!request.popKid) {
            const generatedReqCnfData = yield invokeAsync(popTokenGenerator.generateCnf.bind(popTokenGenerator), PopTokenGenerateCnf, this.logger, this.performanceClient, request.correlationId)(request, this.logger);
            reqCnfData = generatedReqCnfData.reqCnfString;
          } else {
            reqCnfData = this.cryptoUtils.encodeKid(request.popKid);
          }
          addPopToken(parameters, reqCnfData);
        } else if (request.authenticationScheme === AuthenticationScheme.SSH) {
          if (request.sshJwk) {
            addSshJwk(parameters, request.sshJwk);
          } else {
            throw createClientConfigurationError(missingSshJwk, request.correlationId);
          }
        }
        let ccsCred = void 0;
        if (request.clientInfo) {
          try {
            const clientInfo = buildClientInfo(request.clientInfo, this.cryptoUtils.base64Decode);
            ccsCred = {
              credential: `${clientInfo.uid}${CLIENT_INFO_SEPARATOR}${clientInfo.utid}`,
              type: CcsCredentialType.HOME_ACCOUNT_ID
            };
          } catch (e) {
            this.logger.verbose(`0wznt3 ${e}`, request.correlationId);
          }
        } else {
          ccsCred = request.ccsCredential;
        }
        if (this.config.systemOptions.preventCorsPreflight && ccsCred) {
          switch (ccsCred.type) {
            case CcsCredentialType.HOME_ACCOUNT_ID:
              try {
                const clientInfo = buildClientInfoFromHomeAccountId(ccsCred.credential);
                addCcsOid(parameters, clientInfo);
              } catch (e) {
                this.logger.verbose(`1qhtee ${e}`, request.correlationId);
              }
              break;
            case CcsCredentialType.UPN:
              addCcsUpn(parameters, ccsCred.credential);
              break;
          }
        }
        if (request.embeddedClientId) {
          addBrokerParameters(parameters, this.config.authOptions.clientId, this.config.authOptions.redirectUri);
        }
        if (request.extraParameters) {
          addExtraParameters(parameters, request.extraParameters);
        }
        if (request.enableSpaAuthorizationCode && (!request.extraParameters || !request.extraParameters[RETURN_SPA_CODE])) {
          addExtraParameters(parameters, {
            [RETURN_SPA_CODE]: "1"
          });
        }
        instrumentBrokerParams(parameters, request.correlationId, this.performanceClient);
        addClaims(parameters, request.correlationId, request.claims, this.config.authOptions.clientCapabilities, request.skipBrokerClaims);
        return mapToQueryString(parameters);
      });
    }
    /**
     * This API validates the `EndSessionRequest` and creates a URL
     * @param request
     */
    createLogoutUrlQueryString(request) {
      const parameters = /* @__PURE__ */ new Map();
      if (request.postLogoutRedirectUri) {
        addPostLogoutRedirectUri(parameters, request.postLogoutRedirectUri);
      }
      if (request.correlationId) {
        addCorrelationId(parameters, request.correlationId);
      }
      if (request.idTokenHint) {
        addIdTokenHint(parameters, request.idTokenHint);
      }
      if (request.state) {
        addState(parameters, request.state);
      }
      if (request.logoutHint) {
        addLogoutHint(parameters, request.logoutHint);
      }
      if (request.popupOriginCheckDone) {
        addPopupOriginCheckDone(parameters);
      }
      if (request.extraQueryParameters) {
        addExtraParameters(parameters, request.extraQueryParameters);
      }
      if (this.config.authOptions.instanceAware) {
        addInstanceAware(parameters);
      }
      return mapToQueryString(parameters);
    }
    /**
     * Updates the authority to the cloud instance provided in the authorization response
     * @param cloudInstanceHostName - cloud instance host name from authorization code payload
     * @param correlationId - request correlation id
     */
    isValidBareHostName(hostName) {
      if (!hostName || hostName.length > 253 || /[\s/\\?#@:%]/.test(hostName) || hostName.startsWith(".") || hostName.endsWith(".")) {
        return false;
      }
      const labels = hostName.split(".");
      if (labels.length === 0) {
        return false;
      }
      const labelRegex = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/;
      for (const label of labels) {
        if (!labelRegex.test(label)) {
          return false;
        }
      }
      if (/^\d+$/.test(labels[labels.length - 1])) {
        return false;
      }
      return true;
    }
    parseKnownAuthorityHost(authority) {
      const trimmed = authority.trim();
      if (!trimmed) {
        return null;
      }
      try {
        const parsed = new URL(trimmed.includes("://") ? trimmed : `https://${trimmed}`);
        if (parsed.protocol !== "https:" || parsed.port !== "" && parsed.port !== "443" || parsed.username !== "" || parsed.password !== "") {
          return null;
        }
        const host = parsed.hostname.toLowerCase();
        return this.isValidBareHostName(host) ? host : null;
      } catch (e) {
        return null;
      }
    }
    buildTrustedCloudHosts() {
      var _a, _b, _c, _d, _e, _f, _g, _h;
      const trustedHosts = new Map(_AuthorizationCodeClient.BUILTIN_TRUSTED_CLOUD_HOSTS);
      const rawCloudDiscoveryMetadata = (_b = (_a = this.authority) == null ? void 0 : _a.options) == null ? void 0 : _b.cloudDiscoveryMetadata;
      if (rawCloudDiscoveryMetadata) {
        try {
          const parsed = JSON.parse(rawCloudDiscoveryMetadata);
          if (Array.isArray(parsed == null ? void 0 : parsed.metadata)) {
            for (const entry of parsed.metadata) {
              if (typeof (entry == null ? void 0 : entry.preferred_network) !== "string" || !this.isValidBareHostName(entry.preferred_network)) {
                continue;
              }
              const preferredNetwork = entry.preferred_network.toLowerCase();
              trustedHosts.set(preferredNetwork, preferredNetwork);
              if (Array.isArray(entry.aliases)) {
                for (const alias of entry.aliases) {
                  if (typeof alias === "string" && this.isValidBareHostName(alias)) {
                    trustedHosts.set(alias.toLowerCase(), preferredNetwork);
                  }
                }
              }
            }
          }
        } catch (e) {
        }
      }
      let initialAuthorityCloud = null;
      const rawInitialAuthority = typeof ((_c = this.authority) == null ? void 0 : _c.canonicalAuthority) === "string" ? this.authority.canonicalAuthority : typeof ((_d = this.authority) == null ? void 0 : _d.hostnameAndPort) === "string" ? this.authority.hostnameAndPort : "";
      if (rawInitialAuthority) {
        const initialHost = this.parseKnownAuthorityHost(rawInitialAuthority);
        if (initialHost) {
          if (!trustedHosts.has(initialHost)) {
            trustedHosts.set(initialHost, initialHost);
          }
          initialAuthorityCloud = (_e = trustedHosts.get(initialHost)) != null ? _e : initialHost;
        }
      }
      const knownAuthorities = (_g = (_f = this.authority) == null ? void 0 : _f.options) == null ? void 0 : _g.knownAuthorities;
      if (Array.isArray(knownAuthorities)) {
        for (const knownAuthority of knownAuthorities) {
          if (typeof knownAuthority !== "string") {
            continue;
          }
          const knownHost = this.parseKnownAuthorityHost(knownAuthority);
          if (knownHost && !trustedHosts.has(knownHost)) {
            const mappedCloud = (_h = this.resolveTrustedCloud(knownHost, trustedHosts, initialAuthorityCloud)) != null ? _h : knownHost;
            trustedHosts.set(knownHost, mappedCloud);
          }
        }
      }
      return { trustedHosts, initialAuthorityCloud };
    }
    createStagingCacheManager() {
      const baseCacheManager = this.cacheManager;
      let committed = false;
      const stagedWrites = [];
      const cacheManager = Object.assign(Object.create(baseCacheManager), {
        getAuthorityMetadataByAlias(host, correlationId) {
          const existing = baseCacheManager.getAuthorityMetadataByAlias(host, correlationId);
          if (!existing || committed) {
            return existing;
          }
          return __spreadProps(__spreadValues({}, existing), {
            aliases: Array.isArray(existing.aliases) ? [...existing.aliases] : []
          });
        },
        generateAuthorityMetadataCacheKey(authority) {
          return baseCacheManager.generateAuthorityMetadataCacheKey(authority);
        },
        setAuthorityMetadata(key, entity, correlationId) {
          if (committed) {
            baseCacheManager.setAuthorityMetadata(key, entity, correlationId);
            return;
          }
          stagedWrites.push({ key, entity, correlationId });
        }
      });
      return {
        cacheManager,
        commit: () => {
          committed = true;
          for (const write of stagedWrites) {
            baseCacheManager.setAuthorityMetadata(write.key, write.entity, write.correlationId);
          }
          stagedWrites.length = 0;
        }
      };
    }
    resolveTrustedCloud(host, trustedHosts, initialAuthorityCloud) {
      var _a, _b;
      const mapped = trustedHosts.get(host);
      if (mapped) {
        return mapped;
      }
      if (initialAuthorityCloud && typeof ((_a = this.authority) == null ? void 0 : _a.discoveryComplete) === "function" && this.authority.discoveryComplete() && typeof ((_b = this.authority) == null ? void 0 : _b.isAlias) === "function" && this.authority.isAlias(host)) {
        return initialAuthorityCloud;
      }
      return void 0;
    }
    updateTokenEndpointAuthority(cloudInstanceHostName, correlationId) {
      return __async(this, null, function* () {
        if (!this.isValidBareHostName(cloudInstanceHostName) || typeof URL !== "function") {
          throw createClientAuthError(endpointResolutionError, correlationId);
        }
        const normalizedHostName = cloudInstanceHostName.toLowerCase();
        const { trustedHosts, initialAuthorityCloud } = this.buildTrustedCloudHosts();
        const expectedCloud = this.resolveTrustedCloud(normalizedHostName, trustedHosts, initialAuthorityCloud);
        if (!expectedCloud) {
          throw createClientAuthError(endpointResolutionError, correlationId);
        }
        const cloudInstanceAuthorityUri = `https://${normalizedHostName}/${this.authority.tenant}/`;
        let parsedHostName;
        try {
          parsedHostName = new URL(cloudInstanceAuthorityUri).hostname.toLowerCase();
        } catch (e) {
          throw createClientAuthError(endpointResolutionError, correlationId);
        }
        if (parsedHostName !== normalizedHostName) {
          throw createClientAuthError(endpointResolutionError, correlationId);
        }
        const stagingCache = this.createStagingCacheManager();
        const cloudInstanceAuthority = yield createDiscoveredInstance(cloudInstanceAuthorityUri, this.networkClient, stagingCache.cacheManager, this.authority.options, this.logger, correlationId, this.performanceClient);
        let resolvedTokenEndpointUrl;
        try {
          resolvedTokenEndpointUrl = new URL(cloudInstanceAuthority.tokenEndpoint);
        } catch (e) {
          throw createClientAuthError(endpointResolutionError, correlationId);
        }
        const resolvedTokenHost = resolvedTokenEndpointUrl.hostname.toLowerCase();
        const resolvedCloud = this.resolveTrustedCloud(resolvedTokenHost, trustedHosts, initialAuthorityCloud);
        if (resolvedTokenEndpointUrl.protocol !== "https:" || resolvedTokenEndpointUrl.port !== "" && resolvedTokenEndpointUrl.port !== "443" || resolvedTokenEndpointUrl.username !== "" || resolvedTokenEndpointUrl.password !== "" || !resolvedCloud || resolvedCloud !== expectedCloud) {
          throw createClientAuthError(endpointResolutionError, correlationId);
        }
        stagingCache.commit();
        this.authority = cloudInstanceAuthority;
      });
    }
  };
  AuthorizationCodeClient.BUILTIN_TRUSTED_CLOUD_HOSTS = new Map(InstanceDiscoveryMetadata.metadata.flatMap((entry) => {
    const preferredNetwork = entry.preferred_network.toLowerCase();
    const entries = [
      [preferredNetwork, preferredNetwork]
    ];
    for (const alias of entry.aliases) {
      entries.push([alias.toLowerCase(), preferredNetwork]);
    }
    return entries;
  }));

  // node_modules/@azure/msal-common/dist-browser/protocol/Authorize.mjs
  var Authorize_exports = {};
  __export(Authorize_exports, {
    getAuthorizationCodePayload: () => getAuthorizationCodePayload,
    getAuthorizeUrl: () => getAuthorizeUrl,
    getStandardAuthorizeRequestParameters: () => getStandardAuthorizeRequestParameters,
    validateAuthorizationResponse: () => validateAuthorizationResponse
  });
  function getStandardAuthorizeRequestParameters(authOptions, request, logger, performanceClient) {
    var _a, _b;
    const correlationId = request.correlationId;
    const parameters = /* @__PURE__ */ new Map();
    addClientId(parameters, request.embeddedClientId || ((_a = request.extraQueryParameters) == null ? void 0 : _a[CLIENT_ID]) || authOptions.clientId);
    const requestScopes = [
      ...request.scopes || [],
      ...request.extraScopesToConsent || []
    ];
    addScopes(parameters, requestScopes, request.correlationId, true, (_b = authOptions.authority.options.OIDCOptions) == null ? void 0 : _b.defaultScopes);
    addResource(parameters, request.resource);
    addRedirectUri(parameters, request.redirectUri);
    addCorrelationId(parameters, correlationId);
    addResponseMode(parameters, request.responseMode);
    addClientInfo(parameters);
    addCliData(parameters);
    if (request.prompt) {
      addPrompt(parameters, request.prompt);
      performanceClient == null ? void 0 : performanceClient.addFields({ prompt: request.prompt }, correlationId);
    }
    if (request.domainHint) {
      addDomainHint(parameters, request.domainHint);
      performanceClient == null ? void 0 : performanceClient.addFields({ domainHintFromRequest: true }, correlationId);
    }
    if (request.prompt !== PromptValue.SELECT_ACCOUNT) {
      if (request.sid && request.prompt === PromptValue.NONE) {
        logger.verbose("1tvqyx", request.correlationId);
        addSid(parameters, request.sid);
        performanceClient == null ? void 0 : performanceClient.addFields({ sidFromRequest: true }, correlationId);
      } else if (request.account) {
        const accountSid = extractAccountSid(request.account);
        let accountLoginHintClaim = extractLoginHint(request.account);
        if (accountLoginHintClaim && request.domainHint) {
          logger.warning("0wkg3v", request.correlationId);
          accountLoginHintClaim = null;
        }
        if (accountLoginHintClaim) {
          logger.verbose("1eyfsw", request.correlationId);
          addLoginHint(parameters, accountLoginHintClaim);
          performanceClient == null ? void 0 : performanceClient.addFields({ loginHintFromClaim: true }, correlationId);
          try {
            const clientInfo = buildClientInfoFromHomeAccountId(request.account.homeAccountId);
            addCcsOid(parameters, clientInfo);
          } catch (e) {
            logger.verbose("12ugck", request.correlationId);
          }
        } else if (accountSid && request.prompt === PromptValue.NONE) {
          logger.verbose("1rmd8s", request.correlationId);
          addSid(parameters, accountSid);
          performanceClient == null ? void 0 : performanceClient.addFields({ sidFromClaim: true }, correlationId);
          try {
            const clientInfo = buildClientInfoFromHomeAccountId(request.account.homeAccountId);
            addCcsOid(parameters, clientInfo);
          } catch (e) {
            logger.verbose("12ugck", request.correlationId);
          }
        } else if (request.loginHint) {
          logger.verbose("0y3007", request.correlationId);
          addLoginHint(parameters, request.loginHint);
          addCcsUpn(parameters, request.loginHint);
          performanceClient == null ? void 0 : performanceClient.addFields({ loginHintFromRequest: true }, correlationId);
        } else if (request.account.username) {
          logger.verbose("02f507", request.correlationId);
          addLoginHint(parameters, request.account.username);
          performanceClient == null ? void 0 : performanceClient.addFields({ loginHintFromUpn: true }, correlationId);
          try {
            const clientInfo = buildClientInfoFromHomeAccountId(request.account.homeAccountId);
            addCcsOid(parameters, clientInfo);
          } catch (e) {
            logger.verbose("12ugck", request.correlationId);
          }
        }
      } else if (request.loginHint) {
        logger.verbose("0g01ey", request.correlationId);
        addLoginHint(parameters, request.loginHint);
        addCcsUpn(parameters, request.loginHint);
        performanceClient == null ? void 0 : performanceClient.addFields({ loginHintFromRequest: true }, correlationId);
      }
    } else {
      logger.verbose("169k9v", request.correlationId);
    }
    if (request.nonce) {
      addNonce(parameters, request.nonce);
    }
    if (request.state) {
      addState(parameters, request.state);
    }
    if (request.embeddedClientId) {
      addBrokerParameters(parameters, authOptions.clientId, authOptions.redirectUri);
    }
    addClaims(parameters, request.correlationId, request.claims, authOptions.clientCapabilities, request.skipBrokerClaims, void 0, request);
    if (authOptions.instanceAware && (!request.extraQueryParameters || !Object.keys(request.extraQueryParameters).includes(INSTANCE_AWARE))) {
      addInstanceAware(parameters);
    }
    if (request.popupOriginCheckDone) {
      addPopupOriginCheckDone(parameters);
    }
    return parameters;
  }
  function getAuthorizeUrl(authority, requestParameters) {
    const queryString = mapToQueryString(requestParameters);
    return UrlString.appendQueryString(authority.authorizationEndpoint, queryString);
  }
  function getAuthorizationCodePayload(serverParams, cachedState, correlationId) {
    validateAuthorizationResponse(serverParams, cachedState, correlationId);
    if (!serverParams.code) {
      throw createClientAuthError(authorizationCodeMissingFromServerResponse, correlationId);
    }
    return serverParams;
  }
  function validateAuthorizationResponse(serverResponse, requestState, correlationId) {
    if (!serverResponse.state || !requestState) {
      throw serverResponse.state ? createClientAuthError(stateNotFound, correlationId, "Cached State") : createClientAuthError(stateNotFound, correlationId, "Server State");
    }
    let decodedServerResponseState;
    let decodedRequestState;
    try {
      decodedServerResponseState = decodeURIComponent(serverResponse.state);
    } catch (e) {
      throw createClientAuthError(invalidState, correlationId);
    }
    try {
      decodedRequestState = decodeURIComponent(requestState);
    } catch (e) {
      throw createClientAuthError(invalidState, correlationId);
    }
    if (decodedServerResponseState !== decodedRequestState) {
      throw createClientAuthError(stateMismatch, correlationId);
    }
    if (serverResponse.error || serverResponse.error_description || serverResponse.suberror) {
      const serverErrorNo = parseServerErrorNo(serverResponse);
      if (isInteractionRequiredError(serverResponse.error, serverResponse.error_description, serverResponse.suberror)) {
        throw new InteractionRequiredAuthError(serverResponse.error || "", serverResponse.correlation_id || correlationId, serverResponse.error_description, serverResponse.suberror, serverResponse.timestamp || "", serverResponse.trace_id || "", serverResponse.claims || "", serverErrorNo);
      }
      throw new ServerError(serverResponse.error || "", serverResponse.correlation_id || correlationId, serverResponse.error_description, serverResponse.suberror, serverErrorNo);
    }
  }
  function parseServerErrorNo(serverResponse) {
    var _a, _b;
    const errorCodePrefix = "code=";
    const errorCodePrefixIndex = (_a = serverResponse.error_uri) == null ? void 0 : _a.lastIndexOf(errorCodePrefix);
    return errorCodePrefixIndex && errorCodePrefixIndex >= 0 ? (_b = serverResponse.error_uri) == null ? void 0 : _b.substring(errorCodePrefixIndex + errorCodePrefix.length) : void 0;
  }
  function extractAccountSid(account) {
    var _a;
    return ((_a = account.idTokenClaims) == null ? void 0 : _a.sid) || null;
  }
  function extractLoginHint(account) {
    var _a;
    return account.loginHint || ((_a = account.idTokenClaims) == null ? void 0 : _a.login_hint) || null;
  }

  // node_modules/@azure/msal-common/dist-browser/client/RefreshTokenClient.mjs
  var DEFAULT_REFRESH_TOKEN_EXPIRATION_OFFSET_SECONDS = 300;
  var RefreshTokenClient = class {
    constructor(configuration, performanceClient) {
      this.config = buildClientConfiguration(configuration);
      this.logger = new Logger(this.config.loggerOptions, name, version);
      this.cryptoUtils = this.config.cryptoInterface;
      this.cacheManager = this.config.storageInterface;
      this.networkClient = this.config.networkInterface;
      this.serverTelemetryManager = this.config.serverTelemetryManager;
      this.authority = this.config.authOptions.authority;
      this.performanceClient = performanceClient;
    }
    acquireToken(request, apiId) {
      return __async(this, null, function* () {
        var _a;
        const reqTimestamp = nowSeconds();
        const response = yield invokeAsync(this.executeTokenRequest.bind(this), RefreshTokenClientExecuteTokenRequest, this.logger, this.performanceClient, request.correlationId)(request, this.authority);
        const requestId = (_a = response.headers) == null ? void 0 : _a[HeaderNames.X_MS_REQUEST_ID];
        const responseHandler = new ResponseHandler(this.config.authOptions.clientId, this.cacheManager, this.cryptoUtils, this.logger, this.performanceClient, this.config.serializableCache, this.config.persistencePlugin, this.config.tokenBindingKeyManager, this.config.dpopNonceProvider);
        responseHandler.validateTokenResponse(response.body, request.correlationId);
        return invokeAsync(responseHandler.handleServerTokenResponse.bind(responseHandler), HandleServerTokenResponse, this.logger, this.performanceClient, request.correlationId)(response.body, this.authority, reqTimestamp, request, apiId, void 0, void 0, true, request.forceCache, requestId);
      });
    }
    /**
     * Gets cached refresh token and attaches to request, then calls acquireToken API
     * @param request
     */
    acquireTokenByRefreshToken(request, apiId) {
      return __async(this, null, function* () {
        if (!request) {
          throw createClientConfigurationError(tokenRequestEmpty, "");
        }
        if (!request.account) {
          throw createClientAuthError(noAccountInSilentRequest, request.correlationId);
        }
        const isFOCI = this.cacheManager.isAppMetadataFOCI(request.account.environment, request.correlationId);
        if (isFOCI) {
          try {
            return yield invokeAsync(this.acquireTokenWithCachedRefreshToken.bind(this), RefreshTokenClientAcquireTokenWithCachedRefreshToken, this.logger, this.performanceClient, request.correlationId)(request, true, apiId);
          } catch (e) {
            const noFamilyRTInCache = e instanceof InteractionRequiredAuthError && e.errorCode === noTokensFound;
            const clientMismatchErrorWithFamilyRT = e instanceof ServerError && e.errorCode === INVALID_GRANT_ERROR && e.subError === CLIENT_MISMATCH_ERROR;
            if (noFamilyRTInCache || clientMismatchErrorWithFamilyRT) {
              return invokeAsync(this.acquireTokenWithCachedRefreshToken.bind(this), RefreshTokenClientAcquireTokenWithCachedRefreshToken, this.logger, this.performanceClient, request.correlationId)(request, false, apiId);
            } else {
              throw e;
            }
          }
        }
        return invokeAsync(this.acquireTokenWithCachedRefreshToken.bind(this), RefreshTokenClientAcquireTokenWithCachedRefreshToken, this.logger, this.performanceClient, request.correlationId)(request, false, apiId);
      });
    }
    /**
     * makes a network call to acquire tokens by exchanging RefreshToken available in userCache; throws if refresh token is not cached
     * @param request
     */
    acquireTokenWithCachedRefreshToken(request, foci, apiId) {
      return __async(this, null, function* () {
        var _a;
        const refreshToken = invoke(this.cacheManager.getRefreshToken.bind(this.cacheManager), CacheManagerGetRefreshToken, this.logger, this.performanceClient, request.correlationId)(request.account, foci, request.correlationId, void 0);
        if (!refreshToken) {
          throw createInteractionRequiredAuthError(noTokensFound, request.correlationId);
        }
        if (refreshToken.expiresOn) {
          const offset = request.refreshTokenExpirationOffsetSeconds || DEFAULT_REFRESH_TOKEN_EXPIRATION_OFFSET_SECONDS;
          (_a = this.performanceClient) == null ? void 0 : _a.addFields({
            cacheRtExpiresOnSeconds: Number(refreshToken.expiresOn),
            rtOffsetSeconds: offset
          }, request.correlationId);
          if (isTokenExpired(refreshToken.expiresOn, offset)) {
            throw createInteractionRequiredAuthError(refreshTokenExpired, request.correlationId);
          }
        }
        const refreshTokenRequest = __spreadProps(__spreadValues({}, request), {
          refreshToken: refreshToken.secret,
          authenticationScheme: request.authenticationScheme || AuthenticationScheme.BEARER,
          ccsCredential: {
            credential: request.account.homeAccountId,
            type: CcsCredentialType.HOME_ACCOUNT_ID
          }
        });
        if (refreshTokenRequest.authenticationScheme === AuthenticationScheme.DPOP && !refreshTokenRequest.dpopJkt) {
          const dpopProofGenerator = new DpopProofGenerator(this.cryptoUtils, this.config.tokenBindingKeyManager);
          refreshTokenRequest.dpopJkt = yield dpopProofGenerator.generateJkt(request.correlationId);
        }
        try {
          return yield invokeAsync(this.acquireToken.bind(this), RefreshTokenClientAcquireToken, this.logger, this.performanceClient, request.correlationId)(refreshTokenRequest, apiId);
        } catch (e) {
          if (e instanceof InteractionRequiredAuthError) {
            if (e.subError === badToken) {
              this.logger.verbose("1pg3ap", request.correlationId);
              const badRefreshTokenKey = this.cacheManager.generateCredentialKey(refreshToken);
              this.cacheManager.removeRefreshToken(badRefreshTokenKey, request.correlationId);
            }
          }
          throw e;
        }
      });
    }
    /**
     * Constructs the network message and makes a NW call to the underlying secure token service
     * @param request
     * @param authority
     */
    executeTokenRequest(request, authority) {
      return __async(this, null, function* () {
        const queryParametersString = createTokenQueryParameters(request, this.config.authOptions.clientId, this.config.authOptions.redirectUri, this.performanceClient);
        const endpoint = UrlString.appendQueryString(authority.tokenEndpoint, queryParametersString);
        const requestBody = yield invokeAsync(this.createTokenRequestBody.bind(this), RefreshTokenClientCreateTokenRequestBody, this.logger, this.performanceClient, request.correlationId)(request);
        const headers = createTokenRequestHeaders(this.logger, this.config.systemOptions.preventCorsPreflight, request.ccsCredential);
        yield addDpopTokenProofHeader(headers, request, endpoint, this.cryptoUtils, this.config.tokenBindingKeyManager);
        const thumbprint = getRequestThumbprint(this.config.authOptions.clientId, request);
        return invokeAsync(executePostToTokenEndpoint, RefreshTokenClientExecutePostToTokenEndpoint, this.logger, this.performanceClient, request.correlationId)(endpoint, requestBody, headers, thumbprint, request.correlationId, this.cacheManager, this.networkClient, this.logger, this.performanceClient, this.serverTelemetryManager);
      });
    }
    /**
     * Helper function to create the token request body
     * @param request
     */
    createTokenRequestBody(request) {
      return __async(this, null, function* () {
        var _a, _b, _c, _d;
        const parameters = /* @__PURE__ */ new Map();
        addClientId(parameters, request.embeddedClientId || ((_a = request.extraParameters) == null ? void 0 : _a[CLIENT_ID]) || this.config.authOptions.clientId);
        if (request.redirectUri) {
          addRedirectUri(parameters, request.redirectUri);
        }
        addScopes(parameters, request.scopes, request.correlationId, true, (_b = this.config.authOptions.authority.options.OIDCOptions) == null ? void 0 : _b.defaultScopes);
        addResource(parameters, request.resource);
        addGrantType(parameters, GrantType.REFRESH_TOKEN_GRANT);
        addClientInfo(parameters);
        addLibraryInfo(parameters, this.config.libraryInfo);
        addApplicationTelemetry(parameters, this.config.telemetry.application);
        addThrottling(parameters);
        if (this.serverTelemetryManager && !isOidcProtocolMode(this.config)) {
          addServerTelemetry(parameters, this.serverTelemetryManager);
        }
        addRefreshToken(parameters, request.refreshToken);
        if (request.attributeTokens) {
          addAttributeTokens(parameters, request.attributeTokens);
        }
        (_d = this.performanceClient) == null ? void 0 : _d.addFields({
          hasAttributeTokens: !!((_c = request.attributeTokens) == null ? void 0 : _c.length)
        }, request.correlationId);
        if (this.config.clientCredentials.clientSecret) {
          addClientSecret(parameters, this.config.clientCredentials.clientSecret);
        }
        if (this.config.clientCredentials.clientAssertion) {
          const clientAssertion = this.config.clientCredentials.clientAssertion;
          addClientAssertion(parameters, yield getClientAssertion(clientAssertion.assertion, this.config.authOptions.clientId, request.resourceRequestUri));
          addClientAssertionType(parameters, clientAssertion.assertionType);
        }
        if (request.authenticationScheme === AuthenticationScheme.POP) {
          const popTokenGenerator = new PopTokenGenerator(this.cryptoUtils, this.config.tokenBindingKeyManager, this.performanceClient);
          let reqCnfData;
          if (!request.popKid) {
            const generatedReqCnfData = yield invokeAsync(popTokenGenerator.generateCnf.bind(popTokenGenerator), PopTokenGenerateCnf, this.logger, this.performanceClient, request.correlationId)(request, this.logger);
            reqCnfData = generatedReqCnfData.reqCnfString;
          } else {
            reqCnfData = this.cryptoUtils.encodeKid(request.popKid);
          }
          addPopToken(parameters, reqCnfData);
        } else if (request.authenticationScheme === AuthenticationScheme.SSH) {
          if (request.sshJwk) {
            addSshJwk(parameters, request.sshJwk);
          } else {
            throw createClientConfigurationError(missingSshJwk, request.correlationId);
          }
        }
        if (this.config.systemOptions.preventCorsPreflight && request.ccsCredential) {
          switch (request.ccsCredential.type) {
            case CcsCredentialType.HOME_ACCOUNT_ID:
              try {
                const clientInfo = buildClientInfoFromHomeAccountId(request.ccsCredential.credential);
                addCcsOid(parameters, clientInfo);
              } catch (e) {
                this.logger.verbose(`1qhtee ${e}`, request.correlationId);
              }
              break;
            case CcsCredentialType.UPN:
              addCcsUpn(parameters, request.ccsCredential.credential);
              break;
          }
        }
        if (request.embeddedClientId) {
          addBrokerParameters(parameters, this.config.authOptions.clientId, this.config.authOptions.redirectUri);
        }
        if (request.extraParameters) {
          addExtraParameters(parameters, __spreadValues({}, request.extraParameters));
        }
        instrumentBrokerParams(parameters, request.correlationId, this.performanceClient);
        addClaims(parameters, request.correlationId, request.claims, this.config.authOptions.clientCapabilities, request.skipBrokerClaims);
        return mapToQueryString(parameters);
      });
    }
  };

  // node_modules/@azure/msal-common/dist-browser/telemetry/server/ServerTelemetryManager.mjs
  var skuGroupSeparator = ",";
  var skuValueSeparator = "|";
  function makeExtraSkuString(params) {
    const { skus, libraryName, libraryVersion, extensionName, extensionVersion } = params;
    const skuMap = /* @__PURE__ */ new Map([
      [0, [libraryName, libraryVersion]],
      [2, [extensionName, extensionVersion]]
    ]);
    let skuArr = [];
    if (skus == null ? void 0 : skus.length) {
      skuArr = skus.split(skuGroupSeparator);
      if (skuArr.length < 4) {
        return skus;
      }
    } else {
      skuArr = Array.from({ length: 4 }, () => skuValueSeparator);
    }
    skuMap.forEach((value, key) => {
      var _a, _b;
      if (value.length === 2 && ((_a = value[0]) == null ? void 0 : _a.length) && ((_b = value[1]) == null ? void 0 : _b.length)) {
        setSku({
          skuArr,
          index: key,
          skuName: value[0],
          skuVersion: value[1]
        });
      }
    });
    return skuArr.join(skuGroupSeparator);
  }
  function setSku(params) {
    const { skuArr, index, skuName, skuVersion } = params;
    if (index >= skuArr.length) {
      return;
    }
    skuArr[index] = [skuName, skuVersion].join(skuValueSeparator);
  }
  var ServerTelemetryManager = class _ServerTelemetryManager {
    constructor(telemetryRequest, cacheManager) {
      this.cacheOutcome = CacheOutcome.NOT_APPLICABLE;
      this.cacheManager = cacheManager;
      this.apiId = telemetryRequest.apiId;
      this.correlationId = telemetryRequest.correlationId;
      this.wrapperSKU = telemetryRequest.wrapperSKU || "";
      this.wrapperVer = telemetryRequest.wrapperVer || "";
      this.telemetryCacheKey = SERVER_TELEM_CACHE_KEY + CACHE_KEY_SEPARATOR + telemetryRequest.clientId;
    }
    /**
     * API to add MSER Telemetry to request
     */
    generateCurrentRequestHeaderValue() {
      const request = `${this.apiId}${SERVER_TELEM_VALUE_SEPARATOR}${this.cacheOutcome}`;
      const platformFieldsArr = [this.wrapperSKU, this.wrapperVer];
      const nativeBrokerErrorCode = this.getNativeBrokerErrorCode();
      if (nativeBrokerErrorCode == null ? void 0 : nativeBrokerErrorCode.length) {
        platformFieldsArr.push(`broker_error=${nativeBrokerErrorCode}`);
      }
      const platformFields = platformFieldsArr.join(SERVER_TELEM_VALUE_SEPARATOR);
      const regionDiscoveryFields = this.getRegionDiscoveryFields();
      const requestWithRegionDiscoveryFields = [
        request,
        regionDiscoveryFields
      ].join(SERVER_TELEM_VALUE_SEPARATOR);
      return [
        SERVER_TELEM_SCHEMA_VERSION,
        requestWithRegionDiscoveryFields,
        platformFields
      ].join(SERVER_TELEM_CATEGORY_SEPARATOR);
    }
    /**
     * API to add MSER Telemetry for the last failed request
     */
    generateLastRequestHeaderValue() {
      const lastRequests = this.getLastRequests();
      const maxErrors = _ServerTelemetryManager.maxErrorsToSend(lastRequests);
      const failedRequests = lastRequests.failedRequests.slice(0, 2 * maxErrors).join(SERVER_TELEM_VALUE_SEPARATOR);
      const errors = lastRequests.errors.slice(0, maxErrors).join(SERVER_TELEM_VALUE_SEPARATOR);
      const errorCount = lastRequests.errors.length;
      const overflow = maxErrors < errorCount ? SERVER_TELEM_OVERFLOW_TRUE : SERVER_TELEM_OVERFLOW_FALSE;
      const platformFields = [errorCount, overflow].join(SERVER_TELEM_VALUE_SEPARATOR);
      return [
        SERVER_TELEM_SCHEMA_VERSION,
        lastRequests.cacheHits,
        failedRequests,
        errors,
        platformFields
      ].join(SERVER_TELEM_CATEGORY_SEPARATOR);
    }
    /**
     * API to cache token failures for MSER data capture
     * @param error
     */
    cacheFailedRequest(error) {
      try {
        const lastRequests = this.getLastRequests();
        if (lastRequests.errors.length >= SERVER_TELEM_MAX_CACHED_ERRORS) {
          lastRequests.failedRequests.shift();
          lastRequests.failedRequests.shift();
          lastRequests.errors.shift();
        }
        lastRequests.failedRequests.push(this.apiId, this.correlationId);
        if (error instanceof Error && !!error && error.toString()) {
          if (error instanceof AuthError) {
            if (error.subError) {
              lastRequests.errors.push(error.subError);
            } else if (error.errorCode) {
              lastRequests.errors.push(error.errorCode);
            } else {
              lastRequests.errors.push(error.toString());
            }
          } else {
            lastRequests.errors.push(error.toString());
          }
        } else {
          lastRequests.errors.push(SERVER_TELEM_UNKNOWN_ERROR);
        }
        this.cacheManager.setServerTelemetry(this.telemetryCacheKey, lastRequests, this.correlationId);
      } catch (e) {
      }
      return;
    }
    /**
     * Update server telemetry cache entry by incrementing cache hit counter
     */
    incrementCacheHits() {
      const lastRequests = this.getLastRequests();
      lastRequests.cacheHits += 1;
      this.cacheManager.setServerTelemetry(this.telemetryCacheKey, lastRequests, this.correlationId);
      return lastRequests.cacheHits;
    }
    /**
     * Get the server telemetry entity from cache or initialize a new one
     */
    getLastRequests() {
      const initialValue = {
        failedRequests: [],
        errors: [],
        cacheHits: 0
      };
      const lastRequests = this.cacheManager.getServerTelemetry(this.telemetryCacheKey, this.correlationId);
      return lastRequests || initialValue;
    }
    /**
     * Remove server telemetry cache entry
     */
    clearTelemetryCache() {
      const lastRequests = this.getLastRequests();
      const numErrorsFlushed = _ServerTelemetryManager.maxErrorsToSend(lastRequests);
      const errorCount = lastRequests.errors.length;
      if (numErrorsFlushed === errorCount) {
        this.cacheManager.removeItem(this.telemetryCacheKey, this.correlationId);
      } else {
        const serverTelemEntity = {
          failedRequests: lastRequests.failedRequests.slice(numErrorsFlushed * 2),
          errors: lastRequests.errors.slice(numErrorsFlushed),
          cacheHits: 0
        };
        this.cacheManager.setServerTelemetry(this.telemetryCacheKey, serverTelemEntity, this.correlationId);
      }
    }
    /**
     * Returns the maximum number of errors that can be flushed to the server in the next network request
     * @param serverTelemetryEntity
     */
    static maxErrorsToSend(serverTelemetryEntity) {
      let i;
      let maxErrors = 0;
      let dataSize = 0;
      const errorCount = serverTelemetryEntity.errors.length;
      for (i = 0; i < errorCount; i++) {
        const apiId = serverTelemetryEntity.failedRequests[2 * i] || "";
        const correlationId = serverTelemetryEntity.failedRequests[2 * i + 1] || "";
        const errorCode = serverTelemetryEntity.errors[i] || "";
        dataSize += apiId.toString().length + correlationId.toString().length + errorCode.length + 3;
        if (dataSize < SERVER_TELEM_MAX_LAST_HEADER_BYTES) {
          maxErrors += 1;
        } else {
          break;
        }
      }
      return maxErrors;
    }
    /**
     * Get the region discovery fields
     *
     * @returns string
     */
    getRegionDiscoveryFields() {
      const regionDiscoveryFields = [];
      regionDiscoveryFields.push(this.regionUsed || "");
      regionDiscoveryFields.push(this.regionSource || "");
      regionDiscoveryFields.push(this.regionOutcome || "");
      return regionDiscoveryFields.join(",");
    }
    /**
     * Update the region discovery metadata
     *
     * @param regionDiscoveryMetadata
     * @returns void
     */
    updateRegionDiscoveryMetadata(regionDiscoveryMetadata) {
      this.regionUsed = regionDiscoveryMetadata.region_used;
      this.regionSource = regionDiscoveryMetadata.region_source;
      this.regionOutcome = regionDiscoveryMetadata.region_outcome;
    }
    /**
     * Set cache outcome
     */
    setCacheOutcome(cacheOutcome) {
      this.cacheOutcome = cacheOutcome;
    }
    setNativeBrokerErrorCode(errorCode) {
      const lastRequests = this.getLastRequests();
      lastRequests.nativeBrokerErrorCode = errorCode;
      this.cacheManager.setServerTelemetry(this.telemetryCacheKey, lastRequests, this.correlationId);
    }
    getNativeBrokerErrorCode() {
      return this.getLastRequests().nativeBrokerErrorCode;
    }
    clearNativeBrokerErrorCode() {
      const lastRequests = this.getLastRequests();
      delete lastRequests.nativeBrokerErrorCode;
      this.cacheManager.setServerTelemetry(this.telemetryCacheKey, lastRequests, this.correlationId);
    }
    static makeExtraSkuString(params) {
      return makeExtraSkuString(params);
    }
  };
  var StubServerTelemetryManager = class extends ServerTelemetryManager {
    constructor() {
      super({ clientId: "", apiId: 0, correlationId: "", forceRefresh: false }, {});
    }
    generateCurrentRequestHeaderValue() {
      return "";
    }
    generateLastRequestHeaderValue() {
      return "";
    }
    cacheFailedRequest() {
    }
    incrementCacheHits() {
      return 0;
    }
    clearTelemetryCache() {
    }
    getRegionDiscoveryFields() {
      return "";
    }
    updateRegionDiscoveryMetadata() {
    }
    setCacheOutcome() {
    }
    setNativeBrokerErrorCode() {
    }
    getNativeBrokerErrorCode() {
      return void 0;
    }
    clearNativeBrokerErrorCode() {
    }
  };

  // node_modules/@azure/msal-common/dist-browser/client/SilentFlowClient.mjs
  var SilentFlowClient = class {
    constructor(configuration, performanceClient) {
      this.config = buildClientConfiguration(configuration);
      this.logger = new Logger(this.config.loggerOptions, name, version);
      this.cryptoUtils = this.config.cryptoInterface;
      this.cacheManager = this.config.storageInterface;
      this.networkClient = this.config.networkInterface;
      this.serverTelemetryManager = this.config.serverTelemetryManager;
      this.authority = this.config.authOptions.authority;
      this.performanceClient = performanceClient;
    }
    /**
     * Retrieves token from cache or throws an error if it must be refreshed.
     * @param request
     */
    acquireCachedToken(request) {
      return __async(this, null, function* () {
        var _a;
        let lastCacheOutcome = CacheOutcome.NOT_APPLICABLE;
        if (request.forceRefresh || this.cacheManager.hasAdditionalClaims(request) || // Preserve broker renewal for nonempty claims, including ID-token claims.
        request.embeddedClientId && !StringUtils.isEmptyObj(request.claims)) {
          this.setCacheOutcome(CacheOutcome.FORCE_REFRESH_OR_CLAIMS, request.correlationId);
          throw createClientAuthError(tokenRefreshRequired, request.correlationId);
        }
        if (!request.account) {
          throw createClientAuthError(noAccountInSilentRequest, request.correlationId);
        }
        const requestTenantId = request.account.tenantId || getTenantFromAuthorityString(request.authority, request.correlationId);
        const tokenKeys = this.cacheManager.getTokenKeys();
        const cachedAccessToken = this.cacheManager.getAccessToken(request.account, request, tokenKeys, requestTenantId);
        if (!cachedAccessToken) {
          this.setCacheOutcome(CacheOutcome.NO_CACHED_ACCESS_TOKEN, request.correlationId);
          throw createClientAuthError(tokenRefreshRequired, request.correlationId);
        } else if (wasClockTurnedBack(cachedAccessToken.cachedAt) || isTokenExpired(cachedAccessToken.expiresOn, this.config.systemOptions.tokenRenewalOffsetSeconds)) {
          this.setCacheOutcome(CacheOutcome.CACHED_ACCESS_TOKEN_EXPIRED, request.correlationId);
          throw createClientAuthError(tokenRefreshRequired, request.correlationId);
        } else if (request.resource) {
          if (cachedAccessToken.resource !== request.resource) {
            this.setCacheOutcome(CacheOutcome.NO_CACHED_ACCESS_TOKEN, request.correlationId);
            throw createClientAuthError(tokenRefreshRequired, request.correlationId);
          }
        } else if (cachedAccessToken.refreshOn && isTokenExpired(cachedAccessToken.refreshOn, 0)) {
          lastCacheOutcome = CacheOutcome.PROACTIVELY_REFRESHED;
        }
        const cachedAccessTokenType = (_a = cachedAccessToken.tokenType) == null ? void 0 : _a.toLowerCase();
        if (cachedAccessTokenType === AuthenticationScheme.DPOP.toLowerCase()) {
          if (!cachedAccessToken.keyId) {
            this.logger.info("1enswf", request.correlationId);
            this.setCacheOutcome(CacheOutcome.NO_CACHED_ACCESS_TOKEN, request.correlationId);
            throw createClientAuthError(tokenRefreshRequired, request.correlationId);
          }
          try {
            yield this.config.tokenBindingKeyManager.getTokenBindingPublicKeyJwk(cachedAccessToken.keyId, request.correlationId);
          } catch (e) {
            this.logger.info("14djth", request.correlationId);
            this.setCacheOutcome(CacheOutcome.NO_CACHED_ACCESS_TOKEN, request.correlationId);
            throw createClientAuthError(tokenRefreshRequired, request.correlationId);
          }
        }
        const environment = request.authority || this.authority.getPreferredCache();
        const cacheRecord = {
          account: this.cacheManager.getAccount(this.cacheManager.generateAccountKey(request.account), request.correlationId),
          accessToken: cachedAccessToken,
          idToken: this.cacheManager.getIdToken(request.account, request.correlationId, tokenKeys, requestTenantId),
          refreshToken: null,
          appMetadata: this.cacheManager.readAppMetadataFromCache(environment, request.correlationId)
        };
        this.setCacheOutcome(lastCacheOutcome, request.correlationId);
        if (this.config.serverTelemetryManager) {
          this.config.serverTelemetryManager.incrementCacheHits();
        }
        return [
          yield invokeAsync(this.generateResultFromCacheRecord.bind(this), SilentFlowClientGenerateResultFromCacheRecord, this.logger, this.performanceClient, request.correlationId)(cacheRecord, request),
          lastCacheOutcome
        ];
      });
    }
    setCacheOutcome(cacheOutcome, correlationId) {
      var _a, _b;
      (_a = this.serverTelemetryManager) == null ? void 0 : _a.setCacheOutcome(cacheOutcome);
      (_b = this.performanceClient) == null ? void 0 : _b.addFields({
        cacheOutcome
      }, correlationId);
      if (cacheOutcome !== CacheOutcome.NOT_APPLICABLE) {
        this.logger.info(`09ingz ${cacheOutcome}`, correlationId);
      }
    }
    /**
     * Helper function to build response object from the CacheRecord
     * @param cacheRecord
     */
    generateResultFromCacheRecord(cacheRecord, request) {
      return __async(this, null, function* () {
        let idTokenClaims;
        if (cacheRecord.idToken) {
          idTokenClaims = extractTokenClaims(cacheRecord.idToken.secret, this.config.cryptoInterface.base64Decode, request.correlationId);
        }
        return ResponseHandler.generateAuthenticationResult(this.cryptoUtils, this.authority, cacheRecord, true, request, this.performanceClient, {
          idTokenClaims,
          tokenBindingKeyManager: this.config.tokenBindingKeyManager,
          dpopNonceProvider: this.config.dpopNonceProvider
        });
      });
    }
  };

  // node_modules/@azure/msal-common/dist-browser/network/INetworkModule.mjs
  var StubbedNetworkModule = {
    // Module-level singleton: no per-request correlationId available
    sendGetRequestAsync: () => {
      return Promise.reject(createClientAuthError(methodNotImplemented, ""));
    },
    sendPostRequestAsync: () => {
      return Promise.reject(createClientAuthError(methodNotImplemented, ""));
    }
  };

  // node_modules/@azure/msal-common/dist-browser/request/BaseAuthRequest.mjs
  function enforceResourceParameter(isMcp, request) {
    if (!isMcp) {
      return;
    }
    if (request.resource && (containsResourceParam(request.extraParameters) || containsResourceParam(request.extraQueryParameters))) {
      throw createClientAuthError(misplacedResourceParam, request.correlationId || "");
    }
    if (!request.resource) {
      throw createClientAuthError(resourceParameterRequired, request.correlationId || "");
    }
  }
  function containsResourceParam(params) {
    if (!params) {
      return false;
    }
    return Object.prototype.hasOwnProperty.call(params, "resource");
  }

  // node_modules/@azure/msal-browser/dist/telemetry/BrowserPerformanceEvents.mjs
  var AcquireTokenFromCache = "acquireTokenFromCache";
  var AcquireTokenByRefreshToken = "acquireTokenByRefreshToken";
  var AcquireTokenSilentAsync = "acquireTokenSilentAsync";
  var StandardControllerLoadDpopNonce = "standardControllerLoadDpopNonce";
  var CryptoOptsGetPublicKeyThumbprint = "cryptoOptsGetPublicKeyThumbprint";
  var CryptoOptsSignJwt = "cryptoOptsSignJwt";
  var SilentCacheClientAcquireToken = "silentCacheClientAcquireToken";
  var SilentIframeClientAcquireToken = "silentIframeClientAcquireToken";
  var AwaitConcurrentIframe = "awaitConcurrentIframe";
  var SilentRefreshClientAcquireToken = "silentRefreshClientAcquireToken";
  var StandardInteractionClientGetDiscoveredAuthority = "standardInteractionClientGetDiscoveredAuthority";
  var NativeInteractionClientAcquireToken = "nativeInteractionClientAcquireToken";
  var NativeInteractionClientAcquireTokenRedirect = "nativeInteractionClientAcquireToken";
  var RefreshTokenClientAcquireTokenByRefreshToken = "refreshTokenClientAcquireTokenByRefreshToken";
  var AcquireTokenBySilentIframe = "acquireTokenBySilentIframe";
  var InitializeBaseRequest = "initializeBaseRequest";
  var InitializeSilentRequest = "initializeSilentRequest";
  var InitializeCache = "initializeCache";
  var SilentIframeClientTokenHelper = "silentIframeClientTokenHelper";
  var SilentHandlerInitiateAuthRequest = "silentHandlerInitiateAuthRequest";
  var SilentHandlerMonitorIframeForHash = "silentHandlerMonitorIframeForHash";
  var StandardInteractionClientCreateAuthCodeClient = "standardInteractionClientCreateAuthCodeClient";
  var StandardInteractionClientGetClientConfiguration = "standardInteractionClientGetClientConfiguration";
  var StandardInteractionClientInitializeAuthorizationRequest = "standardInteractionClientInitializeAuthorizationRequest";
  var SilentFlowClientAcquireCachedToken = "silentFlowClientAcquireCachedToken";
  var GetStandardParams = "getStandardParams";
  var HandleCodeResponse = "handleCodeResponse";
  var HandleResponseEar = "handleResponseEar";
  var HandleResponsePlatformBroker = "handleResponsePlatformBroker";
  var HandleResponseCode = "handleResponseCode";
  var AuthClientAcquireToken = "authClientAcquireToken";
  var DeserializeResponse = "deserializeResponse";
  var AuthorityFactoryCreateDiscoveredInstance = "authorityFactoryCreateDiscoveredInstance";
  var AcquireTokenByCodeAsync = "acquireTokenByCodeAsync";
  var HandleRedirectPromiseMeasurement = "handleRedirectPromise";
  var HandleNativeRedirectPromiseMeasurement = "handleNativeRedirectPromise";
  var NativeMessageHandlerHandshake = "nativeMessageHandlerHandshake";
  var NativeGenerateAuthResult = "nativeGenerateAuthResult";
  var PlatformAuthProviderDiscovery = "platformAuthProviderDiscovery";
  var PlatformAuthDOMCreateProvider = "platformAuthDOMCreateProvider";
  var PlatformAuthDOMGetSupportedContracts = "platformAuthDOMGetSupportedContracts";
  var PlatformAuthDOMInitializeRequest = "platformAuthDOMInitializeRequest";
  var PlatformAuthDOMGetToken = "platformAuthDOMGetToken";
  var PlatformAuthDOMValidateResponse = "platformAuthDOMValidateResponse";
  var PlatformAuthExtensionCreateProvider = "platformAuthExtensionCreateProvider";
  var PlatformAuthExtensionGetToken = "platformAuthExtensionGetToken";
  var PlatformAuthExtensionValidateResponse = "platformAuthExtensionValidateResponse";
  var PlatformAuthInteractionClientInitializeRequest = "platformAuthInteractionClientInitializeRequest";
  var PlatformAuthHandleNativeResponse = "platformAuthHandleNativeResponse";
  var PlatformAuthCacheAccount = "platformAuthCacheAccount";
  var PlatformAuthCacheNativeTokens = "platformAuthCacheNativeTokens";
  var PlatformAuthDpopKeyCleanup = "platformAuthDpopKeyCleanup";
  var RemoveHiddenIframe = "removeHiddenIframe";
  var ImportExistingCache = "importExistingCache";
  var GeneratePkceCodes = "generatePkceCodes";
  var GenerateCodeVerifier = "generateCodeVerifier";
  var GenerateCodeChallengeFromVerifier = "generateCodeChallengeFromVerifier";
  var Sha256Digest = "sha256Digest";
  var GetRandomValues = "getRandomValues";
  var GenerateHKDF = "generateHKDF";
  var GenerateBaseKey = "generateBaseKey";
  var Base64Decode = "base64Decode";
  var UrlEncodeArr = "urlEncodeArr";
  var Encrypt = "encrypt";
  var Decrypt = "decrypt";
  var GenerateEarKey = "generateEarKey";
  var GenerateAsymmetricEarKey = "generateAsymmetricEarKey";
  var ImportAsymmetricEarKey = "importAsymmetricEarKey";
  var ImportAsymmetricEarPublicKey = "importAsymmetricEarPublicKey";
  var DeriveAsymmetricEarSecret = "deriveAsymmetricEarSecret";
  var AsymmetricEarConcatKdf = "asymmetricEarConcatKdf";
  var ImportAsymmetricEarContentKey = "importAsymmetricEarContentKey";
  var DecryptAsymmetricEarResponse = "decryptAsymmetricEarResponse";
  var DecryptEarResponse = "decryptEarResponse";
  var WaitForBridgeLateResponse = "waitForBridgeLateResponse";

  // node_modules/@azure/msal-browser/dist/error/BrowserAuthError.mjs
  function getDefaultErrorMessage2(code) {
    return `See https://aka.ms/msal.js.errors#${code} for details`;
  }
  var BrowserAuthError = class _BrowserAuthError extends AuthError {
    constructor(errorCode, correlationId, subError) {
      super(errorCode, correlationId, getDefaultErrorMessage2(errorCode), subError);
      Object.setPrototypeOf(this, _BrowserAuthError.prototype);
      this.name = "BrowserAuthError";
    }
  };
  function createBrowserAuthError(errorCode, correlationId, subError) {
    return new BrowserAuthError(errorCode, correlationId, subError);
  }

  // node_modules/@azure/msal-browser/dist/error/BrowserAuthErrorCodes.mjs
  var pkceNotCreated = "pkce_not_created";
  var earJwkEmpty = "ear_jwk_empty";
  var earJweEmpty = "ear_jwe_empty";
  var cryptoNonExistent = "crypto_nonexistent";
  var emptyNavigateUri = "empty_navigate_uri";
  var hashEmptyError = "hash_empty_error";
  var noStateInHash = "no_state_in_hash";
  var hashDoesNotContainKnownProperties = "hash_does_not_contain_known_properties";
  var unableToParseState = "unable_to_parse_state";
  var stateInteractionTypeMismatch = "state_interaction_type_mismatch";
  var interactionInProgress = "interaction_in_progress";
  var interactionInProgressCancelled = "interaction_in_progress_cancelled";
  var popupWindowError = "popup_window_error";
  var emptyWindowError = "empty_window_error";
  var userCancelled = "user_cancelled";
  var redirectBridgeEmptyResponse = "redirect_bridge_empty_response";
  var redirectInIframe = "redirect_in_iframe";
  var blockIframeReload = "block_iframe_reload";
  var blockNestedPopups = "block_nested_popups";
  var popupRelayUnsupportedFlow = "popup_relay_unsupported_flow";
  var silentLogoutUnsupported = "silent_logout_unsupported";
  var noAccountError = "no_account_error";
  var noTokenRequestCacheError = "no_token_request_cache_error";
  var unableToParseTokenRequestCacheError = "unable_to_parse_token_request_cache_error";
  var nonBrowserEnvironment = "non_browser_environment";
  var databaseNotOpen = "database_not_open";
  var noNetworkConnectivity2 = "no_network_connectivity";
  var postRequestFailed2 = "post_request_failed";
  var getRequestFailed = "get_request_failed";
  var failedToParseResponse = "failed_to_parse_response";
  var cryptoKeyNotFound = "crypto_key_not_found";
  var invalidPublicJwk = "invalid_public_jwk";
  var authCodeRequired = "auth_code_required";
  var authCodeOrNativeAccountIdRequired = "auth_code_or_nativeAccountId_required";
  var spaCodeAndNativeAccountIdPresent = "spa_code_and_nativeAccountId_present";
  var databaseUnavailable = "database_unavailable";
  var unableToAcquireTokenFromNativePlatform = "unable_to_acquire_token_from_native_platform";
  var nativeHandshakeTimeout = "native_handshake_timeout";
  var nativeExtensionNotInstalled = "native_extension_not_installed";
  var nativeConnectionNotEstablished = "native_connection_not_established";
  var uninitializedPublicClientApplication = "uninitialized_public_client_application";
  var nativePromptNotSupported = "native_prompt_not_supported";
  var invalidBase64String = "invalid_base64_string";
  var unsupportedTokenBindingAlgorithm = "unsupported_token_binding_algorithm";
  var tokenBindingKeyAlgorithmMismatch = "token_binding_key_algorithm_mismatch";
  var tokenBindingKeyJwkThumbprintMismatch = "token_binding_key_jwk_thumbprint_mismatch";
  var failedToBuildHeaders = "failed_to_build_headers";
  var failedToParseHeaders = "failed_to_parse_headers";
  var failedToDecryptEarResponse = "failed_to_decrypt_ear_response";
  var asymmetricEarKeyError = "asymmetric_ear_key_error";
  var timedOut = "timed_out";
  var emptyResponse = "empty_response";

  // node_modules/@azure/msal-browser/dist/encode/Base64Decode.mjs
  function base64Decode(input) {
    return new TextDecoder().decode(base64DecToArr(input));
  }
  function base64DecToArr(base64String) {
    let encodedString = base64String.replace(/-/g, "+").replace(/_/g, "/");
    switch (encodedString.length % 4) {
      case 0:
        break;
      case 2:
        encodedString += "==";
        break;
      case 3:
        encodedString += "=";
        break;
      default:
        throw createBrowserAuthError(invalidBase64String, "");
    }
    const binString = atob(encodedString);
    return Uint8Array.from(binString, (m) => m.codePointAt(0) || 0);
  }

  // node_modules/@azure/msal-browser/dist/utils/BrowserConstants.mjs
  var BrowserConstants = {
    /**
     * Invalid grant error code
     */
    INVALID_GRANT_ERROR: "invalid_grant",
    /**
     * Default popup window width
     */
    POPUP_WIDTH: 483,
    /**
     * Default popup window height
     */
    POPUP_HEIGHT: 600,
    /**
     * Name of the popup window starts with
     */
    POPUP_NAME_PREFIX: "msal",
    /**
     * Msal-browser SKU
     */
    MSAL_SKU: "msal.js.browser"
  };
  var PlatformAuthConstants = {
    CHANNEL_ID: "53ee284d-920a-4b59-9d30-a60315b26836",
    PREFERRED_EXTENSION_ID: "ppnbnpeolgkicgegkbkbjmhlideopiji",
    MATS_TELEMETRY: "MATS",
    MICROSOFT_ENTRA_BROKERID: "MicrosoftEntra",
    DOM_API_NAME: "DOM API",
    PLATFORM_DOM_APIS: "get-token-and-sign-out",
    PLATFORM_DOM_PROVIDER: "PlatformAuthDOMHandler",
    PLATFORM_EXTENSION_PROVIDER: "PlatformAuthExtensionHandler"
  };
  var NativeExtensionMethod = {
    HandshakeRequest: "Handshake",
    HandshakeResponse: "HandshakeResponse",
    GetToken: "GetToken",
    Response: "Response"
  };
  var BrowserCacheLocation = {
    LocalStorage: "localStorage",
    SessionStorage: "sessionStorage",
    MemoryStorage: "memoryStorage"
  };
  var HTTP_REQUEST_TYPE = {
    GET: "GET",
    POST: "POST"
  };
  var INTERACTION_TYPE = {
    SIGNIN: "signin",
    SIGNOUT: "signout"
  };
  var TemporaryCacheKeys = {
    ORIGIN_URI: "request.origin",
    URL_HASH: "urlHash",
    REQUEST_PARAMS: "request.params",
    VERIFIER: "code.verifier",
    INTERACTION_STATUS_KEY: "interaction.status",
    NATIVE_REQUEST: "request.native"
  };
  var InMemoryCacheKeys = {
    WRAPPER_SKU: "wrapper.sku",
    WRAPPER_VER: "wrapper.version"
  };
  var ApiId = {
    acquireTokenRedirect: 861,
    acquireTokenPopup: 862,
    ssoSilent: 863,
    acquireTokenSilent_authCode: 864,
    handleRedirectPromise: 865,
    acquireTokenByCode: 866,
    acquireTokenSilent_silentFlow: 61,
    logout: 961,
    logoutPopup: 962,
    hydrateCache: 963,
    loadExternalTokens: 964
  };
  var ApiName = {
    861: "acquireTokenRedirect",
    862: "acquireTokenPopup",
    863: "ssoSilent",
    864: "acquireTokenSilent_authCode",
    865: "handleRedirectPromise",
    866: "acquireTokenByCode",
    61: "acquireTokenSilent_silentFlow",
    961: "logout",
    962: "logoutPopup",
    963: "hydrateCache",
    964: "loadExternalTokens"
  };
  var apiIdToName = (id) => {
    if (typeof id === "number" && id in ApiName) {
      return ApiName[id];
    }
    return "unknown";
  };
  var InteractionType;
  (function(InteractionType2) {
    InteractionType2["Redirect"] = "redirect";
    InteractionType2["Popup"] = "popup";
    InteractionType2["Silent"] = "silent";
    InteractionType2["None"] = "none";
  })(InteractionType || (InteractionType = {}));
  var DEFAULT_REQUEST = {
    scopes: Constants_exports.OIDC_DEFAULT_SCOPES
  };
  var KEY_FORMAT_JWK = "jwk";
  var DB_NAME = "msal.db";
  var DB_VERSION = 1;
  var DB_TABLE_NAME = `${DB_NAME}.keys`;
  var CacheLookupPolicy = {
    /*
     * acquireTokenSilent will attempt to retrieve an access token from the cache. If the access token is expired
     * or cannot be found the refresh token will be used to acquire a new one. Finally, if the refresh token
     * is expired acquireTokenSilent will attempt to acquire new access and refresh tokens.
     */
    Default: 0,
    /*
     * acquireTokenSilent will only look for access tokens in the cache. It will not attempt to renew access or
     * refresh tokens.
     */
    AccessToken: 1,
    /*
     * acquireTokenSilent will attempt to retrieve an access token from the cache. If the access token is expired or
     * cannot be found, the refresh token will be used to acquire a new one. If the refresh token is expired, it
     * will not be renewed and acquireTokenSilent will fail.
     */
    AccessTokenAndRefreshToken: 2,
    /*
     * acquireTokenSilent will not attempt to retrieve access tokens from the cache and will instead attempt to
     * exchange the cached refresh token for a new access token. If the refresh token is expired, it will not be
     * renewed and acquireTokenSilent will fail.
     */
    RefreshToken: 3,
    /*
     * acquireTokenSilent will not look in the cache for the access token. It will go directly to network with the
     * cached refresh token. If the refresh token is expired an attempt will be made to renew it. This is equivalent to
     * setting "forceRefresh: true".
     */
    RefreshTokenAndNetwork: 4,
    /*
     * acquireTokenSilent will attempt to renew both access and refresh tokens. It will not look in the cache. This will
     * always fail if 3rd party cookies are blocked by the browser.
     */
    Skip: 5
  };
  var iFrameRenewalPolicies = [
    CacheLookupPolicy.Default,
    CacheLookupPolicy.Skip,
    CacheLookupPolicy.RefreshTokenAndNetwork
  ];

  // node_modules/@azure/msal-browser/dist/encode/Base64Encode.mjs
  function urlEncode(input) {
    return encodeURIComponent(base64Encode(input).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_"));
  }
  function urlEncodeArr(inputArr) {
    return base64EncArr(inputArr).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
  }
  function base64Encode(input) {
    return base64EncArr(new TextEncoder().encode(input));
  }
  function base64EncArr(aBytes) {
    const binString = Array.from(aBytes, (x) => String.fromCodePoint(x)).join("");
    return btoa(binString);
  }

  // node_modules/@azure/msal-browser/dist/crypto/BrowserCrypto.mjs
  var PKCS1_V15_KEYGEN_ALG = "RSASSA-PKCS1-v1_5";
  var AES_GCM = "AES-GCM";
  var HKDF = "HKDF";
  var S256_HASH_ALG = "SHA-256";
  var JSON_WEB_KEY_CURVE_P256 = "P-256";
  var ECDH_P384_ALGORITHM = {
    name: "ECDH",
    namedCurve: "P-384"
  };
  var JSON_WEB_KEY_TYPE_EC = "EC";
  var JSON_WEB_KEY_TYPE_RSA = "RSA";
  var MISSING_JWK_KTY_SUBERROR = "missing_jwk_kty";
  var UNSUPPORTED_JWK_KTY_SUBERROR = "unsupported_jwk_kty";
  var MISSING_JWK_MEMBER_SUBERROR = "missing_jwk_member";
  var EMPTY_JWK_MEMBER_SUBERROR = "empty_jwk_member";
  var MODULUS_LENGTH = 2048;
  var PUBLIC_EXPONENT = new Uint8Array([1, 0, 1]);
  var UUID_CHARS = "0123456789abcdef";
  var UINT32_ARR = new Uint32Array(1);
  var RAW = "raw";
  var ENCRYPT = "encrypt";
  var DECRYPT = "decrypt";
  var DERIVE_KEY = "deriveKey";
  var SUBTLE_SUBERROR = "crypto_subtle_undefined";
  var RSA_KEYGEN_ALGORITHM_OPTIONS = {
    name: PKCS1_V15_KEYGEN_ALG,
    hash: S256_HASH_ALG,
    modulusLength: MODULUS_LENGTH,
    publicExponent: PUBLIC_EXPONENT
  };
  var RSA_SIGN_ALGORITHM_OPTIONS = {
    name: PKCS1_V15_KEYGEN_ALG
  };
  var ECDSA_P256_KEYGEN_ALGORITHM_OPTIONS = {
    name: "ECDSA",
    namedCurve: JSON_WEB_KEY_CURVE_P256
  };
  var ECDSA_SHA256_SIGN_ALGORITHM_OPTIONS = {
    name: "ECDSA",
    hash: { name: S256_HASH_ALG }
  };
  function validateCryptoAvailable(skipValidateSubtleCrypto) {
    if (!window) {
      throw createBrowserAuthError(nonBrowserEnvironment, "");
    }
    if (!window.crypto) {
      throw createBrowserAuthError(cryptoNonExistent, "");
    }
    if (!skipValidateSubtleCrypto && !window.crypto.subtle) {
      throw createBrowserAuthError(cryptoNonExistent, "", SUBTLE_SUBERROR);
    }
  }
  function sha256Digest(dataString) {
    return __async(this, null, function* () {
      const encoder = new TextEncoder();
      const data = encoder.encode(dataString);
      return window.crypto.subtle.digest(S256_HASH_ALG, data);
    });
  }
  function getRandomValues(dataBuffer) {
    return window.crypto.getRandomValues(dataBuffer);
  }
  function getRandomUint32() {
    window.crypto.getRandomValues(UINT32_ARR);
    return UINT32_ARR[0];
  }
  function createNewGuid() {
    const currentTimestamp = Date.now();
    const baseRand = getRandomUint32() * 1024 + (getRandomUint32() & 1023);
    const bytes = new Uint8Array(16);
    const randA = Math.trunc(baseRand / 2 ** 30);
    const randBHi = baseRand & 2 ** 30 - 1;
    const randBLo = getRandomUint32();
    bytes[0] = currentTimestamp / 2 ** 40;
    bytes[1] = currentTimestamp / 2 ** 32;
    bytes[2] = currentTimestamp / 2 ** 24;
    bytes[3] = currentTimestamp / 2 ** 16;
    bytes[4] = currentTimestamp / 2 ** 8;
    bytes[5] = currentTimestamp;
    bytes[6] = 112 | randA >>> 8;
    bytes[7] = randA;
    bytes[8] = 128 | randBHi >>> 24;
    bytes[9] = randBHi >>> 16;
    bytes[10] = randBHi >>> 8;
    bytes[11] = randBHi;
    bytes[12] = randBLo >>> 24;
    bytes[13] = randBLo >>> 16;
    bytes[14] = randBLo >>> 8;
    bytes[15] = randBLo;
    let text = "";
    for (let i = 0; i < bytes.length; i++) {
      text += UUID_CHARS.charAt(bytes[i] >>> 4);
      text += UUID_CHARS.charAt(bytes[i] & 15);
      if (i === 3 || i === 5 || i === 7 || i === 9) {
        text += "-";
      }
    }
    return text;
  }
  function generateKeyPair(extractable, usages, algorithm) {
    return __async(this, null, function* () {
      return window.crypto.subtle.generateKey(algorithm, extractable, usages);
    });
  }
  function exportJwk(key) {
    return __async(this, null, function* () {
      return window.crypto.subtle.exportKey(KEY_FORMAT_JWK, key);
    });
  }
  function importJwk(key, extractable, usages, algorithm) {
    return __async(this, null, function* () {
      return window.crypto.subtle.importKey(KEY_FORMAT_JWK, key, algorithm, extractable, usages);
    });
  }
  function sign(key, data, algorithm) {
    return __async(this, null, function* () {
      return window.crypto.subtle.sign(algorithm, key, data);
    });
  }
  function generateEarKey() {
    return __async(this, null, function* () {
      const key = yield generateBaseKey();
      const keyStr = urlEncodeArr(new Uint8Array(key));
      const jwk = {
        alg: "dir",
        kty: "oct",
        k: keyStr
      };
      return base64Encode(JSON.stringify(jwk));
    });
  }
  function generateAsymmetricEarKey() {
    return __async(this, null, function* () {
      const keyPair = yield generateKeyPair(true, ["deriveBits"], ECDH_P384_ALGORITHM);
      const publicJwk = yield exportJwk(keyPair.publicKey);
      const privateJwk = yield exportJwk(keyPair.privateKey);
      return {
        privateJwk,
        publicJwk
      };
    });
  }
  function importAsymmetricEarKey(privateJwk, correlationId = "") {
    return __async(this, null, function* () {
      if ((privateJwk == null ? void 0 : privateJwk.kty) !== "EC" || privateJwk.crv !== "P-384" || !privateJwk.d) {
        throw createBrowserAuthError(
          asymmetricEarKeyError,
          correlationId,
          "invalid_private_key"
          /* AsymmetricEarSubErrors.InvalidPrivateKey */
        );
      }
      try {
        return yield importJwk(privateJwk, false, ["deriveBits"], ECDH_P384_ALGORITHM);
      } catch (e) {
        throw createBrowserAuthError(
          asymmetricEarKeyError,
          correlationId,
          "private_key_import_failed"
          /* AsymmetricEarSubErrors.PrivateKeyImportFailed */
        );
      }
    });
  }
  function generateAsymmetricEarApv(publicJwk) {
    const point = new Uint8Array(concatEarBytes(new Uint8Array([4]), decodeEarBase64Url(publicJwk.x || ""), decodeEarBase64Url(publicJwk.y || "")));
    if (point.length !== 97) {
      throw createBrowserAuthError(
        asymmetricEarKeyError,
        "",
        "invalid_public_key_coordinates"
        /* AsymmetricEarSubErrors.InvalidPublicKeyCoordinates */
      );
    }
    const nonce = new Uint8Array(24);
    window.crypto.getRandomValues(nonce);
    return urlEncodeArr(new Uint8Array(concatEarBytes(lengthPrefixEarBytes(new TextEncoder().encode("EarClient")), lengthPrefixEarBytes(point), lengthPrefixEarBytes(nonce))));
  }
  function decryptAsymmetricEarResponse(_0, _1, _2) {
    return __async(this, arguments, function* (privateJwk, apv, earJwe, requestApv = apv, telemetry) {
      var _a;
      const correlationId = (telemetry == null ? void 0 : telemetry.correlationId) || "";
      const measure = (eventName, operation) => telemetry ? invokeAsync(operation, eventName, telemetry.logger, telemetry.performanceClient, correlationId)() : operation();
      if (apv !== requestApv) {
        throw createBrowserAuthError(
          asymmetricEarKeyError,
          correlationId,
          "request_apv_mismatch"
          /* AsymmetricEarSubErrors.RequestApvMismatch */
        );
      }
      const parts = earJwe.split(".");
      if (parts.length !== 5 || parts[1] !== "") {
        throw createBrowserAuthError(
          failedToDecryptEarResponse,
          correlationId,
          "invalid_jwe_format_or_header"
          /* AsymmetricEarSubErrors.InvalidJweFormatOrHeader */
        );
      }
      let header;
      try {
        header = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(decodeEarBase64Url(parts[0], correlationId)));
      } catch (e) {
        throw createBrowserAuthError(
          failedToDecryptEarResponse,
          correlationId,
          "invalid_jwe_format_or_header"
          /* AsymmetricEarSubErrors.InvalidJweFormatOrHeader */
        );
      }
      if (!header || header.alg !== "ECDH-ES" || header.enc !== "A256GCM" || header.crit !== void 0 || header.zip !== void 0 || ((_a = header.epk) == null ? void 0 : _a.kty) !== "EC" || header.epk.crv !== "P-384" || header.epk.d !== void 0 || header.apv !== void 0 && header.apv !== apv) {
        throw createBrowserAuthError(
          failedToDecryptEarResponse,
          correlationId,
          "invalid_jwe_format_or_header"
          /* AsymmetricEarSubErrors.InvalidJweFormatOrHeader */
        );
      }
      const x = decodeEarBase64Url(header.epk.x, correlationId);
      const y = decodeEarBase64Url(header.epk.y, correlationId);
      const apuBytes = decodeEarBase64Url(header.apu, correlationId);
      const apvBytes = decodeEarBase64Url(apv, correlationId);
      const iv = decodeEarBase64Url(parts[2], correlationId);
      const ciphertext = decodeEarBase64Url(parts[3], correlationId);
      const tag = decodeEarBase64Url(parts[4], correlationId);
      if (x.length !== 48 || y.length !== 48 || iv.length !== 12 || tag.length !== 16) {
        throw createBrowserAuthError(
          failedToDecryptEarResponse,
          correlationId,
          "invalid_jwe_format_or_header"
          /* AsymmetricEarSubErrors.InvalidJweFormatOrHeader */
        );
      }
      let key;
      try {
        const privateKey = yield measure(ImportAsymmetricEarKey, () => importAsymmetricEarKey(privateJwk, correlationId));
        const publicKey = yield measure(ImportAsymmetricEarPublicKey, () => importJwk({
          kty: "EC",
          crv: "P-384",
          x: header.epk.x,
          y: header.epk.y
        }, false, [], ECDH_P384_ALGORITHM));
        const secret = new Uint8Array(yield measure(DeriveAsymmetricEarSecret, () => window.crypto.subtle.deriveBits({ name: "ECDH", public: publicKey }, privateKey, 384)));
        const input = new Uint8Array(concatEarBytes(earUint32(1), secret, lengthPrefixEarBytes(new TextEncoder().encode("A256GCM")), lengthPrefixEarBytes(apuBytes), lengthPrefixEarBytes(apvBytes), earUint32(256)));
        let derivedKey;
        try {
          derivedKey = yield measure(AsymmetricEarConcatKdf, () => window.crypto.subtle.digest(S256_HASH_ALG, input));
        } finally {
          secret.fill(0);
          input.fill(0);
        }
        try {
          key = yield measure(ImportAsymmetricEarContentKey, () => window.crypto.subtle.importKey(RAW, derivedKey, AES_GCM, false, [DECRYPT]));
        } finally {
          new Uint8Array(derivedKey).fill(0);
        }
      } catch (error) {
        if (error instanceof AuthError) {
          throw error;
        }
        throw createBrowserAuthError(
          failedToDecryptEarResponse,
          correlationId,
          "content_encryption_key_derivation_failed"
          /* AsymmetricEarSubErrors.ContentEncryptionKeyDerivationFailed */
        );
      }
      try {
        const plaintext = yield measure(DecryptAsymmetricEarResponse, () => window.crypto.subtle.decrypt({
          name: AES_GCM,
          iv,
          tagLength: 128,
          additionalData: new TextEncoder().encode(parts[0])
        }, key, concatEarBytes(ciphertext, tag)));
        return new TextDecoder("utf-8", { fatal: true }).decode(plaintext);
      } catch (e) {
        throw createBrowserAuthError(
          failedToDecryptEarResponse,
          correlationId,
          "jwe_decryption_failed"
          /* AsymmetricEarSubErrors.JweDecryptionFailed */
        );
      }
    });
  }
  function decodeEarBase64Url(value, correlationId = "") {
    if (typeof value !== "string" || !/^[A-Za-z0-9_-]+$/.test(value)) {
      throw createBrowserAuthError(
        failedToDecryptEarResponse,
        correlationId,
        "invalid_jwe_format_or_header"
        /* AsymmetricEarSubErrors.InvalidJweFormatOrHeader */
      );
    }
    const bytes = new Uint8Array(base64DecToArr(value));
    if (urlEncodeArr(bytes) !== value) {
      throw createBrowserAuthError(
        failedToDecryptEarResponse,
        correlationId,
        "invalid_jwe_format_or_header"
        /* AsymmetricEarSubErrors.InvalidJweFormatOrHeader */
      );
    }
    return bytes;
  }
  function earUint32(value) {
    const bytes = new Uint8Array(4);
    new DataView(bytes.buffer).setUint32(0, value);
    return bytes;
  }
  function concatEarBytes(...parts) {
    const bytes = new Uint8Array(parts.reduce((length, part) => length + part.length, 0));
    let offset = 0;
    for (const part of parts) {
      bytes.set(part, offset);
      offset += part.length;
    }
    return bytes.buffer;
  }
  function lengthPrefixEarBytes(bytes) {
    return new Uint8Array(concatEarBytes(earUint32(bytes.length), bytes));
  }
  function importEarKey(earJwk) {
    return __async(this, null, function* () {
      const b64DecodedJwk = base64Decode(earJwk);
      const jwkJson = JSON.parse(b64DecodedJwk);
      const rawKey = jwkJson.k;
      const keyBuffer = base64DecToArr(rawKey);
      return window.crypto.subtle.importKey(RAW, keyBuffer, AES_GCM, false, [
        DECRYPT
      ]);
    });
  }
  function decryptEarResponse(earJwk, earJwe) {
    return __async(this, null, function* () {
      const earJweParts = earJwe.split(".");
      if (earJweParts.length !== 5) {
        throw createBrowserAuthError(failedToDecryptEarResponse, "", "jwe_length");
      }
      const key = yield importEarKey(earJwk).catch(() => {
        throw createBrowserAuthError(failedToDecryptEarResponse, "", "import_key");
      });
      try {
        const header = new TextEncoder().encode(earJweParts[0]);
        const iv = base64DecToArr(earJweParts[2]);
        const ciphertext = base64DecToArr(earJweParts[3]);
        const tag = base64DecToArr(earJweParts[4]);
        if (tag.byteLength !== 16) {
          throw new Error("Invalid AES-GCM authentication tag length");
        }
        const encryptedData = new Uint8Array(ciphertext.length + tag.length);
        encryptedData.set(ciphertext);
        encryptedData.set(tag, ciphertext.length);
        const decryptedData = yield window.crypto.subtle.decrypt({
          name: AES_GCM,
          iv,
          tagLength: 128,
          additionalData: header
        }, key, encryptedData);
        return new TextDecoder().decode(decryptedData);
      } catch (e) {
        throw createBrowserAuthError(failedToDecryptEarResponse, "", "decrypt");
      }
    });
  }
  function generateBaseKey() {
    return __async(this, null, function* () {
      const key = yield window.crypto.subtle.generateKey({
        name: AES_GCM,
        length: 256
      }, true, [ENCRYPT, DECRYPT]);
      return window.crypto.subtle.exportKey(RAW, key);
    });
  }
  function generateHKDF(baseKey) {
    return __async(this, null, function* () {
      return window.crypto.subtle.importKey(RAW, baseKey, HKDF, false, [
        DERIVE_KEY
      ]);
    });
  }
  function deriveKey(baseKey, nonce, context) {
    return __async(this, null, function* () {
      return window.crypto.subtle.deriveKey({
        name: HKDF,
        salt: nonce,
        hash: S256_HASH_ALG,
        info: new TextEncoder().encode(context)
      }, baseKey, { name: AES_GCM, length: 256 }, false, [ENCRYPT, DECRYPT]);
    });
  }
  function encrypt(baseKey, rawData, context) {
    return __async(this, null, function* () {
      const encodedData = new TextEncoder().encode(rawData);
      const nonce = window.crypto.getRandomValues(new Uint8Array(16));
      const derivedKey = yield deriveKey(baseKey, nonce, context);
      const encryptedData = yield window.crypto.subtle.encrypt({
        name: AES_GCM,
        iv: new Uint8Array(12)
        // New key is derived for every encrypt so we don't need a new nonce
      }, derivedKey, encodedData);
      return {
        data: urlEncodeArr(new Uint8Array(encryptedData)),
        nonce: urlEncodeArr(nonce)
      };
    });
  }
  function decrypt(baseKey, nonce, context, encryptedData) {
    return __async(this, null, function* () {
      const encodedData = base64DecToArr(encryptedData);
      const derivedKey = yield deriveKey(baseKey, base64DecToArr(nonce), context);
      const decryptedData = yield window.crypto.subtle.decrypt({
        name: AES_GCM,
        iv: new Uint8Array(12)
        // New key is derived for every encrypt so we don't need a new nonce
      }, derivedKey, encodedData);
      return new TextDecoder().decode(decryptedData);
    });
  }
  function hashString(plainText) {
    return __async(this, null, function* () {
      const hashBuffer = yield sha256Digest(plainText);
      const hashBytes = new Uint8Array(hashBuffer);
      return urlEncodeArr(hashBytes);
    });
  }
  var JWK_THUMBPRINT_REQUIRED_MEMBERS = {
    [JSON_WEB_KEY_TYPE_EC]: ["crv", "kty", "x", "y"],
    [JSON_WEB_KEY_TYPE_RSA]: ["e", "kty", "n"]
  };
  function getJwkThumbprintMembers(publicJwk, correlationId) {
    const kty = publicJwk.kty;
    if (typeof kty !== "string" || kty.length === 0) {
      throw createBrowserAuthError(invalidPublicJwk, correlationId, MISSING_JWK_KTY_SUBERROR);
    }
    const requiredMembers = JWK_THUMBPRINT_REQUIRED_MEMBERS[kty];
    if (!requiredMembers) {
      throw createBrowserAuthError(invalidPublicJwk, correlationId, UNSUPPORTED_JWK_KTY_SUBERROR);
    }
    return requiredMembers.reduce((thumbprintMembers, memberName) => {
      const memberValue = publicJwk[memberName];
      if (typeof memberValue !== "string") {
        throw createBrowserAuthError(invalidPublicJwk, correlationId, MISSING_JWK_MEMBER_SUBERROR);
      }
      if (memberValue.length === 0) {
        throw createBrowserAuthError(invalidPublicJwk, correlationId, EMPTY_JWK_MEMBER_SUBERROR);
      }
      thumbprintMembers[memberName] = memberValue;
      return thumbprintMembers;
    }, {});
  }
  function computeJwkThumbprint(publicJwk, correlationId) {
    return __async(this, null, function* () {
      const thumbprintMembers = getJwkThumbprintMembers(publicJwk, correlationId);
      const thumbprintJson = JSON.stringify(thumbprintMembers, Object.keys(thumbprintMembers).sort());
      return hashString(thumbprintJson);
    });
  }

  // node_modules/@azure/msal-browser/dist/error/BrowserConfigurationAuthError.mjs
  var BrowserConfigurationAuthError = class _BrowserConfigurationAuthError extends AuthError {
    constructor(errorCode, correlationId, errorMessage) {
      super(errorCode, correlationId, errorMessage);
      this.name = "BrowserConfigurationAuthError";
      Object.setPrototypeOf(this, _BrowserConfigurationAuthError.prototype);
    }
  };
  function createBrowserConfigurationAuthError(errorCode, correlationId) {
    return new BrowserConfigurationAuthError(errorCode, correlationId, getDefaultErrorMessage2(errorCode));
  }

  // node_modules/@azure/msal-browser/dist/error/BrowserConfigurationAuthErrorCodes.mjs
  var storageNotSupported = "storage_not_supported";
  var inMemRedirectUnavailable = "in_mem_redirect_unavailable";

  // node_modules/@azure/msal-browser/dist/utils/BrowserUtils.mjs
  function parseAuthResponseFromUrl() {
    const urlHash = window.location.hash;
    const urlQuery = window.location.search;
    let hasResponseInHash = false;
    let hasResponseInQuery = false;
    let payload = "";
    let params = void 0;
    if (urlHash && urlHash.length > 1) {
      const hashContent = urlHash.charAt(0) === "#" ? urlHash.substring(1) : urlHash;
      const hashParams = new URLSearchParams(hashContent);
      if (hashParams.has("state")) {
        hasResponseInHash = true;
        payload = hashContent;
        params = hashParams;
      }
    }
    if (urlQuery && urlQuery.length > 1) {
      const queryContent = urlQuery.charAt(0) === "?" ? urlQuery.substring(1) : urlQuery;
      const queryParams = new URLSearchParams(queryContent);
      if (queryParams.has("state")) {
        hasResponseInQuery = true;
        payload = queryContent;
        params = queryParams;
      }
    }
    if (hasResponseInHash && hasResponseInQuery) {
      const queryContent = urlQuery.charAt(0) === "?" ? urlQuery.substring(1) : urlQuery;
      const hashContent = urlHash.charAt(0) === "#" ? urlHash.substring(1) : urlHash;
      payload = `${queryContent}${hashContent}`;
      params = new URLSearchParams(payload);
    }
    if (!payload || !params) {
      throw createBrowserAuthError(emptyResponse, "");
    }
    const state = params.get("state");
    if (!state) {
      throw createBrowserAuthError(noStateInHash, "");
    }
    const { libraryState } = ProtocolUtils_exports.parseRequestState(base64Decode, state, "");
    const { id, meta } = libraryState;
    if (!id || !meta) {
      throw createBrowserAuthError(unableToParseState, "", "missing_library_state");
    }
    return {
      params,
      payload,
      urlHash,
      urlQuery,
      hasResponseInHash,
      hasResponseInQuery,
      libraryState: {
        id,
        meta
      }
    };
  }
  function clearHash(contentWindow) {
    const serverParams = UrlUtils_exports.getDeserializedResponse(contentWindow.location.hash);
    if (!serverParams) {
      return;
    }
    contentWindow.location.hash = "";
    if (typeof contentWindow.history.replaceState === "function") {
      contentWindow.history.replaceState(null, "", `${contentWindow.location.origin}${contentWindow.location.pathname}${contentWindow.location.search}`);
    }
  }
  function clearAuthResponseFromUrl(contentWindow) {
    var _a;
    if (typeof ((_a = contentWindow.history) == null ? void 0 : _a.replaceState) === "function") {
      contentWindow.history.replaceState(null, "", `${contentWindow.location.origin}${contentWindow.location.pathname}`);
    }
  }
  function replaceHash(url) {
    const urlParts = url.split("#");
    urlParts.shift();
    window.location.hash = urlParts.length > 0 ? urlParts.join("#") : "";
  }
  function isInIframe() {
    return window.parent !== window;
  }
  function isInPopup() {
    if (isInIframe()) {
      return false;
    }
    try {
      const { libraryState } = parseAuthResponseFromUrl();
      const { meta } = libraryState;
      return meta["interactionType"] === InteractionType.Popup;
    } catch (e) {
      return false;
    }
  }
  var activeBridgeMonitor = null;
  function cancelPendingBridgeResponse(logger, correlationId) {
    if (activeBridgeMonitor) {
      logger.verbose("18y01k", correlationId);
      clearTimeout(activeBridgeMonitor.timeoutId);
      activeBridgeMonitor.channel.close();
      activeBridgeMonitor.reject(createBrowserAuthError(interactionInProgressCancelled, ""));
      activeBridgeMonitor = null;
    }
  }
  function waitForBridgeResponse(timeoutMs, logger, request, performanceClient, experimentalConfig) {
    return __async(this, null, function* () {
      return new Promise((resolve, reject) => {
        logger.verbose("1rf6em", request.correlationId);
        const correlationId = request.correlationId;
        performanceClient.addFields({
          redirectBridgeTimeoutMs: timeoutMs,
          lateResponseExperimentEnabled: (experimentalConfig == null ? void 0 : experimentalConfig.iframeTimeoutTelemetry) || false
        }, correlationId);
        const { libraryState } = ProtocolUtils_exports.parseRequestState(base64Decode, request.state || "", request.correlationId);
        const channel = new BroadcastChannel(libraryState.id);
        let responseString = void 0;
        let timedOut$1 = false;
        let lateTimeoutId;
        let lateMeasurement;
        const timeoutId = window.setTimeout(() => {
          activeBridgeMonitor = null;
          if (experimentalConfig == null ? void 0 : experimentalConfig.iframeTimeoutTelemetry) {
            lateMeasurement = performanceClient.startMeasurement(WaitForBridgeLateResponse, correlationId);
            timedOut$1 = true;
            lateTimeoutId = window.setTimeout(() => {
              lateMeasurement == null ? void 0 : lateMeasurement.end({ success: false });
              clearTimeout(lateTimeoutId);
              channel.close();
            }, 6e4);
          } else {
            channel.close();
          }
          reject(createBrowserAuthError(timedOut, "", "redirect_bridge_timeout"));
        }, timeoutMs);
        activeBridgeMonitor = {
          timeoutId,
          channel,
          reject
        };
        channel.onmessage = (event) => {
          responseString = event.data.payload;
          const messageVersion = (event == null ? void 0 : event.data) && typeof event.data.v === "number" ? event.data.v : void 0;
          if (timedOut$1) {
            lateMeasurement == null ? void 0 : lateMeasurement.end({
              success: responseString ? true : false
            });
            clearTimeout(lateTimeoutId);
            channel.close();
            return;
          }
          performanceClient.addFields({
            redirectBridgeMessageVersion: messageVersion
          }, correlationId);
          activeBridgeMonitor = null;
          clearTimeout(timeoutId);
          channel.close();
          if (responseString) {
            resolve(responseString);
          } else {
            reject(createBrowserAuthError(redirectBridgeEmptyResponse, correlationId));
          }
        };
      });
    });
  }
  function getCurrentUri() {
    return typeof window !== "undefined" && window.location ? window.location.href.split("?")[0].split("#")[0] : "";
  }
  function getHomepage(correlationId) {
    const currentUrl = new UrlString(window.location.href, correlationId || "");
    const urlComponents = currentUrl.getUrlComponents();
    return `${urlComponents.Protocol}//${urlComponents.HostNameAndPort}/`;
  }
  function blockReloadInHiddenIframes() {
    const isResponseHash = UrlUtils_exports.getDeserializedResponse(window.location.hash);
    if (isResponseHash && isInIframe()) {
      throw createBrowserAuthError(blockIframeReload, "");
    }
  }
  function blockRedirectInIframe(allowRedirectInIframe) {
    if (isInIframe() && !allowRedirectInIframe) {
      throw createBrowserAuthError(redirectInIframe, "");
    }
  }
  function blockAcquireTokenInPopups() {
    if (isInPopup()) {
      throw createBrowserAuthError(blockNestedPopups, "");
    }
  }
  function blockNonBrowserEnvironment() {
    if (typeof window === "undefined") {
      throw createBrowserAuthError(nonBrowserEnvironment, "");
    }
  }
  function blockAPICallsBeforeInitialize(initialized) {
    if (!initialized) {
      throw createBrowserAuthError(uninitializedPublicClientApplication, "");
    }
  }
  function preflightCheck(initialized) {
    blockNonBrowserEnvironment();
    blockReloadInHiddenIframes();
    blockAcquireTokenInPopups();
    blockAPICallsBeforeInitialize(initialized);
  }
  function redirectPreflightCheck(initialized, config) {
    preflightCheck(initialized);
    blockRedirectInIframe(config.system.allowRedirectInIframe);
    if (config.cache.cacheLocation === BrowserCacheLocation.MemoryStorage) {
      throw createBrowserConfigurationAuthError(inMemRedirectUnavailable, "");
    }
  }
  function preconnect(authority) {
    const link = document.createElement("link");
    link.rel = "preconnect";
    link.href = new URL(authority).origin;
    link.crossOrigin = "anonymous";
    document.head.appendChild(link);
    window.setTimeout(() => {
      try {
        document.head.removeChild(link);
      } catch (e) {
      }
    }, 1e4);
  }
  function createGuid() {
    return createNewGuid();
  }
  var buildMergedClaims2 = RequestParameterBuilder_exports.buildMergedClaims;

  // node_modules/@azure/msal-browser/dist/cache/DatabaseStorage.mjs
  var DatabaseStorage = class {
    constructor() {
      this.dbName = DB_NAME;
      this.version = DB_VERSION;
      this.tableName = DB_TABLE_NAME;
      this.dbOpen = false;
    }
    /**
     * Opens IndexedDB instance.
     */
    open() {
      return __async(this, null, function* () {
        return new Promise((resolve, reject) => {
          const openDB = window.indexedDB.open(this.dbName, this.version);
          openDB.addEventListener("upgradeneeded", (e) => {
            const event = e;
            event.target.result.createObjectStore(this.tableName);
          });
          openDB.addEventListener("success", (e) => {
            const event = e;
            this.db = event.target.result;
            this.dbOpen = true;
            resolve();
          });
          openDB.addEventListener("error", () => reject(createBrowserAuthError(databaseUnavailable, "")));
        });
      });
    }
    /**
     * Closes the connection to IndexedDB database when all pending transactions
     * complete.
     */
    closeConnection() {
      const db = this.db;
      if (db && this.dbOpen) {
        db.close();
        this.dbOpen = false;
      }
    }
    /**
     * Opens database if it's not already open
     */
    validateDbIsOpen() {
      return __async(this, null, function* () {
        if (!this.dbOpen) {
          return this.open();
        }
      });
    }
    /**
     * Retrieves item from IndexedDB instance.
     * @param key
     */
    getItem(key) {
      return __async(this, null, function* () {
        yield this.validateDbIsOpen();
        return new Promise((resolve, reject) => {
          if (!this.db) {
            return reject(createBrowserAuthError(databaseNotOpen, ""));
          }
          const transaction = this.db.transaction([this.tableName], "readonly");
          const objectStore = transaction.objectStore(this.tableName);
          const dbGet = objectStore.get(key);
          dbGet.addEventListener("success", (e) => {
            const event = e;
            this.closeConnection();
            resolve(event.target.result);
          });
          dbGet.addEventListener("error", (e) => {
            this.closeConnection();
            reject(e);
          });
        });
      });
    }
    /**
     * Adds item to IndexedDB under given key
     * @param key
     * @param payload
     */
    setItem(key, payload) {
      return __async(this, null, function* () {
        yield this.validateDbIsOpen();
        return new Promise((resolve, reject) => {
          if (!this.db) {
            return reject(createBrowserAuthError(databaseNotOpen, ""));
          }
          const transaction = this.db.transaction([this.tableName], "readwrite");
          const objectStore = transaction.objectStore(this.tableName);
          const dbPut = objectStore.put(payload, key);
          dbPut.addEventListener("success", () => {
            this.closeConnection();
            resolve();
          });
          dbPut.addEventListener("error", (e) => {
            this.closeConnection();
            reject(e);
          });
        });
      });
    }
    /**
     * Removes item from IndexedDB under given key
     * @param key
     */
    removeItem(key) {
      return __async(this, null, function* () {
        yield this.validateDbIsOpen();
        return new Promise((resolve, reject) => {
          if (!this.db) {
            return reject(createBrowserAuthError(databaseNotOpen, ""));
          }
          const transaction = this.db.transaction([this.tableName], "readwrite");
          const objectStore = transaction.objectStore(this.tableName);
          const dbDelete = objectStore.delete(key);
          dbDelete.addEventListener("success", () => {
            this.closeConnection();
            resolve();
          });
          dbDelete.addEventListener("error", (e) => {
            this.closeConnection();
            reject(e);
          });
        });
      });
    }
    /**
     * Get all the keys from the storage object as an iterable array of strings.
     */
    getKeys() {
      return __async(this, null, function* () {
        yield this.validateDbIsOpen();
        return new Promise((resolve, reject) => {
          if (!this.db) {
            return reject(createBrowserAuthError(databaseNotOpen, ""));
          }
          const transaction = this.db.transaction([this.tableName], "readonly");
          const objectStore = transaction.objectStore(this.tableName);
          const dbGetKeys = objectStore.getAllKeys();
          dbGetKeys.addEventListener("success", (e) => {
            const event = e;
            this.closeConnection();
            resolve(event.target.result);
          });
          dbGetKeys.addEventListener("error", (e) => {
            this.closeConnection();
            reject(e);
          });
        });
      });
    }
    /**
     *
     * Checks whether there is an object under the search key in the object store
     */
    containsKey(key) {
      return __async(this, null, function* () {
        yield this.validateDbIsOpen();
        return new Promise((resolve, reject) => {
          if (!this.db) {
            return reject(createBrowserAuthError(databaseNotOpen, ""));
          }
          const transaction = this.db.transaction([this.tableName], "readonly");
          const objectStore = transaction.objectStore(this.tableName);
          const dbContainsKey = objectStore.count(key);
          dbContainsKey.addEventListener("success", (e) => {
            const event = e;
            this.closeConnection();
            resolve(event.target.result === 1);
          });
          dbContainsKey.addEventListener("error", (e) => {
            this.closeConnection();
            reject(e);
          });
        });
      });
    }
    /**
     * Deletes the MSAL database. The database is deleted rather than cleared to make it possible
     * for client applications to downgrade to a previous MSAL version without worrying about forward compatibility issues
     * with IndexedDB database versions.
     */
    deleteDatabase() {
      return __async(this, null, function* () {
        if (this.db && this.dbOpen) {
          this.closeConnection();
        }
        return new Promise((resolve, reject) => {
          const deleteDbRequest = window.indexedDB.deleteDatabase(DB_NAME);
          const id = setTimeout(() => reject(false), 200);
          deleteDbRequest.addEventListener("success", () => {
            clearTimeout(id);
            return resolve(true);
          });
          deleteDbRequest.addEventListener("blocked", () => {
            clearTimeout(id);
            return resolve(true);
          });
          deleteDbRequest.addEventListener("error", () => {
            clearTimeout(id);
            return reject(false);
          });
        });
      });
    }
  };

  // node_modules/@azure/msal-browser/dist/cache/MemoryStorage.mjs
  var MemoryStorage = class {
    constructor() {
      this.cache = /* @__PURE__ */ new Map();
    }
    initialize() {
      return __async(this, null, function* () {
      });
    }
    getItem(key) {
      return this.cache.get(key) || null;
    }
    getUserData(key) {
      return this.getItem(key);
    }
    setItem(key, value) {
      this.cache.set(key, value);
    }
    setUserData(key, value) {
      return __async(this, null, function* () {
        this.setItem(key, value);
      });
    }
    removeItem(key) {
      this.cache.delete(key);
    }
    getKeys() {
      const cacheKeys = [];
      this.cache.forEach((value, key) => {
        cacheKeys.push(key);
      });
      return cacheKeys;
    }
    containsKey(key) {
      return this.cache.has(key);
    }
    clear() {
      this.cache.clear();
    }
    decryptData() {
      return Promise.resolve(null);
    }
  };

  // node_modules/@azure/msal-browser/dist/cache/AsyncMemoryStorage.mjs
  var AsyncMemoryStorage = class {
    constructor(logger) {
      this.inMemoryCache = new MemoryStorage();
      this.indexedDBCache = new DatabaseStorage();
      this.logger = logger;
    }
    handleDatabaseAccessError(error, correlationId) {
      if (error instanceof BrowserAuthError && error.errorCode === databaseUnavailable) {
        this.logger.error("1wx7zz", correlationId);
      } else {
        throw error;
      }
    }
    /**
     * Get the item matching the given key. Tries in-memory cache first, then in the asynchronous
     * storage object if item isn't found in-memory.
     * @param key
     * @param correlationId
     */
    getItem(key, correlationId) {
      return __async(this, null, function* () {
        const item = this.inMemoryCache.getItem(key);
        if (!item) {
          try {
            this.logger.verbose("0naxpl", correlationId);
            return yield this.indexedDBCache.getItem(key);
          } catch (e) {
            this.handleDatabaseAccessError(e, correlationId);
          }
        }
        return item;
      });
    }
    /**
     * Sets the item in the in-memory cache and then tries to set it in the asynchronous
     * storage object with the given key.
     * @param key
     * @param value
     * @param correlationId
     */
    setItem(key, value, correlationId) {
      return __async(this, null, function* () {
        this.inMemoryCache.setItem(key, value);
        try {
          yield this.indexedDBCache.setItem(key, value);
        } catch (e) {
          this.handleDatabaseAccessError(e, correlationId);
        }
      });
    }
    /**
     * Removes the item matching the key from the in-memory cache, then tries to remove it from the asynchronous storage object.
     * @param key
     * @param correlationId
     */
    removeItem(key, correlationId) {
      return __async(this, null, function* () {
        this.inMemoryCache.removeItem(key);
        try {
          yield this.indexedDBCache.removeItem(key);
        } catch (e) {
          this.handleDatabaseAccessError(e, correlationId);
        }
      });
    }
    /**
     * Get all keys from both in-memory and persistent storage.
     * @param correlationId
     */
    getKeys(correlationId) {
      return __async(this, null, function* () {
        const cacheKeys = this.inMemoryCache.getKeys();
        try {
          const persistentCacheKeys = yield this.indexedDBCache.getKeys();
          return Array.from(/* @__PURE__ */ new Set([...cacheKeys, ...persistentCacheKeys]));
        } catch (e) {
          this.handleDatabaseAccessError(e, correlationId);
          return cacheKeys;
        }
      });
    }
    /**
     * Returns whether a key is available in persistent storage. Unlike
     * containsKey, this does not consult the in-memory fallback.
     */
    containsKeyInPersistentStorage(key, correlationId) {
      return __async(this, null, function* () {
        try {
          return yield this.indexedDBCache.containsKey(key);
        } catch (e) {
          this.handleDatabaseAccessError(e, correlationId);
          return false;
        }
      });
    }
    /**
     * Returns true or false if the given key is present in the cache.
     * @param key
     * @param correlationId
     */
    containsKey(key, correlationId) {
      return __async(this, null, function* () {
        const containsKey = this.inMemoryCache.containsKey(key);
        if (!containsKey) {
          try {
            this.logger.verbose("03zl2j", correlationId);
            return yield this.indexedDBCache.containsKey(key);
          } catch (e) {
            this.handleDatabaseAccessError(e, correlationId);
          }
        }
        return containsKey;
      });
    }
    /**
     * Clears in-memory Map
     * @param correlationId
     */
    clearInMemory(correlationId) {
      this.logger.verbose("03r21p", correlationId);
      this.inMemoryCache.clear();
      this.logger.verbose("0uksk1", correlationId);
    }
    /**
     * Tries to delete the IndexedDB database
     * @param correlationId
     * @returns
     */
    clearPersistent(correlationId) {
      return __async(this, null, function* () {
        try {
          this.logger.verbose("0rdqut", correlationId);
          const dbDeleted = yield this.indexedDBCache.deleteDatabase();
          if (dbDeleted) {
            this.logger.verbose("149ouc", correlationId);
          }
          return dbDeleted;
        } catch (e) {
          this.handleDatabaseAccessError(e, correlationId);
          return false;
        }
      });
    }
  };

  // node_modules/@azure/msal-browser/dist/crypto/TokenBindingKeyManager.mjs
  var TokenBindingKeyManager = class _TokenBindingKeyManager {
    constructor(logger, performanceClient) {
      this.logger = logger;
      this.cache = _TokenBindingKeyManager.getTokenBindingKeyStorage(this.logger);
      this.performanceClient = performanceClient;
    }
    static getTokenBindingKeyStorage(logger) {
      if (!_TokenBindingKeyManager.tokenBindingKeyStorage) {
        _TokenBindingKeyManager.tokenBindingKeyStorage = new AsyncMemoryStorage(logger);
      }
      return _TokenBindingKeyManager.tokenBindingKeyStorage;
    }
    /**
     * Provisions a browser token-binding key and returns its key identifier.
     * @param request - Key provisioning policy.
     */
    provisionTokenBindingKey(request) {
      return __async(this, null, function* () {
        var _a;
        const publicKeyThumbMeasurement = (_a = this.performanceClient) == null ? void 0 : _a.startMeasurement(CryptoOptsGetPublicKeyThumbprint, request.correlationId);
        try {
          const activeKeyPair = yield this.createTokenBindingKey(request);
          publicKeyThumbMeasurement == null ? void 0 : publicKeyThumbMeasurement.end(__spreadValues({
            success: true
          }, this.getTokenBindingKeyTelemetry(activeKeyPair)));
          return activeKeyPair.keyId;
        } catch (e) {
          publicKeyThumbMeasurement == null ? void 0 : publicKeyThumbMeasurement.end({
            success: false,
            tokenBindingKeyType: request.tokenBindingKeyType,
            tokenBindingKeyAlgorithm: request.tokenBindingKeyAlgorithm
          });
          throw e;
        }
      });
    }
    /**
     * Removes a browser token-binding key by identifier.
     * @param kid - Token-binding key identifier.
     * @param correlationId - Request correlation identifier.
     */
    removeTokenBindingKey(kid, correlationId) {
      return __async(this, null, function* () {
        yield this.cache.removeItem(kid, correlationId);
        const keyFound = yield this.cache.containsKey(kid, correlationId);
        if (keyFound) {
          throw createClientAuthError(ClientAuthErrorCodes_exports.bindingKeyNotRemoved, correlationId);
        }
      });
    }
    /**
     * Returns whether a browser token-binding key is available.
     */
    hasTokenBindingKey(keyId, correlationId) {
      return __async(this, null, function* () {
        return this.cache.containsKey(keyId, correlationId);
      });
    }
    /**
     * Clears browser token-binding keys from memory and persistent storage.
     * @param correlationId - Request correlation identifier.
     */
    clearKeystore(correlationId) {
      return __async(this, null, function* () {
        this.cache.clearInMemory(correlationId);
        try {
          yield this.cache.clearPersistent(correlationId);
          return true;
        } catch (e) {
          if (e instanceof Error) {
            this.logger.error(`1owpn8 ${e.message}`, correlationId);
          } else {
            this.logger.error("0yrmwo", correlationId);
          }
          return false;
        }
      });
    }
    /**
     * Gets a token-binding public key as a JWK by identifier.
     * @param keyId - Token-binding key identifier.
     * @param correlationId - Request correlation identifier.
     */
    getTokenBindingPublicKeyJwk(keyId, correlationId) {
      return __async(this, null, function* () {
        const cachedKeyPair = yield this.getTokenBindingKeyPair(keyId, correlationId);
        return exportJwk(cachedKeyPair.publicKey);
      });
    }
    createTokenBindingKey(request) {
      return __async(this, null, function* () {
        const keyGenAlgorithm = this.getTokenBindingKeyGenAlgorithmOptions(request.tokenBindingKeyAlgorithm, request.correlationId);
        const generatedKeyPair = yield this.generateKeyPairAndThumbprint(_TokenBindingKeyManager.TOKEN_BINDING_KEY_USAGES, keyGenAlgorithm, request.correlationId);
        yield this.cache.setItem(generatedKeyPair.keyId, __spreadProps(__spreadValues({}, generatedKeyPair), {
          tokenBindingKeyType: request.tokenBindingKeyType,
          tokenBindingKeyAlgorithm: request.tokenBindingKeyAlgorithm
        }), request.correlationId);
        return __spreadProps(__spreadValues({}, generatedKeyPair), {
          tokenBindingKeyType: request.tokenBindingKeyType,
          tokenBindingKeyAlgorithm: request.tokenBindingKeyAlgorithm
        });
      });
    }
    generateKeyPairAndThumbprint(usages, keyGenAlgorithm, correlationId) {
      return __async(this, null, function* () {
        const keyPair = yield generateKeyPair(false, usages, keyGenAlgorithm);
        const publicJwk = yield exportJwk(keyPair.publicKey);
        const keyId = yield computeJwkThumbprint(publicJwk, correlationId);
        return {
          publicKey: keyPair.publicKey,
          privateKey: keyPair.privateKey,
          keyId
        };
      });
    }
    /** @internal */
    getTokenBindingKeyPair(keyId, correlationId) {
      return __async(this, null, function* () {
        const cachedKeyPair = yield this.cache.getItem(keyId, correlationId);
        if (!cachedKeyPair) {
          throw createBrowserAuthError(cryptoKeyNotFound, correlationId);
        }
        return cachedKeyPair;
      });
    }
    /**
     * Returns whether a browser token-binding key survived in persistent
     * storage and can be restored after a redirect navigation.
     */
    isTokenBindingKeyPersisted(keyId, correlationId) {
      return __async(this, null, function* () {
        return this.cache.containsKeyInPersistentStorage(keyId, correlationId);
      });
    }
    /** @internal */
    getTokenBindingKeyTelemetry(cachedKeyPair, fallbackAlgorithm) {
      return __spreadValues(__spreadValues({}, cachedKeyPair.tokenBindingKeyType && {
        tokenBindingKeyType: cachedKeyPair.tokenBindingKeyType
      }), cachedKeyPair.tokenBindingKeyAlgorithm || fallbackAlgorithm ? {
        tokenBindingKeyAlgorithm: cachedKeyPair.tokenBindingKeyAlgorithm || fallbackAlgorithm
      } : {});
    }
    getTokenBindingKeyGenAlgorithmOptions(tokenBindingKeyAlgorithm, correlationId) {
      if (tokenBindingKeyAlgorithm === JsonWebTokenAlgorithms.RS256) {
        return RSA_KEYGEN_ALGORITHM_OPTIONS;
      }
      if (tokenBindingKeyAlgorithm === JsonWebTokenAlgorithms.ES256) {
        return ECDSA_P256_KEYGEN_ALGORITHM_OPTIONS;
      }
      throw createBrowserAuthError(unsupportedTokenBindingAlgorithm, correlationId);
    }
  };
  TokenBindingKeyManager.TOKEN_BINDING_KEY_USAGES = [
    "sign",
    "verify"
  ];

  // node_modules/@azure/msal-browser/dist/crypto/CryptoOps.mjs
  var CryptoOps = class {
    constructor(logger, performanceClient, skipValidateSubtleCrypto) {
      this.logger = logger;
      validateCryptoAvailable(skipValidateSubtleCrypto != null ? skipValidateSubtleCrypto : false);
      this.performanceClient = performanceClient;
      this.tokenBindingKeyManager = new TokenBindingKeyManager(this.logger, this.performanceClient);
    }
    /**
     * Creates a new random GUID - used to populate state and nonce.
     * @returns string (GUID)
     */
    createNewGuid() {
      return createNewGuid();
    }
    /**
     * Encodes input string to base64.
     * @param input
     */
    base64Encode(input) {
      return base64Encode(input);
    }
    /**
     * Decodes input string from base64.
     * @param input
     */
    base64Decode(input) {
      return base64Decode(input);
    }
    /**
     * Encodes input string to base64 URL safe string.
     * @param input
     */
    base64UrlEncode(input) {
      return urlEncode(input);
    }
    /**
     * Stringifies and base64Url encodes input public key
     * @param inputKid
     * @returns Base64Url encoded public key
     */
    encodeKid(inputKid) {
      return this.base64UrlEncode(JSON.stringify({ kid: inputKid }));
    }
    /**
     * Removes cryptographic keypair from key store matching the keyId passed in
     * @param kid
     * @param correlationId
     */
    removeTokenBindingKey(kid, correlationId) {
      return __async(this, null, function* () {
        yield this.tokenBindingKeyManager.removeTokenBindingKey(kid, correlationId);
      });
    }
    /**
     * Removes all cryptographic keys from IndexedDB storage
     * @param correlationId
     */
    clearKeystore(correlationId) {
      return __async(this, null, function* () {
        return this.tokenBindingKeyManager.clearKeystore(correlationId);
      });
    }
    /** @internal */
    signTokenBindingJwt(header, payload, kid, correlationId) {
      return __async(this, null, function* () {
        var _a;
        let telemetry = {};
        const signTokenBindingJwtMeasurement = (_a = this.performanceClient) == null ? void 0 : _a.startMeasurement(CryptoOptsSignJwt, correlationId);
        try {
          const cachedKeyPair = yield this.tokenBindingKeyManager.getTokenBindingKeyPair(kid, correlationId);
          yield this.validateTokenBindingJwtHeaderKey(header, kid, correlationId);
          telemetry = this.tokenBindingKeyManager.getTokenBindingKeyTelemetry(cachedKeyPair, header.alg);
          const signingAlgorithm = this.getTokenBindingKeySigningAlgorithm(cachedKeyPair, header.alg, correlationId);
          const tokenString = `${urlEncode(JSON.stringify(header))}.${urlEncode(JSON.stringify(payload))}`;
          const encodedSignature = yield this.signInput(cachedKeyPair, tokenString, signingAlgorithm);
          signTokenBindingJwtMeasurement == null ? void 0 : signTokenBindingJwtMeasurement.end(__spreadValues({
            success: true
          }, telemetry));
          return `${tokenString}.${encodedSignature}`;
        } catch (e) {
          signTokenBindingJwtMeasurement == null ? void 0 : signTokenBindingJwtMeasurement.end(__spreadValues({
            success: false
          }, telemetry));
          throw e;
        }
      });
    }
    /**
     * Returns the SHA-256 hash of an input string
     * @param plainText
     */
    hashString(plainText) {
      return __async(this, null, function* () {
        return hashString(plainText);
      });
    }
    signInput(cachedKeyPair, signingInput, algorithm) {
      return __async(this, null, function* () {
        const encoder = new TextEncoder();
        const signatureBuffer = yield sign(cachedKeyPair.privateKey, encoder.encode(signingInput), algorithm);
        return urlEncodeArr(new Uint8Array(signatureBuffer));
      });
    }
    getTokenBindingKeySigningAlgorithm(cachedKeyPair, requestedAlgorithm, correlationId) {
      const keyAlgorithm = cachedKeyPair.privateKey.algorithm;
      if (requestedAlgorithm === JsonWebTokenAlgorithms.RS256 && keyAlgorithm.name === RSA_SIGN_ALGORITHM_OPTIONS.name) {
        return RSA_SIGN_ALGORITHM_OPTIONS;
      }
      if (requestedAlgorithm === JsonWebTokenAlgorithms.ES256 && keyAlgorithm.name === ECDSA_SHA256_SIGN_ALGORITHM_OPTIONS.name && keyAlgorithm.namedCurve === ECDSA_P256_KEYGEN_ALGORITHM_OPTIONS.namedCurve) {
        return ECDSA_SHA256_SIGN_ALGORITHM_OPTIONS;
      }
      if (requestedAlgorithm === JsonWebTokenAlgorithms.RS256 || requestedAlgorithm === JsonWebTokenAlgorithms.ES256) {
        throw createBrowserAuthError(unsupportedTokenBindingAlgorithm, correlationId, tokenBindingKeyAlgorithmMismatch);
      }
      throw createBrowserAuthError(unsupportedTokenBindingAlgorithm, correlationId);
    }
    validateTokenBindingJwtHeaderKey(header, kid, correlationId) {
      return __async(this, null, function* () {
        if (!header.jwk) {
          return;
        }
        const headerKeyId = yield computeJwkThumbprint(header.jwk, correlationId);
        if (headerKeyId !== kid) {
          throw createBrowserAuthError(invalidPublicJwk, correlationId, tokenBindingKeyJwkThumbprintMismatch);
        }
      });
    }
  };

  // node_modules/@azure/msal-browser/dist/telemetry/BrowserRootPerformanceEvents.mjs
  var AcquireTokenSilent = "acquireTokenSilent";
  var AcquireTokenByCode = "acquireTokenByCode";
  var AcquireTokenPopup = "acquireTokenPopup";
  var AcquireTokenPreRedirect = "acquireTokenPreRedirect";
  var AcquireTokenRedirect = "acquireTokenRedirect";
  var SsoSilent = "ssoSilent";
  var InitializeClientApplication = "initializeClientApplication";
  var LocalStorageUpdated = "localStorageUpdated";
  var SsoCapable = "ssoCapable";

  // node_modules/@azure/msal-browser/dist/cache/CacheKeys.mjs
  var PREFIX = "msal";
  var BROWSER_PREFIX = "browser";
  var CACHE_KEY_SEPARATOR2 = "|";
  var CREDENTIAL_SCHEMA_VERSION = 4;
  var ACCOUNT_SCHEMA_VERSION = 4;
  var LOG_LEVEL_CACHE_KEY = `${PREFIX}.${BROWSER_PREFIX}.log.level`;
  var LOG_PII_CACHE_KEY = `${PREFIX}.${BROWSER_PREFIX}.log.pii`;
  var BROWSER_PERF_ENABLED_KEY = `${PREFIX}.${BROWSER_PREFIX}.performance.enabled`;
  var VERSION_CACHE_KEY = `${PREFIX}.version`;
  var ACCOUNT_KEYS = "account.keys";
  var TOKEN_KEYS = "token.keys";
  var SSO_CAPABLE = `${PREFIX}.${BROWSER_PREFIX}.sso.capable`;
  function getAccountKeysCacheKey(schema = ACCOUNT_SCHEMA_VERSION) {
    if (schema < 1) {
      return `${PREFIX}.${ACCOUNT_KEYS}`;
    }
    return `${PREFIX}.${schema}.${ACCOUNT_KEYS}`;
  }
  function getTokenKeysCacheKey(clientId, schema = CREDENTIAL_SCHEMA_VERSION) {
    if (schema < 1) {
      return `${PREFIX}.${TOKEN_KEYS}.${clientId}`;
    }
    return `${PREFIX}.${schema}.${TOKEN_KEYS}.${clientId}`;
  }

  // node_modules/@azure/msal-browser/dist/cache/CookieStorage.mjs
  var COOKIE_LIFE_MULTIPLIER = 24 * 60 * 60 * 1e3;
  var SameSiteOptions = {
    Lax: "Lax",
    None: "None"
  };
  var CookieStorage = class {
    initialize() {
      return Promise.resolve();
    }
    getItem(key) {
      const name3 = encodeURIComponent(key);
      const cookieList = document.cookie.split(";");
      for (let i = 0; i < cookieList.length; i++) {
        const cookie = cookieList[i].trim();
        const eqIndex = cookie.indexOf("=");
        const rawKey = eqIndex === -1 ? cookie : cookie.substring(0, eqIndex);
        if (rawKey === name3) {
          const rawValue = eqIndex === -1 ? "" : cookie.substring(eqIndex + 1);
          try {
            return decodeURIComponent(rawValue);
          } catch (e) {
            return rawValue;
          }
        }
      }
      return "";
    }
    getUserData() {
      throw createClientAuthError(ClientAuthErrorCodes_exports.methodNotImplemented, "");
    }
    setItem(key, value, cookieLifeDays, secure = true, sameSite = SameSiteOptions.Lax) {
      let cookieStr = `${encodeURIComponent(key)}=${encodeURIComponent(value)};path=/;SameSite=${sameSite};`;
      if (cookieLifeDays) {
        const expireTime = getCookieExpirationTime(cookieLifeDays);
        cookieStr += `expires=${expireTime};`;
      }
      if (secure || sameSite === SameSiteOptions.None) {
        cookieStr += "Secure;";
      }
      document.cookie = cookieStr;
    }
    setUserData(_key, _value, correlationId) {
      return __async(this, null, function* () {
        return Promise.reject(createClientAuthError(ClientAuthErrorCodes_exports.methodNotImplemented, correlationId));
      });
    }
    removeItem(key) {
      this.setItem(key, "", -1);
    }
    getKeys() {
      const cookieList = document.cookie.split(";");
      const keys = [];
      cookieList.forEach((cookie) => {
        const trimmed = cookie.trim();
        const eqIndex = trimmed.indexOf("=");
        const rawKey = eqIndex === -1 ? trimmed : trimmed.substring(0, eqIndex);
        try {
          keys.push(decodeURIComponent(rawKey));
        } catch (e) {
        }
      });
      return keys;
    }
    containsKey(key) {
      return this.getKeys().includes(key);
    }
    decryptData() {
      return Promise.resolve(null);
    }
  };
  function getCookieExpirationTime(cookieLifeDays) {
    const today = /* @__PURE__ */ new Date();
    const expr = new Date(today.getTime() + cookieLifeDays * COOKIE_LIFE_MULTIPLIER);
    return expr.toUTCString();
  }

  // node_modules/@azure/msal-browser/dist/cache/CacheHelpers.mjs
  function getAccountKeys(storage, schemaVersion) {
    const accountKeys = storage.getItem(getAccountKeysCacheKey(schemaVersion));
    if (accountKeys) {
      return JSON.parse(accountKeys);
    }
    return [];
  }
  function getTokenKeys(clientId, storage, schemaVersion) {
    const item = storage.getItem(getTokenKeysCacheKey(clientId, schemaVersion));
    if (item) {
      const tokenKeys = JSON.parse(item);
      if (tokenKeys && tokenKeys.hasOwnProperty("idToken") && tokenKeys.hasOwnProperty("accessToken") && tokenKeys.hasOwnProperty("refreshToken")) {
        return tokenKeys;
      }
    }
    return {
      idToken: [],
      accessToken: [],
      refreshToken: []
    };
  }

  // node_modules/@azure/msal-browser/dist/cache/EncryptedData.mjs
  function isEncrypted(data) {
    return data.hasOwnProperty("id") && data.hasOwnProperty("nonce") && data.hasOwnProperty("data");
  }

  // node_modules/@azure/msal-browser/dist/cache/LocalStorage.mjs
  var ENCRYPTION_KEY = "msal.cache.encryption";
  var BROADCAST_CHANNEL_NAME = "msal.broadcast.cache";
  var LocalStorage = class {
    constructor(clientId, logger, performanceClient) {
      if (!window.localStorage) {
        throw createBrowserConfigurationAuthError(storageNotSupported, "");
      }
      this.memoryStorage = new MemoryStorage();
      this.initialized = false;
      this.clientId = clientId;
      this.logger = logger;
      this.performanceClient = performanceClient;
      this.broadcast = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
    }
    initialize(correlationId) {
      return __async(this, null, function* () {
        const cookies = new CookieStorage();
        const cookieString = cookies.getItem(ENCRYPTION_KEY);
        let parsedCookie = { key: "", id: "" };
        if (cookieString) {
          try {
            parsedCookie = JSON.parse(cookieString);
          } catch (e) {
          }
        }
        if (parsedCookie.key && parsedCookie.id) {
          const baseKey = invoke(base64DecToArr, Base64Decode, this.logger, this.performanceClient, correlationId)(parsedCookie.key);
          this.encryptionCookie = {
            id: parsedCookie.id,
            key: yield invokeAsync(generateHKDF, GenerateHKDF, this.logger, this.performanceClient, correlationId)(baseKey)
          };
        } else {
          const id = createNewGuid();
          const baseKey = yield invokeAsync(generateBaseKey, GenerateBaseKey, this.logger, this.performanceClient, correlationId)();
          const keyStr = invoke(urlEncodeArr, UrlEncodeArr, this.logger, this.performanceClient, correlationId)(new Uint8Array(baseKey));
          this.encryptionCookie = {
            id,
            key: yield invokeAsync(generateHKDF, GenerateHKDF, this.logger, this.performanceClient, correlationId)(baseKey)
          };
          const cookieData = {
            id,
            key: keyStr
          };
          cookies.setItem(
            ENCRYPTION_KEY,
            JSON.stringify(cookieData),
            0,
            // Expiration - 0 means cookie will be cleared at the end of the browser session
            true,
            // Secure flag
            SameSiteOptions.None
            // SameSite must be None to support iframed apps
          );
        }
        yield invokeAsync(this.importExistingCache.bind(this), ImportExistingCache, this.logger, this.performanceClient, correlationId)(correlationId);
        this.broadcast.addEventListener("message", (event) => {
          this.updateCache(event, correlationId).catch(() => {
            this.logger.error("0ufnan", correlationId);
          });
        });
        this.initialized = true;
      });
    }
    getItem(key) {
      return window.localStorage.getItem(key);
    }
    getUserData(key) {
      if (!this.initialized) {
        throw createBrowserAuthError(uninitializedPublicClientApplication, "");
      }
      return this.memoryStorage.getItem(key);
    }
    decryptData(key, data, correlationId) {
      return __async(this, null, function* () {
        if (!this.initialized || !this.encryptionCookie) {
          throw createBrowserAuthError(uninitializedPublicClientApplication, "");
        }
        if (data.id !== this.encryptionCookie.id) {
          this.performanceClient.incrementFields({ encryptedCacheExpiredCount: 1 }, correlationId);
          return null;
        }
        const decryptedData = yield invokeAsync(decrypt, Decrypt, this.logger, this.performanceClient, correlationId)(this.encryptionCookie.key, data.nonce, this.getContext(key), data.data);
        if (!decryptedData) {
          return null;
        }
        try {
          return __spreadProps(__spreadValues({}, JSON.parse(decryptedData)), {
            lastUpdatedAt: data.lastUpdatedAt
          });
        } catch (e) {
          this.performanceClient.incrementFields({ encryptedCacheCorruptionCount: 1 }, correlationId);
          return null;
        }
      });
    }
    setItem(key, value) {
      window.localStorage.setItem(key, value);
    }
    setUserData(key, value, correlationId, timestamp, kmsi) {
      return __async(this, null, function* () {
        if (!this.initialized || !this.encryptionCookie) {
          throw createBrowserAuthError(uninitializedPublicClientApplication, "");
        }
        if (kmsi) {
          this.setItem(key, value);
        } else {
          const { data, nonce } = yield invokeAsync(encrypt, Encrypt, this.logger, this.performanceClient, correlationId)(this.encryptionCookie.key, value, this.getContext(key));
          const encryptedData = {
            id: this.encryptionCookie.id,
            nonce,
            data,
            lastUpdatedAt: timestamp
          };
          this.setItem(key, JSON.stringify(encryptedData));
        }
        this.memoryStorage.setItem(key, value);
        this.broadcast.postMessage({
          key,
          value,
          context: this.getBroadcastContext(key)
        });
      });
    }
    removeItem(key) {
      const itemExists = this.containsKey(key) || this.memoryStorage.containsKey(key);
      window.localStorage.removeItem(key);
      this.memoryStorage.removeItem(key);
      if (itemExists) {
        this.broadcast.postMessage({
          key,
          value: null,
          context: this.getBroadcastContext(key)
        });
      }
    }
    getKeys() {
      return Object.keys(window.localStorage);
    }
    containsKey(key) {
      return window.localStorage.hasOwnProperty(key);
    }
    /**
     * Removes all known MSAL keys from the cache
     */
    clear() {
      this.memoryStorage.clear();
      const accountKeys = getAccountKeys(this);
      accountKeys.forEach((key) => this.removeItem(key));
      const tokenKeys = getTokenKeys(this.clientId, this);
      tokenKeys.idToken.forEach((key) => this.removeItem(key));
      tokenKeys.accessToken.forEach((key) => this.removeItem(key));
      tokenKeys.refreshToken.forEach((key) => this.removeItem(key));
      this.getKeys().forEach((cacheKey) => {
        if (cacheKey.startsWith(PREFIX) || cacheKey.indexOf(this.clientId) !== -1) {
          this.removeItem(cacheKey);
        }
      });
    }
    /**
     * Helper to decrypt all known MSAL keys in localStorage and save them to inMemory storage
     * @returns
     */
    importExistingCache(correlationId) {
      return __async(this, null, function* () {
        if (!this.encryptionCookie) {
          return;
        }
        let accountKeys = getAccountKeys(this);
        accountKeys = yield this.importArray(accountKeys, correlationId);
        if (accountKeys.length) {
          this.setItem(getAccountKeysCacheKey(), JSON.stringify(accountKeys));
        } else {
          this.removeItem(getAccountKeysCacheKey());
        }
        const tokenKeys = getTokenKeys(this.clientId, this);
        tokenKeys.idToken = yield this.importArray(tokenKeys.idToken, correlationId);
        tokenKeys.accessToken = yield this.importArray(tokenKeys.accessToken, correlationId);
        tokenKeys.refreshToken = yield this.importArray(tokenKeys.refreshToken, correlationId);
        if (tokenKeys.idToken.length || tokenKeys.accessToken.length || tokenKeys.refreshToken.length) {
          this.setItem(getTokenKeysCacheKey(this.clientId), JSON.stringify(tokenKeys));
        } else {
          this.removeItem(getTokenKeysCacheKey(this.clientId));
        }
      });
    }
    /**
     * Helper to decrypt and save cache entries
     * @param key
     * @returns
     */
    getItemFromEncryptedCache(key, correlationId) {
      return __async(this, null, function* () {
        if (!this.encryptionCookie) {
          return null;
        }
        const rawCache = this.getItem(key);
        if (!rawCache) {
          return null;
        }
        let encObj;
        try {
          encObj = JSON.parse(rawCache);
        } catch (e) {
          return null;
        }
        if (!isEncrypted(encObj)) {
          this.performanceClient.incrementFields({ unencryptedCacheCount: 1 }, correlationId);
          return rawCache;
        }
        if (encObj.id !== this.encryptionCookie.id) {
          this.performanceClient.incrementFields({ encryptedCacheExpiredCount: 1 }, correlationId);
          return null;
        }
        this.performanceClient.incrementFields({ encryptedCacheCount: 1 }, correlationId);
        return invokeAsync(decrypt, Decrypt, this.logger, this.performanceClient, correlationId)(this.encryptionCookie.key, encObj.nonce, this.getContext(key), encObj.data);
      });
    }
    /**
     * Helper to decrypt and save an array of cache keys
     * @param arr
     * @returns Array of keys successfully imported
     */
    importArray(arr, correlationId) {
      return __async(this, null, function* () {
        const importedArr = [];
        const promiseArr = [];
        arr.forEach((key) => {
          const promise = this.getItemFromEncryptedCache(key, correlationId).then((value) => {
            if (value) {
              this.memoryStorage.setItem(key, value);
              importedArr.push(key);
            } else {
              this.removeItem(key);
            }
          });
          promiseArr.push(promise);
        });
        yield Promise.all(promiseArr);
        return importedArr;
      });
    }
    getContext(key) {
      return key.includes(this.clientId) ? this.clientId : "";
    }
    getBroadcastContext(key) {
      const normalizedKey = key.toLowerCase();
      const keySegments = normalizedKey.split(CACHE_KEY_SEPARATOR2);
      if (keySegments.length > 1) {
        return keySegments[4] === this.clientId.toLowerCase() ? this.clientId : "";
      }
      const credentialType = this.getCredentialType(normalizedKey);
      if (credentialType) {
        const ownerPrefix = `-${credentialType}-${this.clientId.toLowerCase()}-`;
        return normalizedKey.includes(ownerPrefix) ? this.clientId : "";
      }
      return normalizedKey.includes(this.clientId.toLowerCase()) ? this.clientId : "";
    }
    getCredentialType(key) {
      const normalizedKey = key.toLowerCase();
      const keySegments = normalizedKey.split(CACHE_KEY_SEPARATOR2);
      const structuredCredentialType = keySegments[3];
      return Object.values(Constants_exports.CredentialType).map((type) => type.toLowerCase()).find((type) => structuredCredentialType === type || normalizedKey.includes(`-${type}-`));
    }
    isFamilyRefreshToken(key, credentialType) {
      if (credentialType !== Constants_exports.CredentialType.REFRESH_TOKEN.toLowerCase()) {
        return false;
      }
      const normalizedKey = key.toLowerCase();
      const keySegments = normalizedKey.split(CACHE_KEY_SEPARATOR2);
      return keySegments.length > 1 ? keySegments[4] === Constants_exports.THE_FAMILY_ID : normalizedKey.includes(`-${credentialType}-${Constants_exports.THE_FAMILY_ID}-`);
    }
    isContextValid(key, context) {
      const credentialType = this.getCredentialType(key);
      const isFamilyRefreshToken = credentialType && this.isFamilyRefreshToken(key, credentialType);
      const isClientBoundCredential = !!credentialType && !isFamilyRefreshToken;
      return (!isClientBoundCredential || !!context) && context === this.getBroadcastContext(key);
    }
    updateCache(event, correlationId) {
      return __async(this, null, function* () {
        var _a, _b;
        this.logger.trace("17cxcm", correlationId);
        const perfMeasurement = this.performanceClient.startMeasurement(LocalStorageUpdated);
        perfMeasurement.add({ isBackground: true });
        const key = (_a = event.data) == null ? void 0 : _a.key;
        const context = (_b = event.data) == null ? void 0 : _b.context;
        if (typeof key !== "string" || !key) {
          this.logger.error("0e10qr", correlationId);
          perfMeasurement.end({ success: false, errorCode: "noKey" });
          return;
        }
        if (typeof context !== "string") {
          this.logger.error("16gtk4", correlationId);
          perfMeasurement.end({
            success: false,
            errorCode: "noContext"
          });
          return;
        }
        if (!this.isContextValid(key, context)) {
          this.logger.trace(`04rtdy ${context}`, correlationId);
          perfMeasurement.discard();
          return;
        }
        const persistedValue = this.getItem(key);
        try {
          const value = yield this.getItemFromEncryptedCache(key, correlationId);
          if (this.getItem(key) !== persistedValue) {
            perfMeasurement.discard();
            return;
          }
          if (!value) {
            this.memoryStorage.removeItem(key);
            this.logger.verbose("04ypih", correlationId);
          } else {
            this.memoryStorage.setItem(key, value);
            this.logger.verbose("1vzsgt", correlationId);
          }
          perfMeasurement.end({ success: true });
        } catch (e) {
          if (this.getItem(key) !== persistedValue) {
            perfMeasurement.discard();
            return;
          }
          this.memoryStorage.removeItem(key);
          this.logger.error("0flmza", correlationId);
          perfMeasurement.end({
            success: false,
            errorCode: "cacheUpdateFailed"
          });
        }
      });
    }
  };

  // node_modules/@azure/msal-browser/dist/cache/SessionStorage.mjs
  var SessionStorage = class {
    constructor() {
      if (!window.sessionStorage) {
        throw createBrowserConfigurationAuthError(storageNotSupported, "");
      }
    }
    initialize() {
      return __async(this, null, function* () {
      });
    }
    getItem(key) {
      return window.sessionStorage.getItem(key);
    }
    getUserData(key) {
      return this.getItem(key);
    }
    setItem(key, value) {
      window.sessionStorage.setItem(key, value);
    }
    setUserData(key, value) {
      return __async(this, null, function* () {
        this.setItem(key, value);
      });
    }
    removeItem(key) {
      window.sessionStorage.removeItem(key);
    }
    getKeys() {
      return Object.keys(window.sessionStorage);
    }
    containsKey(key) {
      return window.sessionStorage.hasOwnProperty(key);
    }
    decryptData() {
      return Promise.resolve(null);
    }
  };

  // node_modules/@azure/msal-browser/dist/event/EventType.mjs
  var EventType = {
    INITIALIZE_START: "msal:initializeStart",
    INITIALIZE_END: "msal:initializeEnd",
    ACTIVE_ACCOUNT_CHANGED: "msal:activeAccountChanged",
    LOGIN_SUCCESS: "msal:loginSuccess",
    ACQUIRE_TOKEN_START: "msal:acquireTokenStart",
    BROKERED_REQUEST_START: "msal:brokeredRequestStart",
    ACQUIRE_TOKEN_SUCCESS: "msal:acquireTokenSuccess",
    BROKERED_REQUEST_SUCCESS: "msal:brokeredRequestSuccess",
    ACQUIRE_TOKEN_FAILURE: "msal:acquireTokenFailure",
    BROKERED_REQUEST_FAILURE: "msal:brokeredRequestFailure",
    ACQUIRE_TOKEN_NETWORK_START: "msal:acquireTokenFromNetworkStart",
    HANDLE_REDIRECT_START: "msal:handleRedirectStart",
    HANDLE_REDIRECT_END: "msal:handleRedirectEnd",
    POPUP_OPENED: "msal:popupOpened",
    LOGOUT_START: "msal:logoutStart",
    LOGOUT_SUCCESS: "msal:logoutSuccess",
    LOGOUT_FAILURE: "msal:logoutFailure",
    LOGOUT_END: "msal:logoutEnd",
    RESTORE_FROM_BFCACHE: "msal:restoreFromBFCache",
    BROKER_CONNECTION_ESTABLISHED: "msal:brokerConnectionEstablished"
  };

  // node_modules/@azure/msal-browser/dist/packageMetadata.mjs
  var name2 = "@azure/msal-browser";
  var version2 = "5.32.0";

  // node_modules/@azure/msal-browser/dist/utils/Helpers.mjs
  function removeElementFromArray(array, element) {
    const index = array.indexOf(element);
    if (index > -1) {
      array.splice(index, 1);
    }
  }

  // node_modules/@azure/msal-browser/dist/cache/BrowserCacheManager.mjs
  var MAX_RESOURCE_SERVER_NONCES = 50;
  var MigrationRemovalReason = {
    Invalid: "invalid",
    TtlExpired: "ttlExpired",
    DecryptFailed: "decryptFailed",
    Expired: "expired"
  };
  var BrowserCacheManager = class _BrowserCacheManager extends CacheManager {
    constructor(clientId, cacheConfig, cryptoImpl, logger, performanceClient, eventHandler, staticAuthorityOptions, tokenBindingKeyManager = DEFAULT_TOKEN_BINDING_KEY_MANAGER) {
      super(clientId, cryptoImpl, logger, performanceClient, staticAuthorityOptions, tokenBindingKeyManager);
      this.dpopNonces = /* @__PURE__ */ new Map();
      this.cacheConfig = cacheConfig;
      this.logger = logger;
      this.internalStorage = new MemoryStorage();
      this.browserStorage = getStorageImplementation(clientId, cacheConfig.cacheLocation, logger, performanceClient);
      this.temporaryCacheStorage = getStorageImplementation(clientId, BrowserCacheLocation.SessionStorage, logger, performanceClient);
      this.cookieStorage = new CookieStorage();
      this.eventHandler = eventHandler;
    }
    initialize(correlationId) {
      return __async(this, null, function* () {
        this.performanceClient.addFields({
          cacheLocation: this.cacheConfig.cacheLocation,
          cacheRetentionDays: this.cacheConfig.cacheRetentionDays
        }, correlationId);
        yield this.browserStorage.initialize(correlationId);
        yield this.migrateExistingCache(correlationId);
        this.trackVersionChanges(correlationId);
      });
    }
    /**
     * Migrates any existing cache data from previous versions of MSAL.js into the current cache structure.
     */
    migrateExistingCache(correlationId) {
      return __async(this, null, function* () {
        let accountKeys = getAccountKeys(this.browserStorage);
        let tokenKeys = getTokenKeys(this.clientId, this.browserStorage);
        this.performanceClient.addFields({
          preMigrateAcntCount: accountKeys.length,
          preMigrateATCount: tokenKeys.accessToken.length,
          preMigrateITCount: tokenKeys.idToken.length,
          preMigrateRTCount: tokenKeys.refreshToken.length
        }, correlationId);
        for (let i = 0; i < ACCOUNT_SCHEMA_VERSION; i++) {
          const credentialSchema = i;
          yield this.removeStaleAccounts(i, credentialSchema, correlationId);
        }
        for (let i = 0; i < CREDENTIAL_SCHEMA_VERSION; i++) {
          const accountSchema = i;
          yield this.migrateIdTokens(i, accountSchema, correlationId);
        }
        const kmsiMap = this.getKMSIValues();
        for (let i = 0; i < CREDENTIAL_SCHEMA_VERSION; i++) {
          yield this.migrateAccessTokens(i, correlationId);
          yield this.migrateRefreshTokens(i, kmsiMap, correlationId);
        }
        accountKeys = getAccountKeys(this.browserStorage);
        tokenKeys = getTokenKeys(this.clientId, this.browserStorage);
        this.performanceClient.addFields({
          postMigrateAcntCount: accountKeys.length,
          postMigrateATCount: tokenKeys.accessToken.length,
          postMigrateITCount: tokenKeys.idToken.length,
          postMigrateRTCount: tokenKeys.refreshToken.length
        }, correlationId);
      });
    }
    /**
     * Parses entry, adds lastUpdatedAt if it doesn't exist, removes entry if expired or invalid
     * @param key
     * @param correlationId
     * @returns
     */
    updateOldEntry(key, correlationId) {
      return __async(this, null, function* () {
        const rawValue = this.browserStorage.getItem(key);
        const parsedValue = this.validateAndParseJson(rawValue || "");
        if (!parsedValue) {
          this.browserStorage.removeItem(key);
          return {
            entry: null,
            removalReason: MigrationRemovalReason.Invalid
          };
        }
        if (!parsedValue.lastUpdatedAt) {
          parsedValue.lastUpdatedAt = Date.now().toString();
          this.setItem(key, JSON.stringify(parsedValue), correlationId);
        } else if (TimeUtils_exports.isCacheExpired(parsedValue.lastUpdatedAt, this.cacheConfig.cacheRetentionDays)) {
          this.browserStorage.removeItem(key);
          return {
            entry: null,
            removalReason: MigrationRemovalReason.TtlExpired
          };
        }
        const wasEncrypted = isEncrypted(parsedValue);
        const decryptedData = wasEncrypted ? yield this.browserStorage.decryptData(key, parsedValue, correlationId) : parsedValue;
        if (!decryptedData) {
          this.browserStorage.removeItem(key);
          return {
            entry: null,
            removalReason: wasEncrypted ? MigrationRemovalReason.DecryptFailed : MigrationRemovalReason.Invalid
          };
        }
        if (!CacheHelpers_exports.isCredentialEntity(decryptedData)) {
          this.browserStorage.removeItem(key);
          return {
            entry: null,
            removalReason: MigrationRemovalReason.Invalid
          };
        }
        if ((CacheHelpers_exports.isAccessTokenEntity(decryptedData) || CacheHelpers_exports.isRefreshTokenEntity(decryptedData)) && decryptedData.expiresOn && TimeUtils_exports.isTokenExpired(decryptedData.expiresOn, Constants_exports.DEFAULT_TOKEN_RENEWAL_OFFSET_SEC)) {
          this.browserStorage.removeItem(key);
          return {
            entry: null,
            removalReason: MigrationRemovalReason.Expired
          };
        }
        return { entry: decryptedData };
      });
    }
    /**
     * Remove accounts from the cache for older schema versions if they have not been updated in the last cacheRetentionDays
     * @param accountSchema
     * @param credentialSchema
     * @param correlationId
     * @returns
     */
    removeStaleAccounts(accountSchema, credentialSchema, correlationId) {
      return __async(this, null, function* () {
        const accountKeysToCheck = getAccountKeys(this.browserStorage, accountSchema);
        if (accountKeysToCheck.length === 0) {
          return;
        }
        for (const accountKey of [...accountKeysToCheck]) {
          this.performanceClient.incrementFields({ oldAcntCount: 1 }, correlationId);
          const rawValue = this.browserStorage.getItem(accountKey);
          const parsedValue = this.validateAndParseJson(rawValue || "");
          if (!parsedValue) {
            this.browserStorage.removeItem(accountKey);
            this.performanceClient.incrementFields({ invalidAcntCount: 1 }, correlationId);
            removeElementFromArray(accountKeysToCheck, accountKey);
            continue;
          }
          if (!parsedValue.lastUpdatedAt) {
            parsedValue.lastUpdatedAt = Date.now().toString();
            this.setItem(accountKey, JSON.stringify(parsedValue), correlationId);
            continue;
          } else if (TimeUtils_exports.isCacheExpired(parsedValue.lastUpdatedAt, this.cacheConfig.cacheRetentionDays)) {
            yield this.removeAccountOldSchema(accountKey, parsedValue, credentialSchema, correlationId);
            this.performanceClient.incrementFields({ ttlExpiredAcntCount: 1 }, correlationId);
            removeElementFromArray(accountKeysToCheck, accountKey);
          } else if (isEncrypted(parsedValue)) {
            const decrypted = yield this.browserStorage.decryptData(accountKey, parsedValue, correlationId);
            if (!decrypted) {
              this.browserStorage.removeItem(accountKey);
              this.performanceClient.incrementFields({
                decryptFailedAcntCount: 1
              }, correlationId);
              removeElementFromArray(accountKeysToCheck, accountKey);
            }
          }
        }
        this.setAccountKeys(accountKeysToCheck, correlationId, accountSchema);
      });
    }
    /**
     * Remove the given account and all associated tokens from the cache
     * @param accountKey
     * @param rawObject
     * @param credentialSchema
     * @param correlationId
     */
    removeAccountOldSchema(accountKey, rawObject, credentialSchema, correlationId) {
      return __async(this, null, function* () {
        const decryptedData = isEncrypted(rawObject) ? yield this.browserStorage.decryptData(accountKey, rawObject, correlationId) : rawObject;
        const homeAccountId = decryptedData == null ? void 0 : decryptedData.homeAccountId;
        if (homeAccountId) {
          const tokenKeys = this.getTokenKeys(credentialSchema);
          [...tokenKeys.idToken].filter((key) => key.includes(homeAccountId)).forEach((key) => {
            this.browserStorage.removeItem(key);
            removeElementFromArray(tokenKeys.idToken, key);
          });
          [...tokenKeys.accessToken].filter((key) => key.includes(homeAccountId)).forEach((key) => {
            this.browserStorage.removeItem(key);
            removeElementFromArray(tokenKeys.accessToken, key);
          });
          [...tokenKeys.refreshToken].filter((key) => key.includes(homeAccountId)).forEach((key) => {
            this.browserStorage.removeItem(key);
            removeElementFromArray(tokenKeys.refreshToken, key);
          });
          this.setTokenKeys(tokenKeys, correlationId, credentialSchema);
        }
        this.browserStorage.removeItem(accountKey);
      });
    }
    /**
     * Gets key value pair mapping homeAccountId to KMSI value
     * @returns
     */
    getKMSIValues() {
      const kmsiMap = {};
      const tokenKeys = this.getTokenKeys().idToken;
      for (const key of tokenKeys) {
        const rawValue = this.browserStorage.getUserData(key);
        if (rawValue) {
          const idToken = JSON.parse(rawValue);
          const claims = AuthToken_exports.extractTokenClaims(idToken.secret, base64Decode, "");
          if (claims) {
            kmsiMap[idToken.homeAccountId] = AuthToken_exports.isKmsi(claims);
          }
        }
      }
      return kmsiMap;
    }
    /**
     * Migrates id tokens from the old schema to the new schema, also migrates associated account object if it doesn't already exist in the new schema
     * @param credentialSchema
     * @param accountSchema
     * @param correlationId
     * @returns
     */
    migrateIdTokens(credentialSchema, accountSchema, correlationId) {
      return __async(this, null, function* () {
        const credentialKeysToMigrate = getTokenKeys(this.clientId, this.browserStorage, credentialSchema);
        if (credentialKeysToMigrate.idToken.length === 0) {
          return;
        }
        const currentCredentialKeys = getTokenKeys(this.clientId, this.browserStorage, CREDENTIAL_SCHEMA_VERSION);
        const currentAccountKeys = getAccountKeys(this.browserStorage);
        const previousAccountKeys = getAccountKeys(this.browserStorage, accountSchema);
        for (const idTokenKey of [...credentialKeysToMigrate.idToken]) {
          this.performanceClient.incrementFields({ oldITCount: 1 }, correlationId);
          const result = yield this.updateOldEntry(idTokenKey, correlationId);
          const oldSchemaData = result.entry;
          if (!oldSchemaData) {
            switch (result.removalReason) {
              case MigrationRemovalReason.TtlExpired:
                this.performanceClient.incrementFields({ ttlExpiredITCount: 1 }, correlationId);
                break;
              case MigrationRemovalReason.DecryptFailed:
                this.performanceClient.incrementFields({ decryptFailedITCount: 1 }, correlationId);
                break;
              case MigrationRemovalReason.Invalid:
                this.performanceClient.incrementFields({ invalidITCount: 1 }, correlationId);
                break;
            }
            removeElementFromArray(credentialKeysToMigrate.idToken, idTokenKey);
            continue;
          }
          const currentAccountKey = currentAccountKeys.find((key) => key.includes(oldSchemaData.homeAccountId));
          const previousAccountKey = previousAccountKeys.find((key) => key.includes(oldSchemaData.homeAccountId));
          let account = null;
          if (currentAccountKey) {
            account = this.getAccount(currentAccountKey, correlationId);
          } else if (previousAccountKey) {
            const rawValue = this.browserStorage.getItem(previousAccountKey);
            const parsedValue = this.validateAndParseJson(rawValue || "");
            account = parsedValue && isEncrypted(parsedValue) ? yield this.browserStorage.decryptData(previousAccountKey, parsedValue, correlationId) : parsedValue;
          }
          if (!account) {
            this.performanceClient.incrementFields({ skipITMigrateCount: 1 }, correlationId);
            continue;
          }
          const claims = AuthToken_exports.extractTokenClaims(oldSchemaData.secret, base64Decode, correlationId);
          const newIdTokenKey = this.generateCredentialKey(oldSchemaData);
          const currentIdToken = this.getIdTokenCredential(newIdTokenKey, correlationId);
          const oldTokenHasSignInState = Object.keys(claims).includes("signin_state");
          const currentTokenHasSignInState = currentIdToken && Object.keys(AuthToken_exports.extractTokenClaims(currentIdToken.secret, base64Decode, correlationId) || {}).includes("signin_state");
          if (!currentIdToken || oldSchemaData.lastUpdatedAt > currentIdToken.lastUpdatedAt && (oldTokenHasSignInState || !currentTokenHasSignInState)) {
            const tenantProfiles = account.tenantProfiles || [];
            const tenantId = getTenantIdFromIdTokenClaims(claims) || account.realm;
            if (tenantId && !tenantProfiles.find((tenantProfile) => {
              return tenantProfile.tenantId === tenantId;
            })) {
              const newTenantProfile = buildTenantProfile(account.homeAccountId, account.localAccountId, tenantId, account.nativeAccountId, claims);
              tenantProfiles.push(newTenantProfile);
            }
            account.tenantProfiles = tenantProfiles;
            const newAccountKey = this.generateAccountKey(AccountEntityUtils_exports.getAccountInfo(account));
            const kmsi = AuthToken_exports.isKmsi(claims);
            yield this.setUserData(newAccountKey, JSON.stringify(account), correlationId, account.lastUpdatedAt, kmsi);
            if (!currentAccountKeys.includes(newAccountKey)) {
              currentAccountKeys.push(newAccountKey);
            }
            yield this.setUserData(newIdTokenKey, JSON.stringify(oldSchemaData), correlationId, oldSchemaData.lastUpdatedAt, kmsi);
            this.performanceClient.incrementFields({ migratedITCount: 1 }, correlationId);
            if (!currentCredentialKeys.idToken.includes(newIdTokenKey)) {
              currentCredentialKeys.idToken.push(newIdTokenKey);
            }
          }
        }
        this.setTokenKeys(credentialKeysToMigrate, correlationId, credentialSchema);
        this.setTokenKeys(currentCredentialKeys, correlationId);
        this.setAccountKeys(currentAccountKeys, correlationId);
      });
    }
    /**
     * Cleans expired old-schema access tokens, retaining valid entries only for older readers.
     * Migration to schema4 deliberately renews access tokens because their original
     * capabilities cannot be recovered safely. Future schema upgrades may migrate
     * access tokens when their changes permit it.
     * @param credentialSchema
     * @param correlationId
     * @returns
     */
    migrateAccessTokens(credentialSchema, correlationId) {
      return __async(this, null, function* () {
        const credentialKeysToMigrate = getTokenKeys(this.clientId, this.browserStorage, credentialSchema);
        if (credentialKeysToMigrate.accessToken.length === 0) {
          return;
        }
        for (const accessTokenKey of [...credentialKeysToMigrate.accessToken]) {
          this.performanceClient.incrementFields({ oldATCount: 1 }, correlationId);
          const result = yield this.updateOldEntry(accessTokenKey, correlationId);
          const oldSchemaData = result.entry;
          if (!oldSchemaData) {
            switch (result.removalReason) {
              case MigrationRemovalReason.TtlExpired:
                this.performanceClient.incrementFields({ ttlExpiredATCount: 1 }, correlationId);
                break;
              case MigrationRemovalReason.DecryptFailed:
                this.performanceClient.incrementFields({ decryptFailedATCount: 1 }, correlationId);
                break;
              case MigrationRemovalReason.Expired:
                this.performanceClient.incrementFields({ expiredATCount: 1 }, correlationId);
                break;
              case MigrationRemovalReason.Invalid:
                this.performanceClient.incrementFields({ invalidATCount: 1 }, correlationId);
                break;
            }
            removeElementFromArray(credentialKeysToMigrate.accessToken, accessTokenKey);
            continue;
          }
          this.performanceClient.incrementFields({ skipATMigrateCount: 1 }, correlationId);
        }
        this.setTokenKeys(credentialKeysToMigrate, correlationId, credentialSchema);
      });
    }
    /**
     * Migrates refresh tokens from old cache schema to current schema
     * @param credentialSchema
     * @param kmsiMap
     * @param correlationId
     * @returns
     */
    migrateRefreshTokens(credentialSchema, kmsiMap, correlationId) {
      return __async(this, null, function* () {
        const credentialKeysToMigrate = getTokenKeys(this.clientId, this.browserStorage, credentialSchema);
        if (credentialKeysToMigrate.refreshToken.length === 0) {
          return;
        }
        const currentCredentialKeys = getTokenKeys(this.clientId, this.browserStorage, CREDENTIAL_SCHEMA_VERSION);
        for (const refreshTokenKey of [
          ...credentialKeysToMigrate.refreshToken
        ]) {
          this.performanceClient.incrementFields({ oldRTCount: 1 }, correlationId);
          const result = yield this.updateOldEntry(refreshTokenKey, correlationId);
          const oldSchemaData = result.entry;
          if (!oldSchemaData) {
            switch (result.removalReason) {
              case MigrationRemovalReason.TtlExpired:
                this.performanceClient.incrementFields({ ttlExpiredRTCount: 1 }, correlationId);
                break;
              case MigrationRemovalReason.DecryptFailed:
                this.performanceClient.incrementFields({ decryptFailedRTCount: 1 }, correlationId);
                break;
              case MigrationRemovalReason.Expired:
                this.performanceClient.incrementFields({ expiredRTCount: 1 }, correlationId);
                break;
              case MigrationRemovalReason.Invalid:
                this.performanceClient.incrementFields({ invalidRTCount: 1 }, correlationId);
                break;
            }
            removeElementFromArray(credentialKeysToMigrate.refreshToken, refreshTokenKey);
            continue;
          }
          if (!(oldSchemaData.homeAccountId in kmsiMap)) {
            this.performanceClient.incrementFields({ skipRTMigrateCount: 1 }, correlationId);
            continue;
          }
          const newKey = this.generateCredentialKey(oldSchemaData);
          const kmsi = kmsiMap[oldSchemaData.homeAccountId];
          if (!currentCredentialKeys.refreshToken.includes(newKey)) {
            yield this.setUserData(newKey, JSON.stringify(oldSchemaData), correlationId, oldSchemaData.lastUpdatedAt, kmsi);
            this.performanceClient.incrementFields({ migratedRTCount: 1 }, correlationId);
            currentCredentialKeys.refreshToken.push(newKey);
          } else {
            const currentToken = this.getRefreshTokenCredential(newKey, correlationId);
            if (!currentToken || oldSchemaData.lastUpdatedAt > currentToken.lastUpdatedAt) {
              yield this.setUserData(newKey, JSON.stringify(oldSchemaData), correlationId, oldSchemaData.lastUpdatedAt, kmsi);
              this.performanceClient.incrementFields({ migratedRTCount: 1 }, correlationId);
            }
          }
        }
        this.setTokenKeys(credentialKeysToMigrate, correlationId, credentialSchema);
        this.setTokenKeys(currentCredentialKeys, correlationId);
      });
    }
    /**
     * Tracks upgrades and downgrades for telemetry and debugging purposes
     */
    trackVersionChanges(correlationId) {
      const previousVersion = this.browserStorage.getItem(VERSION_CACHE_KEY);
      if (previousVersion) {
        this.logger.info(`1wuc87 ${previousVersion}`, correlationId);
        this.performanceClient.addGlobalFields({
          previousLibraryVersion: previousVersion
        });
      }
      if (previousVersion !== version2) {
        this.setItem(VERSION_CACHE_KEY, version2, correlationId);
      }
    }
    /**
     * Parses passed value as JSON object, JSON.parse() will throw an error.
     * @param input
     */
    validateAndParseJson(jsonValue) {
      if (!jsonValue) {
        return null;
      }
      try {
        const parsedJson = JSON.parse(jsonValue);
        return parsedJson && typeof parsedJson === "object" ? parsedJson : null;
      } catch (error) {
        return null;
      }
    }
    /**
     * Helper to setItem in browser storage, with cleanup in case of quota errors
     * @param key
     * @param value
     */
    setItem(key, value, correlationId) {
      const tokenKeysCount = new Array(CREDENTIAL_SCHEMA_VERSION + 1).fill(0);
      const accessTokenKeys = [];
      const maxRetries = 20;
      for (let i = 0; i <= maxRetries; i++) {
        try {
          this.browserStorage.setItem(key, value);
          if (i > 0) {
            for (let schemaVersion = 0; schemaVersion <= CREDENTIAL_SCHEMA_VERSION; schemaVersion++) {
              const startIndex = tokenKeysCount.slice(0, schemaVersion).reduce((sum, count) => sum + count, 0);
              if (startIndex >= i) {
                break;
              }
              const endIndex = i > startIndex + tokenKeysCount[schemaVersion] ? startIndex + tokenKeysCount[schemaVersion] : i;
              if (i > startIndex && tokenKeysCount[schemaVersion] > 0) {
                this.removeAccessTokenKeys(accessTokenKeys.slice(startIndex, endIndex), correlationId, schemaVersion);
              }
            }
          }
          break;
        } catch (e) {
          const cacheError = createCacheError(e);
          if (cacheError.errorCode === CacheErrorCodes_exports.cacheQuotaExceeded && i < maxRetries) {
            if (!accessTokenKeys.length) {
              for (let i2 = 0; i2 <= CREDENTIAL_SCHEMA_VERSION; i2++) {
                if (key === getTokenKeysCacheKey(this.clientId, i2)) {
                  const tokenKeys = JSON.parse(value).accessToken;
                  accessTokenKeys.push(...tokenKeys);
                  tokenKeysCount[i2] = tokenKeys.length;
                } else {
                  const tokenKeys = this.getTokenKeys(i2).accessToken;
                  accessTokenKeys.push(...tokenKeys);
                  tokenKeysCount[i2] = tokenKeys.length;
                }
              }
            }
            if (accessTokenKeys.length <= i) {
              throw cacheError;
            }
            this.removeAccessToken(
              accessTokenKeys[i],
              correlationId,
              false
              // Don't save token keys yet, do it at the end
            );
          } else {
            throw cacheError;
          }
        }
      }
    }
    /**
     * Helper to setUserData in browser storage, with cleanup in case of quota errors
     * @param key
     * @param value
     * @param correlationId
     */
    setUserData(key, value, correlationId, timestamp, kmsi) {
      return __async(this, null, function* () {
        const tokenKeysCount = new Array(CREDENTIAL_SCHEMA_VERSION + 1).fill(0);
        const accessTokenKeys = [];
        const maxRetries = 20;
        for (let i = 0; i <= maxRetries; i++) {
          try {
            yield invokeAsync(this.browserStorage.setUserData.bind(this.browserStorage), PerformanceEvents_exports.SetUserData, this.logger, this.performanceClient, correlationId)(key, value, correlationId, timestamp, kmsi);
            if (i > 0) {
              for (let schemaVersion = 0; schemaVersion <= CREDENTIAL_SCHEMA_VERSION; schemaVersion++) {
                const startIndex = tokenKeysCount.slice(0, schemaVersion).reduce((sum, count) => sum + count, 0);
                if (startIndex >= i) {
                  break;
                }
                const endIndex = i > startIndex + tokenKeysCount[schemaVersion] ? startIndex + tokenKeysCount[schemaVersion] : i;
                if (i > startIndex && tokenKeysCount[schemaVersion] > 0) {
                  this.removeAccessTokenKeys(accessTokenKeys.slice(startIndex, endIndex), correlationId, schemaVersion);
                }
              }
            }
            break;
          } catch (e) {
            const cacheError = createCacheError(e);
            if (cacheError.errorCode === CacheErrorCodes_exports.cacheQuotaExceeded && i < maxRetries) {
              if (!accessTokenKeys.length) {
                for (let i2 = 0; i2 <= CREDENTIAL_SCHEMA_VERSION; i2++) {
                  const tokenKeys = this.getTokenKeys(i2).accessToken;
                  accessTokenKeys.push(...tokenKeys);
                  tokenKeysCount[i2] = tokenKeys.length;
                }
              }
              if (accessTokenKeys.length <= i) {
                throw cacheError;
              }
              yield this.removeAccessTokenAndTokenBindingKey(
                accessTokenKeys[i],
                correlationId,
                void 0,
                false
                // Don't save token keys yet, do it at the end
              );
            } else {
              throw cacheError;
            }
          }
        }
      });
    }
    /**
     * Reads account from cache, deserializes it into an account entity and returns it.
     * If account is not found from the key, returns null and removes key from map.
     * @param accountKey
     * @returns
     */
    getAccount(accountKey, correlationId) {
      this.logger.trace("1lfvm6", correlationId);
      const serializedAccount = this.browserStorage.getUserData(accountKey);
      if (!serializedAccount) {
        this.removeAccountKeyFromMap(accountKey, correlationId);
        return null;
      }
      const parsedAccount = this.validateAndParseJson(serializedAccount);
      if (!parsedAccount || !AccountEntityUtils_exports.isAccountEntity(parsedAccount)) {
        return null;
      }
      const account = CacheManager.toObject({}, parsedAccount);
      this.performanceClient.addFields({
        accountCachedBy: apiIdToName(account.cachedByApiId)
      }, correlationId);
      return account;
    }
    /**
     * set account entity in the platform cache
     * @param account
     */
    setAccount(account, correlationId, kmsi, apiId) {
      return __async(this, null, function* () {
        this.logger.trace("1bz3wr", correlationId);
        const key = this.generateAccountKey(AccountEntityUtils_exports.getAccountInfo(account));
        const timestamp = Date.now().toString();
        account.lastUpdatedAt = timestamp;
        account.cachedByApiId = apiId;
        yield this.setUserData(key, JSON.stringify(account), correlationId, timestamp, kmsi);
        this.addAccountKeyToMap(key, correlationId);
        this.performanceClient.addFields({ kmsi }, correlationId);
      });
    }
    setAccountKeys(accountKeys, correlationId, schemaVersion = ACCOUNT_SCHEMA_VERSION) {
      if (accountKeys.length === 0) {
        this.removeItem(getAccountKeysCacheKey(schemaVersion));
      } else {
        this.setItem(getAccountKeysCacheKey(schemaVersion), JSON.stringify(accountKeys), correlationId);
      }
    }
    /**
     * Returns the array of account keys currently cached
     * @returns
     */
    getAccountKeys() {
      return getAccountKeys(this.browserStorage);
    }
    /**
     * Add a new account to the key map
     * @param key
     */
    addAccountKeyToMap(key, correlationId) {
      this.logger.trace("0rb85k", correlationId);
      this.logger.tracePii(`1l9bdo ${key}`, correlationId);
      const accountKeys = this.getAccountKeys();
      if (accountKeys.indexOf(key) === -1) {
        accountKeys.push(key);
        this.setItem(getAccountKeysCacheKey(), JSON.stringify(accountKeys), correlationId);
        this.logger.verbose("0xia39", correlationId);
        return true;
      } else {
        this.logger.verbose("0161kk", correlationId);
        return false;
      }
    }
    /**
     * Remove an account from the key map
     * @param key
     */
    removeAccountKeyFromMap(key, correlationId) {
      this.logger.trace("1jpigu", correlationId);
      this.logger.tracePii(`1xzspl ${key}`, correlationId);
      const accountKeys = this.getAccountKeys();
      const removalIndex = accountKeys.indexOf(key);
      if (removalIndex > -1) {
        accountKeys.splice(removalIndex, 1);
        this.setAccountKeys(accountKeys, correlationId);
      } else {
        this.logger.trace("1dytu2", correlationId);
      }
    }
    /**
     * Extends inherited removeAccount function to include removal of the account key from the map
     * @param key
     */
    removeAccount(account, correlationId) {
      const activeAccount = this.getActiveAccount(correlationId);
      if ((activeAccount == null ? void 0 : activeAccount.homeAccountId) === account.homeAccountId && (activeAccount == null ? void 0 : activeAccount.environment) === account.environment) {
        this.setActiveAccount(null, correlationId);
      }
      super.removeAccount(account, correlationId);
      this.removeAccountKeyFromMap(this.generateAccountKey(account), correlationId);
      this.browserStorage.getKeys().forEach((key) => {
        if (key.includes(account.homeAccountId) && key.includes(account.environment)) {
          this.browserStorage.removeItem(key);
        }
      });
    }
    /**
     * Removes given idToken from the cache and from the key map
     * @param key
     */
    removeIdToken(key, correlationId) {
      super.removeIdToken(key, correlationId);
      const tokenKeys = this.getTokenKeys();
      const idRemoval = tokenKeys.idToken.indexOf(key);
      if (idRemoval > -1) {
        this.logger.info("05udv9", correlationId);
        tokenKeys.idToken.splice(idRemoval, 1);
        this.setTokenKeys(tokenKeys, correlationId);
      }
    }
    /**
     * Removes given accessToken from the cache and from the key map
     * @param key
     */
    removeAccessToken(key, correlationId, updateTokenKeys = true) {
      super.removeAccessToken(key, correlationId);
      updateTokenKeys && this.removeAccessTokenKeys([key], correlationId);
    }
    /**
     * Removes an access token and awaits token-binding key cleanup.
     */
    removeAccessTokenAndTokenBindingKey(key, correlationId, preservedKeyId, updateTokenKeys = true) {
      return __async(this, null, function* () {
        yield __superGet(_BrowserCacheManager.prototype, this, "removeAccessTokenAndTokenBindingKey").call(this, key, correlationId, preservedKeyId);
        updateTokenKeys && this.removeAccessTokenKeys([key], correlationId);
      });
    }
    /**
     * Remove access token key from the key map
     * @param key
     * @param correlationId
     * @param tokenKeys
     */
    removeAccessTokenKeys(keys, correlationId, schemaVersion = CREDENTIAL_SCHEMA_VERSION) {
      this.logger.trace("17o18n", correlationId);
      const tokenKeys = this.getTokenKeys(schemaVersion);
      let keysRemoved = 0;
      keys.forEach((key) => {
        const accessRemoval = tokenKeys.accessToken.indexOf(key);
        if (accessRemoval > -1) {
          tokenKeys.accessToken.splice(accessRemoval, 1);
          keysRemoved++;
        }
      });
      if (keysRemoved > 0) {
        this.logger.info(`15i5d5 ${keysRemoved}`, correlationId);
        this.setTokenKeys(tokenKeys, correlationId, schemaVersion);
        return;
      }
    }
    /**
     * Removes given refreshToken from the cache and from the key map
     * @param key
     */
    removeRefreshToken(key, correlationId) {
      super.removeRefreshToken(key, correlationId);
      const tokenKeys = this.getTokenKeys();
      const refreshRemoval = tokenKeys.refreshToken.indexOf(key);
      if (refreshRemoval > -1) {
        this.logger.info("1f4fq3", correlationId);
        tokenKeys.refreshToken.splice(refreshRemoval, 1);
        this.setTokenKeys(tokenKeys, correlationId);
      }
    }
    /**
     * Gets the keys for the cached tokens associated with this clientId
     * @returns
     */
    getTokenKeys(schemaVersion = CREDENTIAL_SCHEMA_VERSION) {
      return getTokenKeys(this.clientId, this.browserStorage, schemaVersion);
    }
    /**
     * Sets the token keys in the cache
     * @param tokenKeys
     * @param correlationId
     * @returns
     */
    setTokenKeys(tokenKeys, correlationId, schemaVersion = CREDENTIAL_SCHEMA_VERSION) {
      if (tokenKeys.idToken.length === 0 && tokenKeys.accessToken.length === 0 && tokenKeys.refreshToken.length === 0) {
        this.removeItem(getTokenKeysCacheKey(this.clientId, schemaVersion));
        return;
      } else {
        this.setItem(getTokenKeysCacheKey(this.clientId, schemaVersion), JSON.stringify(tokenKeys), correlationId);
      }
    }
    /**
     * generates idToken entity from a string
     * @param idTokenKey
     */
    getIdTokenCredential(idTokenKey, correlationId) {
      const value = this.browserStorage.getUserData(idTokenKey);
      if (!value) {
        this.logger.trace("1jukz6", correlationId);
        this.removeIdToken(idTokenKey, correlationId);
        return null;
      }
      const parsedIdToken = this.validateAndParseJson(value);
      if (!parsedIdToken || !CacheHelpers_exports.isIdTokenEntity(parsedIdToken)) {
        this.logger.trace("1jukz6", correlationId);
        return null;
      }
      this.logger.trace("01ju66", correlationId);
      return parsedIdToken;
    }
    /**
     * set IdToken credential to the platform cache
     * @param idToken
     */
    setIdTokenCredential(idToken, correlationId, kmsi) {
      return __async(this, null, function* () {
        this.logger.trace("13hjll", correlationId);
        const idTokenKey = this.generateCredentialKey(idToken);
        const timestamp = Date.now().toString();
        idToken.lastUpdatedAt = timestamp;
        yield this.setUserData(idTokenKey, JSON.stringify(idToken), correlationId, timestamp, kmsi);
        const tokenKeys = this.getTokenKeys();
        if (tokenKeys.idToken.indexOf(idTokenKey) === -1) {
          this.logger.info("07jy92", correlationId);
          tokenKeys.idToken.push(idTokenKey);
          this.setTokenKeys(tokenKeys, correlationId);
        }
      });
    }
    /**
     * generates accessToken entity from a string
     * @param key
     */
    getAccessTokenCredential(accessTokenKey, correlationId) {
      const value = this.browserStorage.getUserData(accessTokenKey);
      if (!value) {
        this.logger.trace("0bqvx8", correlationId);
        this.removeAccessTokenKeys([accessTokenKey], correlationId);
        return null;
      }
      const parsedAccessToken = this.validateAndParseJson(value);
      if (!parsedAccessToken || !CacheHelpers_exports.isAccessTokenEntity(parsedAccessToken)) {
        this.logger.trace("0bqvx8", correlationId);
        return null;
      }
      this.logger.trace("1o81rl", correlationId);
      return parsedAccessToken;
    }
    /** Includes effective capabilities only in browser access-token partitions. */
    getAccessTokenCacheKeyComponents(request) {
      return CacheHelpers_exports.getAccessTokenCacheKeyComponents(request);
    }
    /** Browser caches can reuse tokens for capability-only claims. */
    hasAdditionalClaims(request) {
      return ClaimsUtils_exports.hasAdditionalClaims(request.claims, request.correlationId);
    }
    /** Keeps non-browser NAA memory keys independent of cryptographic APIs. */
    getCacheKeySuffix(components) {
      return __async(this, null, function* () {
        var _a;
        if (this.browserStorage instanceof MemoryStorage && (this.cryptoImpl === DEFAULT_CRYPTO_IMPLEMENTATION || typeof window === "undefined" || !((_a = window.crypto) == null ? void 0 : _a.subtle) || typeof TextEncoder === "undefined")) {
          return JSON.stringify(components).split("").map((character) => character.charCodeAt(0).toString(16).padStart(4, "0")).join("");
        }
        return __superGet(_BrowserCacheManager.prototype, this, "getCacheKeySuffix").call(this, components);
      });
    }
    /**
     * Set accessToken credential to the platform cache
     * @param accessToken - the access token entity to cache
     */
    setAccessTokenCredential(accessToken, correlationId, kmsi, additionalCacheKeyHash) {
      return __async(this, null, function* () {
        this.logger.trace("1pondb", correlationId);
        const accessTokenKey = this.generateCredentialKey(accessToken, additionalCacheKeyHash);
        const timestamp = Date.now().toString();
        accessToken.lastUpdatedAt = timestamp;
        yield this.setUserData(accessTokenKey, JSON.stringify(accessToken), correlationId, timestamp, kmsi);
        const tokenKeys = this.getTokenKeys();
        const index = tokenKeys.accessToken.indexOf(accessTokenKey);
        if (index !== -1) {
          tokenKeys.accessToken.splice(index, 1);
        }
        this.logger.trace(`1onhey ${index === -1 ? "added to" : "updated in"}`, correlationId);
        tokenKeys.accessToken.push(accessTokenKey);
        this.setTokenKeys(tokenKeys, correlationId);
      });
    }
    /**
     * generates refreshToken entity from a string
     * @param refreshTokenKey
     */
    getRefreshTokenCredential(refreshTokenKey, correlationId) {
      const value = this.browserStorage.getUserData(refreshTokenKey);
      if (!value) {
        this.logger.trace("0jlizt", correlationId);
        this.removeRefreshToken(refreshTokenKey, correlationId);
        return null;
      }
      const parsedRefreshToken = this.validateAndParseJson(value);
      if (!parsedRefreshToken || !CacheHelpers_exports.isRefreshTokenEntity(parsedRefreshToken)) {
        this.logger.trace("0jlizt", correlationId);
        return null;
      }
      this.logger.trace("0nokxi", correlationId);
      return parsedRefreshToken;
    }
    /**
     * set refreshToken credential to the platform cache
     * @param refreshToken
     */
    setRefreshTokenCredential(refreshToken, correlationId, kmsi) {
      return __async(this, null, function* () {
        this.logger.trace("0tcg8d", correlationId);
        const refreshTokenKey = this.generateCredentialKey(refreshToken);
        const timestamp = Date.now().toString();
        refreshToken.lastUpdatedAt = timestamp;
        yield this.setUserData(refreshTokenKey, JSON.stringify(refreshToken), correlationId, timestamp, kmsi);
        const tokenKeys = this.getTokenKeys();
        if (tokenKeys.refreshToken.indexOf(refreshTokenKey) === -1) {
          this.logger.info("0eckjs", correlationId);
          tokenKeys.refreshToken.push(refreshTokenKey);
          this.setTokenKeys(tokenKeys, correlationId);
        }
      });
    }
    /**
     * fetch appMetadata entity from the platform cache
     * @param appMetadataKey
     * @param correlationId
     */
    getAppMetadata(appMetadataKey, correlationId) {
      const value = this.browserStorage.getItem(appMetadataKey);
      if (!value) {
        this.logger.trace("1q101h", correlationId);
        return null;
      }
      const parsedMetadata = this.validateAndParseJson(value);
      if (!parsedMetadata || !CacheHelpers_exports.isAppMetadataEntity(appMetadataKey, parsedMetadata)) {
        this.logger.trace("1q101h", correlationId);
        return null;
      }
      this.logger.trace("19pvg2", correlationId);
      return parsedMetadata;
    }
    /**
     * set appMetadata entity to the platform cache
     * @param appMetadata
     * @param correlationId
     */
    setAppMetadata(appMetadata, correlationId) {
      this.logger.trace("0cyma6", correlationId);
      const appMetadataKey = CacheHelpers_exports.generateAppMetadataKey(appMetadata);
      this.setItem(appMetadataKey, JSON.stringify(appMetadata), correlationId);
    }
    /**
     * fetch server telemetry entity from the platform cache
     * @param serverTelemetryKey
     * @param correlationId
     */
    getServerTelemetry(serverTelemetryKey, correlationId) {
      const value = this.browserStorage.getItem(serverTelemetryKey);
      if (!value) {
        this.logger.trace("0jk19c", correlationId);
        return null;
      }
      const parsedEntity = this.validateAndParseJson(value);
      if (!parsedEntity || !CacheHelpers_exports.isServerTelemetryEntity(serverTelemetryKey, parsedEntity)) {
        this.logger.trace("0jk19c", correlationId);
        return null;
      }
      this.logger.trace("12jguk", correlationId);
      return parsedEntity;
    }
    /**
     * set server telemetry entity to the platform cache
     * @param serverTelemetryKey
     * @param serverTelemetry
     */
    setServerTelemetry(serverTelemetryKey, serverTelemetry, correlationId) {
      this.logger.trace("1poh61", correlationId);
      this.setItem(serverTelemetryKey, JSON.stringify(serverTelemetry), correlationId);
    }
    /**
     *
     */
    getAuthorityMetadata(key, correlationId) {
      const value = this.internalStorage.getItem(key);
      if (!value) {
        this.logger.trace("1r39oe", correlationId);
        return null;
      }
      const parsedMetadata = this.validateAndParseJson(value);
      if (parsedMetadata && CacheHelpers_exports.isAuthorityMetadataEntity(key, parsedMetadata)) {
        this.logger.trace("1ohvk3", correlationId);
        return parsedMetadata;
      }
      return null;
    }
    /**
     *
     */
    getAuthorityMetadataKeys() {
      const allKeys = this.internalStorage.getKeys();
      return allKeys.filter((key) => {
        return this.isAuthorityMetadata(key);
      });
    }
    /**
     * Sets wrapper metadata in memory
     * @param wrapperSKU
     * @param wrapperVersion
     */
    setWrapperMetadata(wrapperSKU, wrapperVersion) {
      this.internalStorage.setItem(InMemoryCacheKeys.WRAPPER_SKU, wrapperSKU);
      this.internalStorage.setItem(InMemoryCacheKeys.WRAPPER_VER, wrapperVersion);
    }
    /**
     * Returns wrapper metadata from in-memory storage
     */
    getWrapperMetadata() {
      const sku = this.internalStorage.getItem(InMemoryCacheKeys.WRAPPER_SKU) || "";
      const version3 = this.internalStorage.getItem(InMemoryCacheKeys.WRAPPER_VER) || "";
      return [sku, version3];
    }
    /**
     * Stores a validated resource-server DPoP nonce in PCA-local memory.
     * @internal
     */
    setDpopNonce(resourceRequestUri, dpopNonce, correlationId = "") {
      const resourceServer = canonicalizeDpopResourceServer(resourceRequestUri, correlationId);
      const validatedNonce = validateDpopNonce(dpopNonce, correlationId);
      this.dpopNonces.delete(resourceServer);
      this.dpopNonces.set(resourceServer, validatedNonce);
      if (this.dpopNonces.size > MAX_RESOURCE_SERVER_NONCES) {
        const oldestResourceServer = this.dpopNonces.keys().next().value;
        if (oldestResourceServer) {
          this.dpopNonces.delete(oldestResourceServer);
        }
        this.performanceClient.incrementFields({ "ext.dpopNonceCacheEvictionCount": 1 }, correlationId);
      }
    }
    /**
     * Reads the current resource-server DPoP nonce from PCA-local memory.
     * This optional structural capability is consumed by msal-common without
     * adding methods to the CacheManager abstraction.
     * @internal
     */
    getDpopNonce(resourceRequestUri, correlationId = "") {
      return this.dpopNonces.get(canonicalizeDpopResourceServer(resourceRequestUri, correlationId));
    }
    /**
     * Clears all PCA-local DPoP nonce state.
     * @internal
     */
    clearDpopNonces() {
      this.dpopNonces.clear();
    }
    /**
     *
     * @param key
     * @param entity
     * @param correlationId
     */
    setAuthorityMetadata(key, entity, correlationId) {
      this.logger.trace("07w8n2", correlationId);
      this.internalStorage.setItem(key, JSON.stringify(entity));
    }
    /**
     * Gets the active account
     */
    getActiveAccount(correlationId) {
      const activeAccountKeyFilters = this.generateCacheKey(Constants_exports.PersistentCacheKeys.ACTIVE_ACCOUNT_FILTERS);
      const activeAccountValueFilters = this.browserStorage.getItem(activeAccountKeyFilters);
      if (!activeAccountValueFilters) {
        this.logger.trace("08gw0e", correlationId);
        return null;
      }
      const activeAccountValueObj = this.validateAndParseJson(activeAccountValueFilters);
      if (activeAccountValueObj) {
        this.logger.trace("1t3ch7", correlationId);
        return this.getAccountInfoFilteredBy({
          homeAccountId: activeAccountValueObj.homeAccountId,
          localAccountId: activeAccountValueObj.localAccountId,
          tenantId: activeAccountValueObj.tenantId
        }, correlationId);
      }
      this.logger.trace("0me1up", correlationId);
      return null;
    }
    /**
     * Sets the active account's localAccountId in cache
     * @param account
     */
    setActiveAccount(account, correlationId) {
      const activeAccountKey = this.generateCacheKey(Constants_exports.PersistentCacheKeys.ACTIVE_ACCOUNT_FILTERS);
      if (account) {
        this.logger.verbose("0rsj80", correlationId);
        const activeAccountValue = {
          homeAccountId: account.homeAccountId,
          localAccountId: account.localAccountId,
          tenantId: account.tenantId
        };
        this.setItem(activeAccountKey, JSON.stringify(activeAccountValue), correlationId);
      } else {
        this.logger.verbose("1bp5z5", correlationId);
        this.browserStorage.removeItem(activeAccountKey);
      }
      this.eventHandler.emitEvent(EventType.ACTIVE_ACCOUNT_CHANGED, correlationId);
    }
    /**
     * fetch throttling entity from the platform cache
     * @param throttlingCacheKey
     * @param correlationId
     */
    getThrottlingCache(throttlingCacheKey, correlationId) {
      const value = this.browserStorage.getItem(throttlingCacheKey);
      if (!value) {
        this.logger.trace("1h4wa6", correlationId);
        return null;
      }
      const parsedThrottlingCache = this.validateAndParseJson(value);
      if (!parsedThrottlingCache || !CacheHelpers_exports.isThrottlingEntity(throttlingCacheKey, parsedThrottlingCache)) {
        this.logger.trace("1h4wa6", correlationId);
        return null;
      }
      this.logger.trace("0of6n8", correlationId);
      return parsedThrottlingCache;
    }
    /**
     * set throttling entity to the platform cache
     * @param throttlingCacheKey
     * @param throttlingCache
     */
    setThrottlingCache(throttlingCacheKey, throttlingCache, correlationId) {
      this.logger.trace("0wfgh6", correlationId);
      this.setItem(throttlingCacheKey, JSON.stringify(throttlingCache), correlationId);
    }
    /**
     * Gets cache item with given key.
     * @param cacheKey
     * @param correlationId
     * @param generateKey
     */
    getTemporaryCache(cacheKey, correlationId, generateKey) {
      this.logger.trace("1ordf8", correlationId);
      const key = generateKey ? this.generateCacheKey(cacheKey) : cacheKey;
      return this.temporaryCacheStorage.getItem(key);
    }
    /**
     * Sets the cache item with the key and value given.
     * @param key
     * @param value
     */
    setTemporaryCache(cacheKey, value, generateKey) {
      const key = generateKey ? this.generateCacheKey(cacheKey) : cacheKey;
      this.temporaryCacheStorage.setItem(key, value);
    }
    /**
     * Removes the cache item with the given key.
     * @param key
     */
    removeItem(key) {
      this.browserStorage.removeItem(key);
    }
    /**
     * Removes the temporary cache item with the given key.
     * @param key
     */
    removeTemporaryItem(key) {
      this.temporaryCacheStorage.removeItem(key);
    }
    /**
     * Gets all keys in window.
     */
    getKeys() {
      return this.browserStorage.getKeys();
    }
    /**
     * Clears all cache entries created by MSAL.
     */
    clear(correlationId) {
      this.removeAllAccounts(correlationId);
      this.removeAppMetadata(correlationId);
      this.temporaryCacheStorage.getKeys().forEach((cacheKey) => {
        if (cacheKey.indexOf(PREFIX) !== -1 || cacheKey.indexOf(this.clientId) !== -1) {
          this.removeTemporaryItem(cacheKey);
        }
      });
      this.browserStorage.getKeys().forEach((cacheKey) => {
        if (cacheKey.indexOf(PREFIX) !== -1 || cacheKey.indexOf(this.clientId) !== -1) {
          this.browserStorage.removeItem(cacheKey);
        }
      });
      this.internalStorage.clear();
      this.dpopNonces.clear();
    }
    /**
     * Prepend msal.<client-id> to each key
     * @param key
     * @param addInstanceId
     */
    generateCacheKey(key) {
      if (StringUtils.startsWith(key, PREFIX)) {
        return key;
      }
      return `${PREFIX}.${this.clientId}.${key}`;
    }
    /**
     * Generate Credential Key. All changes to the key REQUIRE a schema version update.
     * Cache Key: msal.<schema_version>|<home_account_id>|<environment>|<credential_type>|<client_id or familyId>|<realm>|<scopes>|<scheme>|<additional_cache_key_components_hash>
     *
     * @param credentialEntity
     * @param hash - optional precomputed hash of additionalCacheKeyComponents
     * @returns
     */
    generateCredentialKey(credential, additionalCacheKeyHash) {
      const familyId = credential.credentialType === Constants_exports.CredentialType.REFRESH_TOKEN && credential.familyId || credential.clientId;
      const scheme = credential.tokenType && credential.tokenType.toLowerCase() !== Constants_exports.AuthenticationScheme.BEARER.toLowerCase() ? credential.tokenType.toLowerCase() : "";
      const credentialKey = [
        `${PREFIX}.${CREDENTIAL_SCHEMA_VERSION}`,
        credential.homeAccountId,
        credential.environment,
        credential.credentialType,
        familyId,
        credential.realm || "",
        credential.target || "",
        scheme
      ];
      if (credential.additionalCacheKeyComponents && Object.keys(credential.additionalCacheKeyComponents).length > 0 && additionalCacheKeyHash) {
        credentialKey.push(additionalCacheKeyHash);
      }
      return credentialKey.join(CACHE_KEY_SEPARATOR2).toLowerCase();
    }
    /**
     * Cache Key: msal.<schema_version>.<home_account_id>.<environment>.<tenant_id>
     * @param account
     * @returns
     */
    generateAccountKey(account) {
      const homeTenantId = account.homeAccountId.split(".")[1];
      const accountKey = [
        `${PREFIX}.${ACCOUNT_SCHEMA_VERSION}`,
        account.homeAccountId,
        account.environment,
        homeTenantId || account.tenantId || ""
      ];
      return accountKey.join(CACHE_KEY_SEPARATOR2).toLowerCase();
    }
    /**
     * Reset all temporary cache items
     * @param correlationId
     */
    resetRequestCache(correlationId) {
      this.logger.trace("0h0ynu", correlationId);
      this.removeTemporaryItem(this.generateCacheKey(TemporaryCacheKeys.REQUEST_PARAMS));
      this.removeTemporaryItem(this.generateCacheKey(TemporaryCacheKeys.VERIFIER));
      this.removeTemporaryItem(this.generateCacheKey(TemporaryCacheKeys.ORIGIN_URI));
      this.removeTemporaryItem(this.generateCacheKey(TemporaryCacheKeys.URL_HASH));
      this.removeTemporaryItem(this.generateCacheKey(TemporaryCacheKeys.NATIVE_REQUEST));
      this.setInteractionInProgress(false, void 0);
    }
    cacheAuthorizeRequest(authCodeRequest, correlationId, codeVerifier) {
      this.logger.trace("1tzef5", correlationId);
      const encodedValue = base64Encode(JSON.stringify(authCodeRequest));
      this.setTemporaryCache(TemporaryCacheKeys.REQUEST_PARAMS, encodedValue, true);
      if (codeVerifier) {
        const encodedVerifier = base64Encode(codeVerifier);
        this.setTemporaryCache(TemporaryCacheKeys.VERIFIER, encodedVerifier, true);
      }
    }
    /**
     * Gets the token exchange parameters from the cache. Throws an error if nothing is found.
     * @param correlationId
     */
    getCachedRequest(correlationId) {
      this.logger.trace("0uen20", correlationId);
      const encodedTokenRequest = this.getTemporaryCache(TemporaryCacheKeys.REQUEST_PARAMS, correlationId, true);
      if (!encodedTokenRequest) {
        throw createBrowserAuthError(noTokenRequestCacheError, "");
      }
      const encodedVerifier = this.getTemporaryCache(TemporaryCacheKeys.VERIFIER, correlationId, true);
      let parsedRequest;
      let verifier = "";
      try {
        parsedRequest = JSON.parse(base64Decode(encodedTokenRequest));
        if (encodedVerifier) {
          verifier = base64Decode(encodedVerifier);
        }
      } catch (e) {
        this.logger.error("023ixj", correlationId);
        throw createBrowserAuthError(unableToParseTokenRequestCacheError, "");
      }
      return [parsedRequest, verifier];
    }
    /**
     * Gets cached native request for redirect flows
     * @param correlationId
     */
    getCachedNativeRequest() {
      this.logger.trace("1yxcdm", "");
      const cachedRequest = this.getTemporaryCache(TemporaryCacheKeys.NATIVE_REQUEST, "", true);
      if (!cachedRequest) {
        this.logger.trace("0mnxd4", "");
        return null;
      }
      const parsedRequest = this.validateAndParseJson(cachedRequest);
      if (!parsedRequest) {
        this.logger.error("0rrkip", "");
        return null;
      }
      return parsedRequest;
    }
    isInteractionInProgress(matchClientId) {
      var _a;
      const clientId = (_a = this.getInteractionInProgress()) == null ? void 0 : _a.clientId;
      if (matchClientId) {
        return clientId === this.clientId;
      } else {
        return !!clientId;
      }
    }
    getInteractionInProgress() {
      const key = `${PREFIX}.${TemporaryCacheKeys.INTERACTION_STATUS_KEY}`;
      const value = this.getTemporaryCache(key, "", false);
      try {
        return value ? JSON.parse(value) : null;
      } catch (e) {
        this.logger.error("0jjyys", "");
        this.removeTemporaryItem(key);
        this.resetRequestCache("");
        clearHash(window);
        return null;
      }
    }
    setInteractionInProgress(inProgress, type = INTERACTION_TYPE.SIGNIN, allowOverride = false, correlationId = "") {
      var _a;
      const key = `${PREFIX}.${TemporaryCacheKeys.INTERACTION_STATUS_KEY}`;
      if (inProgress) {
        const existingInteraction = this.getInteractionInProgress();
        if (existingInteraction) {
          if (allowOverride) {
            this.logger.warning(`1pmscr ${existingInteraction.clientId} ${existingInteraction.type}`, correlationId);
            cancelPendingBridgeResponse(this.logger, correlationId);
            this.removeTemporaryItem(key);
          } else {
            throw createBrowserAuthError(interactionInProgress, "");
          }
        }
        this.setTemporaryCache(key, JSON.stringify({ clientId: this.clientId, type }), false);
      } else if (!inProgress && ((_a = this.getInteractionInProgress()) == null ? void 0 : _a.clientId) === this.clientId) {
        this.removeTemporaryItem(key);
      }
    }
    /**
     * Builds credential entities from AuthenticationResult object and saves the resulting credentials to the cache
     * @param result
     * @param request
     */
    hydrateCache(result, request) {
      return __async(this, null, function* () {
        const idTokenEntity = CacheHelpers_exports.createIdTokenEntity(result.account.homeAccountId, result.account.environment, result.idToken, this.clientId, result.tenantId);
        const accessTokenEntity = CacheHelpers_exports.createAccessTokenEntity(
          result.account.homeAccountId,
          result.account.environment,
          result.accessToken,
          this.clientId,
          result.tenantId,
          result.scopes.join(" "),
          // Access token expiresOn stored in seconds, converting from AuthenticationResult expiresOn stored as Date
          result.expiresOn ? TimeUtils_exports.toSecondsFromDate(result.expiresOn) : 0,
          result.extExpiresOn ? TimeUtils_exports.toSecondsFromDate(result.extExpiresOn) : 0,
          base64Decode,
          request.correlationId || "",
          void 0,
          // refreshOn
          result.tokenType,
          void 0,
          // userAssertionHash
          request.sshKid,
          CacheHelpers_exports.getAccessTokenCacheKeyComponents(__spreadProps(__spreadValues({}, request), {
            correlationId: request.correlationId || result.correlationId
          }))
        );
        if (request.resource) {
          accessTokenEntity.resource = request.resource;
        }
        const cacheRecord = {
          idToken: idTokenEntity,
          accessToken: accessTokenEntity
        };
        return this.saveCacheRecord(cacheRecord, result.correlationId, AuthToken_exports.isKmsi(AuthToken_exports.extractTokenClaims(result.idToken, base64Decode, result.correlationId)), ApiId.hydrateCache);
      });
    }
    /**
     * saves a cache record
     * @param cacheRecord {CacheRecord}
     * @param storeInCache {?StoreInCache}
     * @param correlationId {?string} correlation id
     */
    saveCacheRecord(cacheRecord, correlationId, kmsi, apiId, storeInCache) {
      return __async(this, null, function* () {
        try {
          yield __superGet(_BrowserCacheManager.prototype, this, "saveCacheRecord").call(this, cacheRecord, correlationId, kmsi, apiId, storeInCache);
        } catch (e) {
          if (e instanceof CacheError && this.performanceClient && correlationId) {
            try {
              const tokenKeys = this.getTokenKeys();
              this.performanceClient.addFields({
                cacheRtCount: tokenKeys.refreshToken.length,
                cacheIdCount: tokenKeys.idToken.length,
                cacheAtCount: tokenKeys.accessToken.length
              }, correlationId);
            } catch (e2) {
            }
          }
          throw e;
        }
      });
    }
  };
  function getStorageImplementation(clientId, cacheLocation, logger, performanceClient) {
    try {
      switch (cacheLocation) {
        case BrowserCacheLocation.LocalStorage:
          return new LocalStorage(clientId, logger, performanceClient);
        case BrowserCacheLocation.SessionStorage:
          return new SessionStorage();
        case BrowserCacheLocation.MemoryStorage:
        default:
          break;
      }
    } catch (e) {
      logger.error(e, "");
    }
    return new MemoryStorage();
  }
  var DEFAULT_BROWSER_CACHE_MANAGER = (clientId, logger, performanceClient, eventHandler, staticAuthorityOptions, tokenBindingKeyManager = DEFAULT_TOKEN_BINDING_KEY_MANAGER) => {
    const cacheOptions = {
      cacheLocation: BrowserCacheLocation.MemoryStorage,
      cacheRetentionDays: 5
    };
    return new BrowserCacheManager(clientId, cacheOptions, DEFAULT_CRYPTO_IMPLEMENTATION, logger, performanceClient, eventHandler, staticAuthorityOptions, tokenBindingKeyManager);
  };

  // node_modules/@azure/msal-browser/dist/cache/AccountManager.mjs
  function getAllAccounts(logger, browserStorage, isInBrowser, correlationId, accountFilter) {
    logger.verbose("1yd030", correlationId);
    return isInBrowser ? browserStorage.getAllAccounts(accountFilter, correlationId) : [];
  }
  function getAccount(accountFilter, logger, browserStorage, correlationId) {
    logger.trace("0u7b90", correlationId);
    const account = browserStorage.getAccountInfoFilteredBy(accountFilter, correlationId);
    if (account) {
      logger.verbose("0btgll", correlationId);
      return account;
    } else {
      logger.verbose("0ltaj5", correlationId);
      return null;
    }
  }
  function setActiveAccount(account, browserStorage, correlationId) {
    browserStorage.setActiveAccount(account, correlationId);
  }
  function getActiveAccount(browserStorage, correlationId) {
    return browserStorage.getActiveAccount(correlationId);
  }

  // node_modules/@azure/msal-browser/dist/utils/PopupMonitor.mjs
  var POPUP_POLL_INTERVAL_MS = 30;
  var activePopupPoller;
  function cancelPendingPopupPollingResponse(logger) {
    if (activePopupPoller) {
      logger.verbose("0g9n3p", activePopupPoller.correlationId);
      activePopupPoller.cancel();
    }
  }
  function monitorPopupForHash(popupWindow, popupWindowParent, responseMode, logger, unloadWindow, correlationId) {
    return __async(this, null, function* () {
      let poller;
      return new Promise((resolve, reject) => {
        logger.verbose("0cp91u", correlationId);
        const intervalId = window.setInterval(() => {
          if (popupWindow.closed) {
            logger.error("0n69wb", correlationId);
            window.clearInterval(intervalId);
            reject(new BrowserAuthError(userCancelled, correlationId));
            return;
          }
          let href = "";
          try {
            href = popupWindow.location.href;
          } catch (e) {
          }
          if (!href || href === "about:blank") {
            return;
          }
          window.clearInterval(intervalId);
          let responseString;
          if (responseMode === Constants_exports.ResponseMode.QUERY) {
            responseString = popupWindow.location.search;
          } else {
            responseString = popupWindow.location.hash;
          }
          logger.verbose("0po9er", correlationId);
          resolve(responseString);
        }, POPUP_POLL_INTERVAL_MS);
        poller = {
          correlationId,
          cancel: () => {
            window.clearInterval(intervalId);
            if (activePopupPoller === poller) {
              activePopupPoller = void 0;
            }
            reject(new BrowserAuthError(interactionInProgressCancelled, correlationId));
          }
        };
        activePopupPoller = poller;
      }).finally(() => {
        if (poller && activePopupPoller === poller) {
          activePopupPoller = void 0;
        }
        cleanPopup(popupWindow, popupWindowParent, unloadWindow);
      });
    });
  }
  function cleanPopup(popupWindow, popupWindowParent, unloadWindow) {
    if (!popupWindow.closed) {
      try {
        clearAuthResponseFromUrl(popupWindow);
      } catch (e) {
      }
    }
    popupWindow.close();
    popupWindowParent.removeEventListener("beforeunload", unloadWindow);
  }

  // node_modules/@azure/msal-browser/dist/event/EventHandler.mjs
  var BROADCAST_CHANNEL_NAME2 = "msal.broadcast.event";
  var EventHandler = class {
    constructor(logger) {
      this.eventCallbacks = /* @__PURE__ */ new Map();
      this.logger = logger || new Logger({}, name2, version2);
      if (typeof BroadcastChannel !== "undefined") {
        this.broadcastChannel = new BroadcastChannel(BROADCAST_CHANNEL_NAME2);
      }
      this.invokeCrossTabCallbacks = this.invokeCrossTabCallbacks.bind(this);
    }
    /**
     * Adds event callbacks to array
     * @param callback - callback to be invoked when an event is raised
     * @param eventTypes - list of events that this callback will be invoked for, if not provided callback will be invoked for all events
     * @param callbackId - Identifier for the callback, used to locate and remove the callback when no longer required
     */
    addEventCallback(callback, eventTypes, callbackId) {
      if (typeof window !== "undefined") {
        const id = callbackId || createGuid();
        if (this.eventCallbacks.has(id)) {
          this.logger.error(`1578i0 ${id}`, "");
          return null;
        }
        this.eventCallbacks.set(id, [callback, eventTypes || []]);
        this.logger.verbose(`1cnec4 ${id}`, "");
        return id;
      }
      return null;
    }
    /**
     * Removes callback with provided id from callback array
     * @param callbackId
     */
    removeEventCallback(callbackId) {
      this.eventCallbacks.delete(callbackId);
      this.logger.verbose(`12zotd ${callbackId}`, "");
    }
    /**
     * Emits events by calling callback with event message
     * @param eventType
     * @param interactionType
     * @param payload
     * @param error
     */
    emitEvent(eventType, correlationId, interactionType, payload, error) {
      var _a;
      const message = {
        eventType,
        interactionType: interactionType || null,
        payload: payload || null,
        error: error || null,
        correlationId,
        timestamp: Date.now()
      };
      switch (eventType) {
        case EventType.LOGIN_SUCCESS:
        case EventType.LOGOUT_SUCCESS:
        case EventType.ACTIVE_ACCOUNT_CHANGED:
          (_a = this.broadcastChannel) == null ? void 0 : _a.postMessage(message);
      }
      this.invokeCallbacks(message);
    }
    /**
     * Invoke registered callbacks
     * @param message
     */
    invokeCallbacks(message) {
      this.eventCallbacks.forEach(([callback, eventTypes], callbackId) => {
        if (eventTypes.length === 0 || eventTypes.includes(message.eventType)) {
          this.logger.verbose(`15jpwk ${callbackId} ${message.eventType}`, "");
          callback.apply(null, [message]);
        }
      });
    }
    /**
     * Wrapper around invokeCallbacks to handle broadcast events received from other tabs/instances
     * @param event
     */
    invokeCrossTabCallbacks(event) {
      const message = event.data;
      this.invokeCallbacks(message);
    }
    /**
     * Listen for events broadcasted from other tabs/instances
     */
    subscribeCrossTab() {
      var _a;
      (_a = this.broadcastChannel) == null ? void 0 : _a.addEventListener("message", this.invokeCrossTabCallbacks);
    }
    /**
     * Unsubscribe from broadcast events
     */
    unsubscribeCrossTab() {
      var _a;
      (_a = this.broadcastChannel) == null ? void 0 : _a.removeEventListener("message", this.invokeCrossTabCallbacks);
    }
  };

  // node_modules/@azure/msal-browser/dist/interaction_client/BaseInteractionClient.mjs
  var BaseInteractionClient = class {
    constructor(config, storageImpl, browserCrypto, logger, eventHandler, navigationClient, performanceClient, correlationId, platformAuthProvider, tokenBindingKeyManager, dpopNonceProvider) {
      this.config = config;
      this.browserStorage = storageImpl;
      this.browserCrypto = browserCrypto;
      this.networkClient = this.config.system.networkClient;
      this.eventHandler = eventHandler;
      this.navigationClient = navigationClient;
      this.platformAuthProvider = platformAuthProvider;
      this.correlationId = correlationId;
      this.logger = logger.clone(name2, version2);
      this.performanceClient = performanceClient;
      this.tokenBindingKeyManager = tokenBindingKeyManager || new TokenBindingKeyManager(this.logger, this.performanceClient);
      this.dpopNonceProvider = dpopNonceProvider != null ? dpopNonceProvider : storageImpl;
    }
  };
  function getRedirectUri(requestRedirectUri, clientConfigRedirectUri, logger, correlationId) {
    logger.verbose("0bd1la", correlationId);
    const redirectUri = requestRedirectUri || clientConfigRedirectUri || "";
    return UrlString.getAbsoluteUrl(redirectUri, getCurrentUri(), correlationId);
  }
  function initializeServerTelemetryManager(apiId, clientId, correlationId, browserStorage, logger, forceRefresh, enabled = true) {
    logger.verbose("1p12tq", correlationId);
    if (!enabled) {
      logger.verbose("0tajnr", correlationId);
      return new StubServerTelemetryManager();
    }
    const telemetryPayload = {
      clientId,
      correlationId,
      apiId,
      forceRefresh: forceRefresh || false,
      wrapperSKU: browserStorage.getWrapperMetadata()[0],
      wrapperVer: browserStorage.getWrapperMetadata()[1]
    };
    return new ServerTelemetryManager(telemetryPayload, browserStorage);
  }
  function getDiscoveredAuthority(config, correlationId, performanceClient, browserStorage, logger, requestAuthority, requestAzureCloudOptions, requestExtraQueryParameters, account) {
    return __async(this, null, function* () {
      const instanceAwareEQ = requestExtraQueryParameters && requestExtraQueryParameters.hasOwnProperty("instance_aware") ? requestExtraQueryParameters["instance_aware"] : void 0;
      const authorityOptions = {
        protocolMode: config.system.protocolMode,
        OIDCOptions: config.auth.OIDCOptions,
        knownAuthorities: config.auth.knownAuthorities,
        cloudDiscoveryMetadata: config.auth.cloudDiscoveryMetadata,
        authorityMetadata: config.auth.authorityMetadata
      };
      const resolvedAuthority = requestAuthority || config.auth.authority;
      const resolvedInstanceAware = (instanceAwareEQ == null ? void 0 : instanceAwareEQ.length) ? instanceAwareEQ === "true" : config.auth.instanceAware;
      const userAuthority = account && resolvedInstanceAware ? resolvedAuthority.replace(UrlString.getDomainFromUrl(resolvedAuthority, correlationId), account.environment) : resolvedAuthority;
      const builtAuthority = Authority.generateAuthority(userAuthority, requestAzureCloudOptions || config.auth.azureCloudOptions);
      const discoveredAuthority = yield invokeAsync(AuthorityFactory_exports.createDiscoveredInstance, AuthorityFactoryCreateDiscoveredInstance, logger, performanceClient, correlationId)(builtAuthority, config.system.networkClient, browserStorage, authorityOptions, logger, correlationId, performanceClient);
      if (account && !discoveredAuthority.isAlias(account.environment)) {
        throw createClientConfigurationError(ClientConfigurationErrorCodes_exports.authorityMismatch, correlationId);
      }
      return discoveredAuthority;
    });
  }
  function clearCacheOnLogout(browserStorage, browserCrypto, logger, correlationId, account) {
    return __async(this, null, function* () {
      browserStorage.clearDpopNonces();
      if (account) {
        try {
          browserStorage.removeAccount(account, correlationId);
          logger.verbose("0s4z6h", correlationId);
        } catch (error) {
          logger.error("0mgg1d", correlationId);
        }
      } else {
        try {
          logger.verbose("0zj631", correlationId);
          browserStorage.clear(correlationId);
          yield browserCrypto.clearKeystore(correlationId);
        } catch (e) {
          logger.error("12ih0c", correlationId);
        }
      }
    });
  }

  // node_modules/@azure/msal-browser/dist/request/RequestHelpers.mjs
  var SUPPORTED_AUTHENTICATION_SCHEMES = /* @__PURE__ */ new Set([
    Constants_exports.AuthenticationScheme.BEARER,
    Constants_exports.AuthenticationScheme.POP,
    Constants_exports.AuthenticationScheme.DPOP,
    Constants_exports.AuthenticationScheme.SSH
  ]);
  function validateSshRequest(request, correlationId) {
    if (!request.sshJwk) {
      throw createClientConfigurationError(ClientConfigurationErrorCodes_exports.missingSshJwk, correlationId);
    }
    if (!request.sshKid) {
      throw createClientConfigurationError(ClientConfigurationErrorCodes_exports.missingSshKid, correlationId);
    }
  }
  function validateDpopRequest(request, correlationId) {
    var _a, _b;
    if (!((_a = request.resourceRequestMethod) == null ? void 0 : _a.trim()) || !((_b = request.resourceRequestUri) == null ? void 0 : _b.trim())) {
      throw createClientConfigurationError(ClientConfigurationErrorCodes_exports.dpopMissingResourceContext, correlationId);
    }
  }
  function getTokenBindingRequestParams(request, tokenBindingKeyManager, logger, performanceClient) {
    return __async(this, null, function* () {
      switch (request.authenticationScheme) {
        case Constants_exports.AuthenticationScheme.DPOP:
          return {
            dpopJkt: yield tokenBindingKeyManager.provisionTokenBindingKey({
              tokenBindingKeyType: Constants_exports.AuthenticationScheme.DPOP.toLowerCase(),
              tokenBindingKeyAlgorithm: JsonWebTokenAlgorithms.ES256,
              correlationId: request.correlationId
            })
          };
        case Constants_exports.AuthenticationScheme.POP:
          if (!request.platformBroker) {
            return {};
          }
          const cryptoOps = new CryptoOps(logger, performanceClient);
          if (request.popKid) {
            return { reqCnf: cryptoOps.encodeKid(request.popKid) };
          }
          const popTokenGenerator = new PopTokenGenerator(cryptoOps, tokenBindingKeyManager, performanceClient);
          const generatedReqCnfData = yield invokeAsync(popTokenGenerator.generateCnf.bind(popTokenGenerator), PerformanceEvents_exports.PopTokenGenerateCnf, logger, performanceClient, request.correlationId)(request, logger);
          return { reqCnf: generatedReqCnfData.reqCnfString };
        default:
          return {};
      }
    });
  }
  function removeTokenBindingKeyOnFailure(request, tokenBindingKeyManager, logger, performanceClient) {
    return __async(this, null, function* () {
      if (request.authenticationScheme !== Constants_exports.AuthenticationScheme.DPOP || !request.dpopJkt) {
        return;
      }
      try {
        yield tokenBindingKeyManager.removeTokenBindingKey(request.dpopJkt, request.correlationId);
      } catch (e) {
        logger.error("1su7ne", request.correlationId);
        performanceClient.incrementFields({ removeTokenBindingKeyFailure: 1 }, request.correlationId);
      }
    });
  }
  function isTokenBindingKeyPersistedForRedirect(request, tokenBindingKeyManager) {
    return __async(this, null, function* () {
      var _a;
      const keyId = (_a = request.dpopJkt) != null ? _a : request.keyId;
      if (!keyId || !tokenBindingKeyManager.isTokenBindingKeyPersisted) {
        return true;
      }
      return tokenBindingKeyManager.isTokenBindingKeyPersisted(keyId, request.correlationId);
    });
  }
  function initializeBaseRequest(request, config, performanceClient, logger, correlationId) {
    return __async(this, null, function* () {
      const authority = request.authority || config.auth.authority;
      const scopes = [...request && request.scopes || []];
      const validatedRequest = __spreadProps(__spreadValues({}, request), {
        claims: ClaimsUtils_exports.mergeClientCapabilities(request.claims, config.auth.clientCapabilities, correlationId, request),
        correlationId: request.correlationId,
        authority,
        scopes
      });
      if (!validatedRequest.authenticationScheme) {
        validatedRequest.authenticationScheme = Constants_exports.AuthenticationScheme.BEARER;
        logger.verbose("1l4fwv", correlationId);
      } else {
        if (!SUPPORTED_AUTHENTICATION_SCHEMES.has(validatedRequest.authenticationScheme)) {
          throw createClientConfigurationError(ClientConfigurationErrorCodes_exports.unsupportedAuthenticationScheme, correlationId);
        }
        switch (validatedRequest.authenticationScheme) {
          case Constants_exports.AuthenticationScheme.SSH:
            validateSshRequest(request, correlationId);
            break;
          case Constants_exports.AuthenticationScheme.DPOP: {
            validateDpopRequest(request, correlationId);
            break;
          }
        }
        logger.verbose(`1ecmns ${validatedRequest.authenticationScheme}`, correlationId);
      }
      performanceClient.addFields({ authenticationScheme: validatedRequest.authenticationScheme }, correlationId);
      return validatedRequest;
    });
  }
  function initializeSilentRequest(request, account, config, performanceClient, logger) {
    return __async(this, null, function* () {
      const baseRequest = yield invokeAsync(initializeBaseRequest, InitializeBaseRequest, logger, performanceClient, request.correlationId)(request, config, performanceClient, logger, request.correlationId);
      return __spreadProps(__spreadValues(__spreadValues({}, request), baseRequest), {
        account,
        forceRefresh: request.forceRefresh || false
      });
    });
  }
  function validateRequestMethod(interactionRequest, protocolMode) {
    let httpMethod;
    const requestMethod = interactionRequest.httpMethod;
    if (protocolMode === ProtocolMode.EAR) {
      if (requestMethod && requestMethod !== Constants_exports.HttpMethod.POST) {
        throw createClientConfigurationError(ClientConfigurationErrorCodes_exports.invalidRequestMethodForEAR, "");
      } else {
        httpMethod = Constants_exports.HttpMethod.POST;
      }
    } else {
      httpMethod = requestMethod || Constants_exports.HttpMethod.GET;
    }
    return httpMethod;
  }

  // node_modules/@azure/msal-browser/dist/utils/PopupOriginCheck.mjs
  var OPAQUE_ORIGIN = "null";
  function allAncestorsSameOrigin(win) {
    try {
      if (win.origin === OPAQUE_ORIGIN) {
        return false;
      }
      let current = win;
      const visited = /* @__PURE__ */ new Set();
      while (current !== current.parent) {
        if (visited.has(current)) {
          return false;
        }
        visited.add(current);
        current = current.parent;
        void current.location.href;
      }
      return true;
    } catch (e) {
      return false;
    }
  }
  function topOpenerIsSameOriginOrAbsent(win) {
    try {
      let current = win;
      const visited = /* @__PURE__ */ new Set();
      while (!visited.has(current)) {
        visited.add(current);
        if (!allAncestorsSameOrigin(current)) {
          return false;
        }
        const top = current.top;
        if (!top) {
          return false;
        }
        const opener = top.opener;
        if (!opener) {
          return true;
        }
        void opener.location.href;
        current = opener;
      }
      return false;
    } catch (e) {
      return false;
    }
  }
  function computePocd(config, win = typeof window !== "undefined" ? window : void 0) {
    if (config.auth.originCheck === false) {
      return 1;
    }
    if (!win || !allAncestorsSameOrigin(win)) {
      return 0;
    }
    return topOpenerIsSameOriginOrAbsent(win) ? 1 : 0;
  }

  // node_modules/@azure/msal-browser/dist/interaction_client/StandardInteractionClient.mjs
  var StandardInteractionClient = class extends BaseInteractionClient {
    /**
     * Initializer for the logout request.
     * @param logoutRequest
     */
    initializeLogoutRequest(logoutRequest) {
      this.logger.verbose("0546u4", this.correlationId);
      const validLogoutRequest = __spreadProps(__spreadValues({
        correlationId: this.correlationId
      }, logoutRequest), {
        /*
         * Computed here rather than per flow so every end-session request
         * carries it, matching the authorize path.
         */
        popupOriginCheckDone: computePocd(this.config) === 1
      });
      if (logoutRequest) {
        if (!logoutRequest.logoutHint) {
          if (logoutRequest.account) {
            const logoutHint = logoutRequest.account.loginHint || this.getLogoutHintFromIdTokenClaims(logoutRequest.account);
            if (logoutHint) {
              this.logger.verbose("0d7s8p", this.correlationId);
              validLogoutRequest.logoutHint = logoutHint;
            }
          } else {
            this.logger.verbose("0pdtc3", this.correlationId);
          }
        } else {
          this.logger.verbose("12k4l4", this.correlationId);
        }
      } else {
        this.logger.verbose("07ndze", this.correlationId);
      }
      if (!logoutRequest || logoutRequest.postLogoutRedirectUri !== null) {
        if (logoutRequest && logoutRequest.postLogoutRedirectUri) {
          this.logger.verbose("1vamm6", validLogoutRequest.correlationId);
          validLogoutRequest.postLogoutRedirectUri = UrlString.getAbsoluteUrl(logoutRequest.postLogoutRedirectUri, getCurrentUri(), validLogoutRequest.correlationId);
        } else if (this.config.auth.postLogoutRedirectUri === null) {
          this.logger.verbose("15m5g7", validLogoutRequest.correlationId);
        } else if (this.config.auth.postLogoutRedirectUri) {
          this.logger.verbose("1f4xlz", validLogoutRequest.correlationId);
          validLogoutRequest.postLogoutRedirectUri = UrlString.getAbsoluteUrl(this.config.auth.postLogoutRedirectUri, getCurrentUri(), validLogoutRequest.correlationId);
        } else {
          this.logger.verbose("17s5rf", validLogoutRequest.correlationId);
          validLogoutRequest.postLogoutRedirectUri = UrlString.getAbsoluteUrl(getCurrentUri(), getCurrentUri(), validLogoutRequest.correlationId);
        }
      } else {
        this.logger.verbose("0ljv63", validLogoutRequest.correlationId);
      }
      return validLogoutRequest;
    }
    /**
     * Parses login_hint ID Token Claim out of AccountInfo object to be used as
     * logout_hint in end session request.
     * @param account
     */
    getLogoutHintFromIdTokenClaims(account) {
      const idTokenClaims = account.idTokenClaims;
      if (idTokenClaims) {
        if (idTokenClaims.login_hint) {
          this.logger.verbose("0u5bmc", this.correlationId);
          return idTokenClaims.login_hint;
        } else {
          this.logger.verbose("0mvp54", this.correlationId);
        }
      } else {
        this.logger.verbose("1e7bdp", this.correlationId);
      }
      return null;
    }
    /**
     * Creates an Authorization Code Client with the given authority, or the default authority.
     * @param params {
     *         serverTelemetryManager: ServerTelemetryManager;
     *         authorityUrl?: string;
     *         requestAzureCloudOptions?: AzureCloudOptions;
     *         requestExtraQueryParameters?: StringDict;
     *         account?: AccountInfo;
     *        }
     */
    createAuthCodeClient(params) {
      return __async(this, null, function* () {
        const clientConfig = yield invokeAsync(this.getClientConfiguration.bind(this), StandardInteractionClientGetClientConfiguration, this.logger, this.performanceClient, this.correlationId)(params);
        return new AuthorizationCodeClient(clientConfig, this.performanceClient);
      });
    }
    /**
     * Creates a Client Configuration object with the given request authority, or the default authority.
     * @param params {
     *         serverTelemetryManager: ServerTelemetryManager;
     *         requestAuthority?: string;
     *         requestAzureCloudOptions?: AzureCloudOptions;
     *         requestExtraQueryParameters?: boolean;
     *         account?: AccountInfo;
     *        }
     */
    getClientConfiguration(params) {
      return __async(this, null, function* () {
        var _a;
        const { serverTelemetryManager, requestAuthority, requestAzureCloudOptions, requestExtraQueryParameters, account } = params;
        const discoveredAuthority = params.authority || (yield invokeAsync(getDiscoveredAuthority, StandardInteractionClientGetDiscoveredAuthority, this.logger, this.performanceClient, this.correlationId)(this.config, this.correlationId, this.performanceClient, this.browserStorage, this.logger, requestAuthority, requestAzureCloudOptions, requestExtraQueryParameters, account));
        const logger = this.config.system.loggerOptions;
        return {
          authOptions: {
            clientId: this.config.auth.clientId,
            authority: discoveredAuthority,
            clientCapabilities: this.config.auth.clientCapabilities,
            instanceAware: ((_a = requestExtraQueryParameters == null ? void 0 : requestExtraQueryParameters.instance_aware) == null ? void 0 : _a.length) ? requestExtraQueryParameters.instance_aware === "true" : this.config.auth.instanceAware,
            redirectUri: this.config.auth.redirectUri,
            isMcp: this.config.auth.isMcp
          },
          systemOptions: {
            tokenRenewalOffsetSeconds: this.config.system.tokenRenewalOffsetSeconds,
            preventCorsPreflight: true
          },
          loggerOptions: {
            loggerCallback: logger.loggerCallback,
            piiLoggingEnabled: logger.piiLoggingEnabled,
            logLevel: logger.logLevel,
            correlationId: this.correlationId
          },
          cryptoInterface: this.browserCrypto,
          tokenBindingKeyManager: this.tokenBindingKeyManager,
          dpopNonceProvider: this.dpopNonceProvider,
          networkInterface: this.networkClient,
          storageInterface: this.browserStorage,
          serverTelemetryManager,
          libraryInfo: {
            sku: BrowserConstants.MSAL_SKU,
            version: version2,
            cpu: "",
            os: ""
          },
          telemetry: this.config.telemetry
        };
      });
    }
  };
  function initializeAuthorizationRequest(request, interactionType, config, browserCrypto, browserStorage, logger, performanceClient, correlationId) {
    return __async(this, null, function* () {
      const redirectUri = getRedirectUri(request.redirectUri, config.auth.redirectUri, logger, correlationId);
      if (new URL(redirectUri).origin !== new URL(window.location.href).origin) {
        logger.warning("08qbvw", correlationId);
        performanceClient.addFields({ isRedirectUriCrossOrigin: true }, correlationId);
      }
      const browserState = {
        interactionType
      };
      const state = ProtocolUtils_exports.setRequestState(browserCrypto, request && request.state || "", browserState, correlationId);
      const baseRequest = yield invokeAsync(initializeBaseRequest, InitializeBaseRequest, logger, performanceClient, correlationId)(__spreadProps(__spreadValues({}, request), { correlationId }), config, performanceClient, logger, correlationId);
      const interactionRequest = __spreadProps(__spreadValues({}, baseRequest), {
        redirectUri,
        state,
        nonce: request.nonce || createNewGuid(),
        responseMode: config.auth.OIDCOptions.responseMode
      });
      const validatedRequest = __spreadProps(__spreadValues({}, interactionRequest), {
        httpMethod: validateRequestMethod(interactionRequest, config.system.protocolMode)
      });
      if (request.loginHint || request.sid) {
        return validatedRequest;
      }
      const account = request.account || browserStorage.getActiveAccount(correlationId);
      if (account) {
        logger.verbose("1eqlb3", correlationId);
        logger.verbosePii(`0tf99t ${account.homeAccountId}`, correlationId);
        validatedRequest.account = account;
      }
      return validatedRequest;
    });
  }

  // node_modules/@azure/msal-browser/dist/utils/BrowserDetection.mjs
  function isSafari(userAgent = typeof navigator !== "undefined" ? navigator.userAgent : "") {
    var _a, _b;
    if (/OPR\/|OPiOS|PhantomJS|SamsungBrowser|Edge|EdgiOS|EdgA/.test(userAgent)) {
      return false;
    }
    const browserNavigator = typeof navigator !== "undefined" ? navigator : void 0;
    if (/Edg/.test(userAgent) || ((_b = (_a = browserNavigator == null ? void 0 : browserNavigator.userAgentData) == null ? void 0 : _a.brands) == null ? void 0 : _b.some((brand) => (brand == null ? void 0 : brand.brand) === "Microsoft Edge"))) {
      return false;
    }
    if (/Electron|CriOS|Chrome|Trident|FxiOS|Firefox/.test(userAgent)) {
      return false;
    }
    return /Safari/.test(userAgent) || /AppleWebKit/.test(userAgent);
  }
  function shouldUseEar(protocolMode, logger, performanceClient, correlationId, userAgent) {
    if (protocolMode !== ProtocolMode.EAR) {
      return false;
    }
    if (!isSafari(userAgent)) {
      return true;
    }
    logger.verbose("0wirye", correlationId);
    performanceClient.addFields({ "ext.earFallbackReason": "safari" }, correlationId);
    return false;
  }

  // node_modules/@azure/msal-browser/dist/popup_relay/constants.mjs
  var POPUP_RELAY_RESPONSE_TYPE = "msal:popup-relay-response:v1";
  var POPUP_RELAY_V2_RESPONSE_TYPE = "msal:popup-relay-response:v2";
  var POPUP_RELAY_READY_TYPE = "msal:popup-relay-ready:v2";
  var POPUP_RELAY_REQUEST_TYPE = "msal:popup-relay-request:v2";
  function getPopupRelayProtocolVersion(version3, correlationId = "") {
    if (version3 === void 0) {
      return 1;
    }
    if (version3 !== 1 && version3 !== 2) {
      throw createBrowserAuthError(popupRelayUnsupportedFlow, correlationId, "popup_relay_invalid_protocol");
    }
    return version3;
  }

  // node_modules/@azure/msal-browser/dist/popup_relay/relayClient.mjs
  function buildPopupRelayUrl(popupRelayUri, id, action, correlationId, protocolVersion) {
    const version3 = getPopupRelayProtocolVersion(protocolVersion, correlationId);
    const target = new URL(popupRelayUri, window.location.origin);
    if (target.origin !== window.location.origin) {
      throw createBrowserAuthError(popupRelayUnsupportedFlow, correlationId, "popup_relay_cross_origin");
    }
    const hashParams = new URLSearchParams();
    if (version3 === 1) {
      hashParams.set("req", JSON.stringify(__spreadValues({ id }, action)));
    } else {
      hashParams.set("id", id);
    }
    target.hash = hashParams.toString();
    return target.toString();
  }
  function waitForPopupRelayResponse(timeoutMs, logger, request, popupWindow, performanceClient, action, protocolVersion) {
    return __async(this, null, function* () {
      const version3 = getPopupRelayProtocolVersion(protocolVersion, request.correlationId);
      if (version3 === 2 && !action) {
        throw createBrowserAuthError(popupRelayUnsupportedFlow, request.correlationId, "popup_relay_bad_request");
      }
      return new Promise((resolve, reject) => {
        const correlationId = request.correlationId;
        logger.verbose("1d05g9", correlationId);
        performanceClient.addFields({
          redirectBridgeTimeoutMs: timeoutMs,
          popupRelayProtocolVersion: version3
        }, correlationId);
        const { libraryState } = ProtocolUtils_exports.parseRequestState(base64Decode, request.state || "", correlationId);
        const expectedId = libraryState.id;
        const expectedOrigin = window.location.origin;
        let settled = false;
        let handoffNonce = "";
        const cleanup = () => {
          window.removeEventListener("message", onMessage);
          clearTimeout(timeoutId);
          clearInterval(closedPoll);
        };
        const onMessage = (event) => {
          if (event.origin !== expectedOrigin || event.source !== popupWindow) {
            return;
          }
          const data = event.data;
          if (!data || data.id !== expectedId) {
            return;
          }
          if (settled) {
            return;
          }
          if (version3 === 2 && data.type === POPUP_RELAY_READY_TYPE) {
            if (handoffNonce || typeof data.nonce !== "string" || !data.nonce) {
              return;
            }
            handoffNonce = data.nonce;
            try {
              popupWindow.postMessage({
                type: POPUP_RELAY_REQUEST_TYPE,
                id: expectedId,
                nonce: handoffNonce,
                request: __spreadValues({ id: expectedId }, action)
              }, expectedOrigin);
              performanceClient.addFields({ "ext.popupRelayRequestSent": true }, correlationId);
            } catch (e) {
              settled = true;
              cleanup();
              logger.error("0sx3jz", correlationId);
              reject(createBrowserAuthError(popupWindowError, correlationId, "popup_relay_handoff_failed"));
            }
            return;
          }
          const hasError = typeof data.error === "string" && data.error.length > 0;
          const responseType = version3 === 1 ? POPUP_RELAY_RESPONSE_TYPE : POPUP_RELAY_V2_RESPONSE_TYPE;
          if (data.type !== responseType || version3 === 2 && (!handoffNonce && !hasError || handoffNonce && data.nonce !== handoffNonce)) {
            return;
          }
          settled = true;
          cleanup();
          if (hasError) {
            reject(createBrowserAuthError(data.error, correlationId, data.subError));
          } else if (typeof data.payload === "string" && data.payload) {
            resolve(data.payload);
          } else {
            reject(createBrowserAuthError(redirectBridgeEmptyResponse, correlationId));
          }
        };
        window.addEventListener("message", onMessage);
        const timeoutId = window.setTimeout(() => {
          if (settled) {
            return;
          }
          settled = true;
          cleanup();
          reject(createBrowserAuthError(timedOut, correlationId, "popup_relay_timeout"));
        }, timeoutMs);
        const closedPoll = window.setInterval(() => {
          if (popupWindow.closed && !settled) {
            settled = true;
            cleanup();
            reject(createBrowserAuthError(userCancelled, correlationId));
          }
        }, 500);
      });
    });
  }

  // node_modules/@azure/msal-browser/dist/utils/BrowserProtocolUtils.mjs
  function extractBrowserRequestState(browserCrypto, state, correlationId) {
    if (!state) {
      return null;
    }
    try {
      const requestStateObj = ProtocolUtils_exports.parseRequestState(browserCrypto.base64Decode, state, correlationId);
      return requestStateObj.libraryState.meta;
    } catch (e) {
      throw createClientAuthError(ClientAuthErrorCodes_exports.invalidState, correlationId);
    }
  }

  // node_modules/@azure/msal-browser/dist/response/ResponseHandler.mjs
  function deserializeResponse(responseString, responseLocation, logger, correlationId) {
    const serverParams = UrlUtils_exports.getDeserializedResponse(responseString);
    if (!serverParams) {
      if (!UrlUtils_exports.stripLeadingHashOrQuery(responseString)) {
        logger.error(`18h0l1 ${responseLocation} ${responseLocation}`, correlationId);
        throw createBrowserAuthError(hashEmptyError, correlationId);
      } else {
        logger.error(`13pl0s ${responseLocation} ${responseLocation}`, correlationId);
        logger.errorPii(`1097vx ${responseLocation} ${responseString}`, correlationId);
        throw createBrowserAuthError(hashDoesNotContainKnownProperties, correlationId);
      }
    }
    return serverParams;
  }
  function validateInteractionType(response, browserCrypto, interactionType, correlationId) {
    if (!response.state) {
      throw createBrowserAuthError(noStateInHash, correlationId);
    }
    const platformStateObj = extractBrowserRequestState(browserCrypto, response.state, correlationId);
    if (!platformStateObj) {
      throw createBrowserAuthError(unableToParseState, correlationId);
    }
    if (platformStateObj.interactionType !== interactionType) {
      throw createBrowserAuthError(stateInteractionTypeMismatch, correlationId);
    }
  }

  // node_modules/@azure/msal-browser/dist/interaction_handler/InteractionHandler.mjs
  var InteractionHandler = class {
    constructor(authCodeModule, storageImpl, authCodeRequest, logger, performanceClient) {
      this.authModule = authCodeModule;
      this.browserStorage = storageImpl;
      this.authCodeRequest = authCodeRequest;
      this.logger = logger;
      this.performanceClient = performanceClient;
    }
    /**
     * Function to handle response parameters from hash.
     * @param locationHash
     */
    handleCodeResponse(response, request, apiId) {
      return __async(this, null, function* () {
        let authCodeResponse;
        try {
          authCodeResponse = Authorize_exports.getAuthorizationCodePayload(response, request.state, request.correlationId);
        } catch (e) {
          if (e instanceof ServerError && e.subError === userCancelled) {
            throw createBrowserAuthError(userCancelled, request.correlationId);
          } else {
            throw e;
          }
        }
        return invokeAsync(this.handleCodeResponseFromServer.bind(this), PerformanceEvents_exports.HandleCodeResponseFromServer, this.logger, this.performanceClient, request.correlationId)(authCodeResponse, request, apiId);
      });
    }
    /**
     * Process auth code response from AAD
     * @param authCodeResponse
     * @param request
     * @param validateNonce
     * @returns
     */
    handleCodeResponseFromServer(authCodeResponse, request, apiId, validateNonce = true) {
      return __async(this, null, function* () {
        this.logger.trace("0mf2hb", request.correlationId);
        this.authCodeRequest.code = authCodeResponse.code;
        if (validateNonce) {
          authCodeResponse.nonce = request.nonce || void 0;
        }
        authCodeResponse.state = request.state;
        if (authCodeResponse.client_info) {
          this.authCodeRequest.clientInfo = authCodeResponse.client_info;
        } else {
          const ccsCred = this.createCcsCredentials(request);
          if (ccsCred) {
            this.authCodeRequest.ccsCredential = ccsCred;
          }
        }
        const tokenResponse = yield invokeAsync(this.authModule.acquireToken.bind(this.authModule), AuthClientAcquireToken, this.logger, this.performanceClient, request.correlationId)(this.authCodeRequest, apiId, authCodeResponse);
        return tokenResponse;
      });
    }
    /**
     * Build ccs creds if available
     */
    createCcsCredentials(request) {
      if (request.account) {
        return {
          credential: request.account.homeAccountId,
          type: CcsCredentialType.HOME_ACCOUNT_ID
        };
      } else if (request.loginHint) {
        return {
          credential: request.loginHint,
          type: CcsCredentialType.UPN
        };
      }
      return null;
    }
  };

  // node_modules/@azure/msal-browser/dist/broker/nativeBroker/PlatformAuthRequest.mjs
  var PlatformAuthEnclave = {
    /**
     * Persisted software key using MS_KEY_STORAGE_PROVIDER.
     */
    SOFTWARE: "sw"
  };
  var PlatformAuthTokenType = {
    DPOP_WITH_PROOF: "dpop+proof"
  };
  var PlatformAuthBindingPreference = {
    ATTESTED: "attested"
  };
  var PROOF_OF_POSSESSION_TOKEN_TYPES = [
    Constants_exports.AuthenticationScheme.POP,
    Constants_exports.AuthenticationScheme.DPOP,
    PlatformAuthTokenType.DPOP_WITH_PROOF
  ];
  function isProofOfPossessionTokenType(tokenType) {
    return tokenType !== void 0 && PROOF_OF_POSSESSION_TOKEN_TYPES.includes(tokenType);
  }
  function createPlatformAuthExtraParametersNoCache(tokenType, resourceRequestMethod, resourceRequestUri, dpopNonce) {
    if (!isProofOfPossessionTokenType(tokenType)) {
      return void 0;
    }
    return __spreadValues(__spreadValues(__spreadValues({}, resourceRequestMethod && {
      pop_method: resourceRequestMethod
    }), resourceRequestUri && {
      pop_url: resourceRequestUri
    }), tokenType === PlatformAuthTokenType.DPOP_WITH_PROOF && dpopNonce && {
      pop_nonce: dpopNonce
    });
  }

  // node_modules/@azure/msal-browser/dist/error/NativeAuthErrorCodes.mjs
  var contentError = "ContentError";
  var pageException = "PageException";
  var userSwitch = "user_switch";
  var unsupportedMethod = "unsupported_method";

  // node_modules/@azure/msal-browser/dist/broker/nativeBroker/NativeStatusCodes.mjs
  var USER_INTERACTION_REQUIRED = "USER_INTERACTION_REQUIRED";
  var USER_CANCEL = "USER_CANCEL";
  var NO_NETWORK = "NO_NETWORK";
  var DISABLED = "DISABLED";
  var ACCOUNT_UNAVAILABLE = "ACCOUNT_UNAVAILABLE";
  var UI_NOT_ALLOWED = "UI_NOT_ALLOWED";

  // node_modules/@azure/msal-browser/dist/error/NativeAuthError.mjs
  var INVALID_METHOD_ERROR = -2147186943;
  var NativeAuthError = class _NativeAuthError extends AuthError {
    constructor(errorCode, correlationId, description, ext) {
      super(errorCode, correlationId, description || getDefaultErrorMessage2(errorCode));
      Object.setPrototypeOf(this, _NativeAuthError.prototype);
      this.name = "NativeAuthError";
      this.ext = ext;
    }
  };
  function isFatalNativeAuthError(error) {
    if (error.ext && error.ext.status && error.ext.status === DISABLED) {
      return true;
    }
    if (error.ext && error.ext.error && error.ext.error === INVALID_METHOD_ERROR) {
      return true;
    }
    switch (error.errorCode) {
      case contentError:
      case pageException:
        return true;
      default:
        return false;
    }
  }
  function createNativeAuthError(code, correlationId, description, ext) {
    let error;
    if (ext && ext.status) {
      switch (ext.status) {
        case ACCOUNT_UNAVAILABLE:
          error = createInteractionRequiredAuthError(InteractionRequiredAuthErrorCodes_exports.nativeAccountUnavailable, correlationId, getDefaultErrorMessage2(code));
          break;
        case USER_INTERACTION_REQUIRED:
          error = new InteractionRequiredAuthError(code, correlationId, description);
          break;
        case USER_CANCEL:
          error = createBrowserAuthError(userCancelled, correlationId);
          break;
        case NO_NETWORK:
          error = createBrowserAuthError(noNetworkConnectivity2, correlationId);
          break;
        case UI_NOT_ALLOWED:
          error = createInteractionRequiredAuthError(InteractionRequiredAuthErrorCodes_exports.uiNotAllowed, correlationId);
          break;
        default:
          error = new NativeAuthError(code, correlationId, description, ext);
      }
      return error;
    }
    error = new NativeAuthError(code, correlationId, description, ext);
    return error;
  }

  // node_modules/@azure/msal-browser/dist/interaction_client/SilentCacheClient.mjs
  var SilentCacheClient = class extends StandardInteractionClient {
    /**
     * Returns unexpired tokens from the cache, if available
     * @param silentRequest
     */
    acquireToken(silentRequest) {
      return __async(this, null, function* () {
        const serverTelemetryManager = initializeServerTelemetryManager(ApiId.acquireTokenSilent_silentFlow, this.config.auth.clientId, this.correlationId, this.browserStorage, this.logger, void 0, this.config.system.serverTelemetryEnabled);
        const clientConfig = yield invokeAsync(this.getClientConfiguration.bind(this), StandardInteractionClientGetClientConfiguration, this.logger, this.performanceClient, this.correlationId)({
          serverTelemetryManager,
          requestAuthority: silentRequest.authority,
          requestAzureCloudOptions: silentRequest.azureCloudOptions,
          account: silentRequest.account
        });
        const silentAuthClient = new SilentFlowClient(clientConfig, this.performanceClient);
        this.logger.verbose("0wa871", this.correlationId);
        try {
          const response = yield invokeAsync(silentAuthClient.acquireCachedToken.bind(silentAuthClient), SilentFlowClientAcquireCachedToken, this.logger, this.performanceClient, silentRequest.correlationId)(silentRequest);
          const authResponse = response[0];
          this.performanceClient.addFields({
            fromCache: true
          }, silentRequest.correlationId);
          return authResponse;
        } catch (error) {
          if (error instanceof BrowserAuthError && error.errorCode === cryptoKeyNotFound) {
            this.logger.verbose("06wena", this.correlationId);
          }
          throw error;
        }
      });
    }
    /**
     * API to silenty clear the browser cache.
     * @param logoutRequest
     */
    logout(logoutRequest) {
      this.logger.verbose("1rkurh", this.correlationId);
      const validLogoutRequest = this.initializeLogoutRequest(logoutRequest);
      return clearCacheOnLogout(this.browserStorage, this.browserCrypto, this.logger, this.correlationId, validLogoutRequest.account);
    }
  };

  // node_modules/@azure/msal-browser/dist/interaction_client/PlatformAuthInteractionClient.mjs
  var DPOP_POP_KID_NOT_SUPPORTED = "dpop_pop_kid_not_supported";
  var PlatformAuthInteractionClient = class _PlatformAuthInteractionClient extends BaseInteractionClient {
    constructor(config, browserStorage, browserCrypto, logger, eventHandler, navigationClient, apiId, performanceClient, provider, accountId, nativeStorageImpl, correlationId, tokenBindingKeyManager) {
      super(config, browserStorage, browserCrypto, logger, eventHandler, navigationClient, performanceClient, correlationId, provider, tokenBindingKeyManager);
      this.apiId = apiId;
      this.accountId = accountId;
      this.platformAuthProvider = provider;
      this.nativeStorageManager = nativeStorageImpl;
      this.silentCacheClient = new SilentCacheClient(__spreadProps(__spreadValues({}, config), {
        // Broker requests already carry their effective capabilities.
        auth: __spreadProps(__spreadValues({}, config.auth), { clientCapabilities: [] })
      }), this.nativeStorageManager, browserCrypto, logger, eventHandler, navigationClient, performanceClient, correlationId, provider, this.tokenBindingKeyManager, browserStorage);
      const extensionName = this.platformAuthProvider.getExtensionName();
      this.skus = ServerTelemetryManager.makeExtraSkuString({
        libraryName: BrowserConstants.MSAL_SKU,
        libraryVersion: version2,
        extensionName,
        extensionVersion: this.platformAuthProvider.getExtensionVersion()
      });
    }
    /**
     * Adds SKUs to request extra query parameters
     * @param request {PlatformAuthRequest}
     * @private
     */
    addRequestSKUs(request) {
      request.extraParameters = __spreadProps(__spreadValues({}, request.extraParameters), {
        [AADServerParamKeys_exports.X_CLIENT_EXTRA_SKU]: this.skus
      });
    }
    /**
     * Acquire token from native platform via browser extension
     * @param request
     */
    acquireToken(request, cacheLookupPolicy) {
      return __async(this, null, function* () {
        this.logger.trace("03qeos", this.correlationId);
        const nativeATMeasurement = this.performanceClient.startMeasurement(NativeInteractionClientAcquireToken, this.correlationId);
        const reqTimestamp = TimeUtils_exports.nowSeconds();
        const serverTelemetryManager = initializeServerTelemetryManager(this.apiId, this.config.auth.clientId, this.correlationId, this.browserStorage, this.logger, void 0, this.config.system.serverTelemetryEnabled);
        let nativeRequest;
        try {
          nativeRequest = yield invokeAsync(this.initializePlatformRequest.bind(this), PlatformAuthInteractionClientInitializeRequest, this.logger, this.performanceClient, this.correlationId)(request);
        } catch (e) {
          nativeATMeasurement.add({
            isNativeBroker: false
          });
          nativeATMeasurement.end({
            success: false
          }, e);
          throw e;
        }
        if (this.apiId === ApiId.acquireTokenSilent_silentFlow) {
          let cachedResult;
          try {
            cachedResult = yield this.acquireTokensFromCache(this.accountId, nativeRequest, cacheLookupPolicy);
          } catch (e) {
            if (cacheLookupPolicy === CacheLookupPolicy.AccessToken) {
              this.logger.info("0eitbc", this.correlationId);
              nativeATMeasurement.add({
                isNativeBroker: false
              });
              nativeATMeasurement.end({
                success: false
              });
              yield this.resetGeneratedDpopRequestKeyBestEffort(nativeRequest);
              throw e;
            }
            this.logger.info("0957j1", this.correlationId);
          }
          if (cachedResult) {
            nativeATMeasurement.add({
              isNativeBroker: false
            });
            nativeATMeasurement.end({
              success: true,
              fromCache: true
            });
            yield this.resetGeneratedDpopRequestKey(nativeRequest);
            return cachedResult;
          }
        }
        try {
          yield this.prepareDpopBrokerRequest(nativeRequest);
          this.addDpopBrokerAttemptTelemetry(nativeRequest);
          const validatedResponse = yield this.platformAuthProvider.sendMessage(nativeRequest);
          const result = yield invokeAsync(this.handleNativeResponse.bind(this), PlatformAuthHandleNativeResponse, this.logger, this.performanceClient, this.correlationId)(validatedResponse, nativeRequest, reqTimestamp, request.storeInCache);
          nativeATMeasurement.end({
            success: true,
            requestId: result.requestId
          });
          serverTelemetryManager.clearNativeBrokerErrorCode();
          return result;
        } catch (e) {
          if (e instanceof NativeAuthError) {
            serverTelemetryManager.setNativeBrokerErrorCode(e.errorCode);
          }
          nativeATMeasurement.end({
            success: false
          }, e);
          this.setBrokerErrorTelemetry(e);
          yield this.resetGeneratedDpopRequestKeyBestEffort(nativeRequest);
          throw e;
        }
      });
    }
    /**
     * Records platform-broker error telemetry on the root event for the current
     * correlationId. `isNativeBroker` is set optimistically to true because the
     * broker was engaged; when the caller subsequently falls back to a web flow
     * that succeeds, the root success measurement overrides it to false via
     * `result.fromPlatformBroker`. Terminal broker errors (no fallback) retain
     * true. `brokerErrorName`/`brokerErrorCode` are recorded when the error is an `AuthError`.
     * @param error error thrown by the broker interaction
     */
    setBrokerErrorTelemetry(error) {
      if (error instanceof AuthError) {
        this.performanceClient.addFields({
          isNativeBroker: true,
          brokerErrorName: error.name,
          brokerErrorCode: error.errorCode
        }, this.correlationId);
      }
    }
    /**
     * Creates silent flow request
     * @param request
     * @param cachedAccount
     * @returns CommonSilentFlowRequest
     */
    createSilentCacheRequest(request, cachedAccount) {
      var _a;
      const silentRequest = __spreadProps(__spreadValues({
        authority: request.authority,
        correlationId: this.correlationId,
        scopes: ScopeSet.fromString(request.scope, this.correlationId).asArray(),
        account: cachedAccount,
        claims: request.claims,
        forceRefresh: false
      }, this.createSilentCacheTokenBindingParameters(request)), {
        resource: (_a = request.extraParameters) == null ? void 0 : _a.resource
      });
      if (request.attributeTokens) {
        silentRequest.attributeTokens = request.attributeTokens.split(" ");
      }
      return silentRequest;
    }
    /**
     * Maps platform-broker token-binding state to silent-cache request fields.
     * @param request
     */
    createSilentCacheTokenBindingParameters(request) {
      const authenticationScheme = this.isDpopBrokerRequest(request) ? Constants_exports.AuthenticationScheme.DPOP : request.tokenType;
      if (authenticationScheme !== Constants_exports.AuthenticationScheme.DPOP && authenticationScheme !== Constants_exports.AuthenticationScheme.POP) {
        return { authenticationScheme };
      }
      return __spreadProps(__spreadValues(__spreadValues({
        authenticationScheme
      }, authenticationScheme === Constants_exports.AuthenticationScheme.DPOP && request.keyId && { dpopJkt: request.keyId }), authenticationScheme === Constants_exports.AuthenticationScheme.POP && request.signPopToken === false && request.keyId && { popKid: request.keyId }), {
        resourceRequestMethod: request.resourceRequestMethod,
        resourceRequestUri: request.resourceRequestUri
      });
    }
    /**
     * Fetches unexpired tokens when allowed by cache policy.
     * @param nativeAccountId
     * @param request
     * @param cacheLookupPolicy
     * @returns Cached result, or undefined when cache policy bypasses lookup.
     */
    acquireTokensFromCache(_0, _1) {
      return __async(this, arguments, function* (nativeAccountId, request, cacheLookupPolicy = CacheLookupPolicy.Default) {
        if (cacheLookupPolicy === CacheLookupPolicy.RefreshTokenAndNetwork || cacheLookupPolicy === CacheLookupPolicy.Skip) {
          this.logger.verbose("03uwyk", this.correlationId);
          return void 0;
        }
        if (!nativeAccountId) {
          this.logger.warning("1ndf3e", this.correlationId);
          throw createClientAuthError(ClientAuthErrorCodes_exports.noAccountFound, this.correlationId);
        }
        const account = this.browserStorage.getBaseAccountInfo({
          nativeAccountId
        }, this.correlationId);
        if (!account) {
          throw createClientAuthError(ClientAuthErrorCodes_exports.noAccountFound, this.correlationId);
        }
        try {
          const silentRequest = this.createSilentCacheRequest(request, account);
          const result = yield this.silentCacheClient.acquireToken(silentRequest);
          const idToken = this.browserStorage.getIdToken(account, this.correlationId, this.browserStorage.getTokenKeys(), account.tenantId);
          const idTokenClaims = AuthToken_exports.extractTokenClaims((idToken == null ? void 0 : idToken.secret) || "", base64Decode, this.correlationId);
          const fullAccount = updateAccountTenantProfileData(
            account,
            void 0,
            // tenantProfile optional
            idTokenClaims,
            idToken == null ? void 0 : idToken.secret
          );
          return __spreadProps(__spreadValues({}, result), {
            idToken: (idToken == null ? void 0 : idToken.secret) || "",
            idTokenClaims,
            account: fullAccount
          });
        } catch (e) {
          throw e;
        }
      });
    }
    /**
     * Acquires a token from native platform then redirects to the redirectUri instead of returning the response
     * @param {RedirectRequest} request
     * @param {InProgressPerformanceEvent} rootMeasurement
     * @param {HandleRedirectPromiseOptions} options
     */
    acquireTokenRedirect(request, rootMeasurement, options) {
      return __async(this, null, function* () {
        var _a;
        this.logger.trace("0luikq", this.correlationId);
        const nativeRequest = yield invokeAsync(this.initializePlatformRequest.bind(this), PlatformAuthInteractionClientInitializeRequest, this.logger, this.performanceClient, this.correlationId)(request);
        const navigateToLoginRequestUrl = (_a = options == null ? void 0 : options.navigateToLoginRequestUrl) != null ? _a : true;
        try {
          yield this.prepareDpopBrokerRequest(nativeRequest);
          this.addDpopBrokerAttemptTelemetry(nativeRequest);
          const response = yield this.platformAuthProvider.sendMessage(nativeRequest);
          const dpopBrokerOutcome = this.validateDpopBrokerOutcome(response, nativeRequest);
          if (dpopBrokerOutcome === "L3") {
            yield this.resetGeneratedDpopRequestKey(nativeRequest);
          }
        } catch (e) {
          yield this.resetGeneratedDpopRequestKeyBestEffort(nativeRequest);
          if (e instanceof NativeAuthError) {
            const serverTelemetryManager = initializeServerTelemetryManager(this.apiId, this.config.auth.clientId, this.correlationId, this.browserStorage, this.logger, void 0, this.config.system.serverTelemetryEnabled);
            serverTelemetryManager.setNativeBrokerErrorCode(e.errorCode);
            if (isFatalNativeAuthError(e)) {
              this.setBrokerErrorTelemetry(e);
              throw e;
            }
          } else if (this.isDpopBrokerRequest(nativeRequest)) {
            throw e;
          }
        }
        try {
          yield this.ensureRedirectDpopKeyIsPersisted(nativeRequest);
        } catch (e) {
          yield this.resetGeneratedDpopRequestKeyBestEffort(nativeRequest);
          throw e;
        }
        this.browserStorage.setTemporaryCache(TemporaryCacheKeys.NATIVE_REQUEST, JSON.stringify(__spreadProps(__spreadValues({}, nativeRequest), {
          storeInCache: request.storeInCache
        })), true);
        const navigationOptions = {
          apiId: ApiId.acquireTokenRedirect,
          timeout: this.config.system.redirectNavigationTimeout,
          noHistory: false
        };
        const redirectUri = navigateToLoginRequestUrl ? UrlString.getAbsoluteUrl(request.redirectStartPage || window.location.href, getCurrentUri(), this.correlationId) : getRedirectUri(request.redirectUri, this.config.auth.redirectUri, this.logger, this.correlationId);
        rootMeasurement.end({ success: true });
        try {
          yield this.navigationClient.navigateExternal(redirectUri, navigationOptions);
        } catch (e) {
          this.browserStorage.removeItem(this.browserStorage.generateCacheKey(TemporaryCacheKeys.NATIVE_REQUEST));
          yield this.resetGeneratedDpopRequestKeyBestEffort(nativeRequest);
          throw e;
        }
      });
    }
    /**
     * If the previous page called native platform for a token using redirect APIs, send the same request again and return the response
     * @param performanceClient {IPerformanceClient?}
     * @param correlationId {string?} correlation identifier
     */
    handleRedirectPromise() {
      return __async(this, null, function* () {
        var _a;
        this.logger.trace("1c5lhw", this.correlationId);
        if (!this.browserStorage.isInteractionInProgress(true)) {
          this.logger.info("0le6uv", this.correlationId);
          return null;
        }
        const cachedRequest = this.browserStorage.getCachedNativeRequest();
        if (!cachedRequest) {
          this.logger.verbose("0a6zjb", this.correlationId);
          (_a = this.performanceClient) == null ? void 0 : _a.addFields({
            errorCode: "no_cached_request"
          }, this.correlationId);
          return null;
        }
        const _b = cachedRequest, { prompt, storeInCache } = _b, request = __objRest(_b, ["prompt", "storeInCache"]);
        if (prompt) {
          this.logger.verbose("0ac34v", this.correlationId);
        }
        this.browserStorage.removeItem(this.browserStorage.generateCacheKey(TemporaryCacheKeys.NATIVE_REQUEST));
        const reqTimestamp = TimeUtils_exports.nowSeconds();
        try {
          yield this.prepareDpopBrokerRequest(request, true);
          this.addDpopBrokerAttemptTelemetry(request);
          this.logger.verbose("003x5a", this.correlationId);
          const response = yield this.platformAuthProvider.sendMessage(request);
          const authResult = yield invokeAsync(this.handleNativeResponse.bind(this), PlatformAuthHandleNativeResponse, this.logger, this.performanceClient, this.correlationId)(response, request, reqTimestamp, storeInCache);
          const serverTelemetryManager = initializeServerTelemetryManager(this.apiId, this.config.auth.clientId, this.correlationId, this.browserStorage, this.logger, void 0, this.config.system.serverTelemetryEnabled);
          serverTelemetryManager.clearNativeBrokerErrorCode();
          return authResult;
        } catch (e) {
          if (e instanceof NativeAuthError) {
            const serverTelemetryManager = initializeServerTelemetryManager(this.apiId, this.config.auth.clientId, this.correlationId, this.browserStorage, this.logger, void 0, this.config.system.serverTelemetryEnabled);
            serverTelemetryManager.setNativeBrokerErrorCode(e.errorCode);
          }
          this.setBrokerErrorTelemetry(e);
          yield this.resetGeneratedDpopRequestKeyBestEffort(request);
          throw e;
        }
      });
    }
    /**
     * Logout from native platform via browser extension
     * @param request
     */
    logout() {
      this.logger.trace("0u2sjm", this.correlationId);
      return Promise.reject("Logout not implemented yet");
    }
    /**
     * Transform response from native platform into AuthenticationResult object which will be returned to the end user
     * @param response
     * @param request
     * @param reqTimestamp
     */
    handleNativeResponse(response, request, reqTimestamp, storeInCache) {
      return __async(this, null, function* () {
        var _a, _b;
        this.logger.trace("1bojln", this.correlationId);
        const dpopBrokerOutcome = this.validateDpopBrokerOutcome(response, request);
        const idTokenClaims = AuthToken_exports.extractTokenClaims(response.id_token, base64Decode, this.correlationId);
        const homeAccountIdentifier = this.createHomeAccountIdentifier(response, idTokenClaims);
        const cachedhomeAccountId = (_a = this.browserStorage.getAccountInfoFilteredBy({
          nativeAccountId: request.accountId
        }, this.correlationId)) == null ? void 0 : _a.homeAccountId;
        if (((_b = request.extraParameters) == null ? void 0 : _b.child_client_id) && response.account.id !== request.accountId) {
          this.logger.info("1ub1in", this.correlationId);
        } else if (homeAccountIdentifier !== cachedhomeAccountId && response.account.id !== request.accountId) {
          throw createNativeAuthError(userSwitch, this.correlationId);
        }
        const authority = yield getDiscoveredAuthority(this.config, this.correlationId, this.performanceClient, this.browserStorage, this.logger, request.authority);
        const baseAccount = buildAccountToCache(
          this.browserStorage,
          authority,
          homeAccountIdentifier,
          base64Decode,
          this.correlationId,
          idTokenClaims,
          response.client_info,
          authority.getPreferredCache(),
          // environment
          idTokenClaims.tid,
          void 0,
          // auth code payload
          response.account.id,
          this.logger,
          this.performanceClient
        );
        response.expires_in = Number(response.expires_in);
        const result = yield invokeAsync(this.generateAuthenticationResult.bind(this), NativeGenerateAuthResult, this.logger, this.performanceClient, this.correlationId)(response, request, idTokenClaims, baseAccount, authority.canonicalAuthority, reqTimestamp);
        const isL3DpopResponse = dpopBrokerOutcome === "L3";
        const shouldRemoveGeneratedDpopKey = isL3DpopResponse || this.isDpopBrokerRequest(request) && (storeInCache == null ? void 0 : storeInCache.accessToken) === false;
        if (dpopBrokerOutcome === "L1" && !shouldRemoveGeneratedDpopKey && request.keyId) {
          ResponseHandler.setDpopKeyId(result, request.keyId);
        }
        if (shouldRemoveGeneratedDpopKey) {
          yield this.resetGeneratedDpopRequestKey(request);
        }
        yield invokeAsync(this.cacheAccount.bind(this), PlatformAuthCacheAccount, this.logger, this.performanceClient, this.correlationId)(baseAccount, AuthToken_exports.isKmsi(idTokenClaims), !isL3DpopResponse);
        yield invokeAsync(this.cacheNativeTokens.bind(this), PlatformAuthCacheNativeTokens, this.logger, this.performanceClient, this.correlationId)(
          response,
          request,
          homeAccountIdentifier,
          idTokenClaims,
          result.tenantId,
          reqTimestamp,
          authority.getPreferredCache(),
          // environment
          storeInCache,
          dpopBrokerOutcome
        );
        return result;
      });
    }
    /**
     * creates an homeAccountIdentifier for the account
     * @param response
     * @param idTokenObj
     * @returns
     */
    createHomeAccountIdentifier(response, idTokenClaims) {
      const homeAccountIdentifier = AccountEntityUtils_exports.generateHomeAccountId(response.client_info || "", AuthorityType.Default, this.logger, this.browserCrypto, this.correlationId, idTokenClaims);
      return homeAccountIdentifier;
    }
    /**
     * Helper to generate scopes
     * @param response
     * @param request
     * @returns
     */
    generateScopes(requestScopes, responseScopes) {
      return responseScopes ? ScopeSet.fromString(responseScopes, this.correlationId) : ScopeSet.fromString(requestScopes, this.correlationId);
    }
    /**
     * If PoP token is requesred, records the PoP token if returned from the WAM, else generates one in the browser
     * @param request
     * @param response
     */
    generatePopAccessToken(response, request) {
      return __async(this, null, function* () {
        if (request.tokenType === Constants_exports.AuthenticationScheme.POP && request.signPopToken) {
          if (response.shr) {
            this.logger.trace("0coqhu", this.correlationId);
            return response.shr;
          }
          const popTokenGenerator = new PopTokenGenerator(this.browserCrypto, this.tokenBindingKeyManager, this.performanceClient);
          const shrParameters = {
            resourceRequestMethod: request.resourceRequestMethod,
            resourceRequestUri: request.resourceRequestUri,
            shrClaims: request.shrClaims,
            shrNonce: request.shrNonce,
            correlationId: this.correlationId
          };
          if (!request.keyId) {
            throw createClientAuthError(ClientAuthErrorCodes_exports.keyIdMissing, this.correlationId);
          }
          return popTokenGenerator.signPopToken(response.access_token, request.keyId, shrParameters);
        } else {
          return response.access_token;
        }
      });
    }
    /**
     * Generates authentication result
     * @param response
     * @param request
     * @param idTokenObj
     * @param accountEntity
     * @param authority
     * @param reqTimestamp
     * @returns
     */
    generateAuthenticationResult(response, request, idTokenClaims, accountEntity, authority, reqTimestamp) {
      return __async(this, null, function* () {
        var _a, _b, _c;
        const mats = this.addTelemetryFromNativeResponse((_a = response.properties) == null ? void 0 : _a.MATS);
        const responseScopes = this.generateScopes(request.scope, response.scope);
        const accountProperties = response.account.properties || {};
        const uid = accountProperties["UID"] || idTokenClaims.oid || idTokenClaims.sub || "";
        const tid = accountProperties["TenantId"] || idTokenClaims.tid || "";
        const accountInfo = updateAccountTenantProfileData(
          AccountEntityUtils_exports.getAccountInfo(accountEntity),
          void 0,
          // tenantProfile optional
          idTokenClaims,
          response.id_token
        );
        if (accountInfo.nativeAccountId !== response.account.id) {
          accountInfo.nativeAccountId = response.account.id;
          const targetTenantId = tid || accountInfo.tenantId;
          const tenantProfile = (_b = accountInfo.tenantProfiles) == null ? void 0 : _b.get(targetTenantId);
          if (tenantProfile) {
            tenantProfile.nativeAccountId = response.account.id;
          }
        }
        const responseAccessToken = yield this.generatePopAccessToken(response, request);
        const isDpopRequest = this.isDpopBrokerRequest(request);
        let tokenType = Constants_exports.AuthenticationScheme.BEARER;
        if (isDpopRequest) {
          tokenType = Constants_exports.AuthenticationScheme.DPOP;
        } else if (request.tokenType === Constants_exports.AuthenticationScheme.POP) {
          tokenType = Constants_exports.AuthenticationScheme.POP;
        }
        const dpopProof = isDpopRequest ? yield this.generateDpopProof(response, request) : void 0;
        const result = __spreadValues({
          authority,
          uniqueId: uid,
          tenantId: tid,
          scopes: responseScopes.asArray(),
          account: accountInfo,
          idToken: response.id_token,
          idTokenClaims,
          accessToken: responseAccessToken,
          fromCache: mats ? this.isResponseFromCache(mats) : false,
          // Request timestamp and NativeResponse expires_in are in seconds, converting to Date for AuthenticationResult
          expiresOn: TimeUtils_exports.toDateFromSeconds(reqTimestamp + response.expires_in),
          tokenType,
          dpopProof,
          correlationId: this.correlationId,
          state: response.state,
          fromPlatformBroker: true
        }, ((_c = request.extraParameters) == null ? void 0 : _c.resource) && {
          resource: request.extraParameters.resource
        });
        return result;
      });
    }
    /**
     * cache the account entity in browser storage
     * @param accountEntity
     */
    cacheAccount(accountEntity, kmsi, clearExistingTokens = true) {
      return __async(this, null, function* () {
        yield this.browserStorage.setAccount(accountEntity, this.correlationId, kmsi, this.apiId);
        if (clearExistingTokens) {
          this.browserStorage.removeAccountContext(AccountEntityUtils_exports.getAccountInfo(accountEntity), this.correlationId);
        }
      });
    }
    /**
     * Stores the access_token and id_token in inmemory storage
     * @param response
     * @param request
     * @param homeAccountIdentifier
     * @param idTokenObj
     * @param responseAccessToken
     * @param tenantId
     * @param reqTimestamp
     */
    cacheNativeTokens(response, request, homeAccountIdentifier, idTokenClaims, tenantId, reqTimestamp, environment, storeInCache, dpopBrokerOutcome = "none") {
      return __async(this, null, function* () {
        var _a;
        const cachedIdToken = CacheHelpers_exports.createIdTokenEntity(homeAccountIdentifier, environment, response.id_token || "", request.clientId, idTokenClaims.tid || "");
        if (!!cachedIdToken && (storeInCache == null ? void 0 : storeInCache.idToken) !== false) {
          yield this.browserStorage.setIdTokenCredential(cachedIdToken, this.correlationId, AuthToken_exports.isKmsi(idTokenClaims));
        }
        if (dpopBrokerOutcome === "L3") {
          return;
        }
        if ((storeInCache == null ? void 0 : storeInCache.accessToken) === false) {
          return;
        }
        const expiresIn = request.tokenType === Constants_exports.AuthenticationScheme.POP ? Constants_exports.SHR_NONCE_VALIDITY : (typeof response.expires_in === "string" ? parseInt(response.expires_in, 10) : response.expires_in) || 0;
        const tokenExpirationSeconds = reqTimestamp + expiresIn;
        const responseScopes = this.generateScopes(response.scope, request.scope);
        const cachedAccessToken = CacheHelpers_exports.createAccessTokenEntity(homeAccountIdentifier, environment, response.access_token, request.clientId, idTokenClaims.tid || tenantId, responseScopes.printScopes(), tokenExpirationSeconds, 0, base64Decode, request.correlationId, void 0, this.isDpopBrokerRequest(request) ? Constants_exports.AuthenticationScheme.DPOP : request.tokenType, void 0, request.keyId, CacheHelpers_exports.getAccessTokenCacheKeyComponents(request));
        if ((_a = request.extraParameters) == null ? void 0 : _a.resource) {
          cachedAccessToken.resource = request.extraParameters.resource;
        }
        const nativeCacheRecord = {
          accessToken: cachedAccessToken
        };
        return this.nativeStorageManager.saveCacheRecord(nativeCacheRecord, this.correlationId, AuthToken_exports.isKmsi(idTokenClaims), this.apiId, storeInCache);
      });
    }
    getExpiresInValue(tokenType, expiresIn) {
      return tokenType === Constants_exports.AuthenticationScheme.POP ? Constants_exports.SHR_NONCE_VALIDITY : (typeof expiresIn === "string" ? parseInt(expiresIn, 10) : expiresIn) || 0;
    }
    addTelemetryFromNativeResponse(matsResponse) {
      const mats = this.getMATSFromResponse(matsResponse);
      if (!mats) {
        return null;
      }
      this.performanceClient.addFields({
        extensionId: this.platformAuthProvider.getExtensionId(),
        extensionVersion: this.platformAuthProvider.getExtensionVersion(),
        matsBrokerVersion: mats.broker_version,
        matsAccountJoinOnStart: mats.account_join_on_start,
        matsAccountJoinOnEnd: mats.account_join_on_end,
        matsDeviceJoin: mats.device_join,
        matsPromptBehavior: mats.prompt_behavior,
        matsApiErrorCode: mats.api_error_code,
        matsUiVisible: mats.ui_visible,
        matsSilentCode: mats.silent_code,
        matsSilentBiSubCode: mats.silent_bi_sub_code,
        matsSilentMessage: mats.silent_message,
        matsSilentStatus: mats.silent_status,
        matsHttpStatus: mats.http_status,
        matsHttpEventCount: mats.http_event_count
      }, this.correlationId);
      return mats;
    }
    /**
     * Gets MATS telemetry from native response
     * @param response
     * @returns
     */
    getMATSFromResponse(matsResponse) {
      if (matsResponse) {
        try {
          return JSON.parse(matsResponse);
        } catch (e) {
          this.logger.error("0b3l57", this.correlationId);
        }
      }
      return null;
    }
    /**
     * Returns whether or not response came from native cache
     * @param response
     * @returns
     */
    isResponseFromCache(mats) {
      if (typeof mats.is_cached === "undefined") {
        this.logger.verbose("1okqev", this.correlationId);
        return false;
      }
      return !!mats.is_cached;
    }
    /**
     * Translates developer provided request object into NativeRequest object
     * @param request
     */
    initializePlatformRequest(request) {
      return __async(this, null, function* () {
        var _a, _b;
        this.logger.trace("1xdm2a", this.correlationId);
        const canonicalAuthority = yield this.getCanonicalAuthority(request);
        const { scopes, claims } = request;
        const dpopNonce = request.authenticationScheme === Constants_exports.AuthenticationScheme.DPOP && request.resourceRequestUri ? this.browserStorage.getDpopNonce(request.resourceRequestUri, this.correlationId) : void 0;
        const scopeSet = new ScopeSet([...scopes || [], ...Constants_exports.OIDC_DEFAULT_SCOPES], this.correlationId);
        const mergedClaims = RequestParameterBuilder_exports.buildMergedClaims(claims, this.config.auth.clientCapabilities, this.correlationId, void 0, request);
        const hasAttributeTokens = !!((_a = request.attributeTokens) == null ? void 0 : _a.length);
        (_b = this.performanceClient) == null ? void 0 : _b.addFields({
          hasAttributeTokens
        }, this.correlationId);
        const validatedRequest = {
          claims: mergedClaims,
          accountId: this.accountId,
          clientId: this.config.auth.clientId,
          authority: canonicalAuthority.urlString,
          scope: scopeSet.printScopes(),
          redirectUri: getRedirectUri(request.redirectUri, this.config.auth.redirectUri, this.logger, this.correlationId),
          prompt: this.getPrompt(request.prompt),
          correlationId: this.correlationId,
          isSts: false,
          tokenType: request.authenticationScheme,
          windowTitleSubstring: document.title,
          nonce: request.nonce,
          state: request.state,
          loginHint: request.loginHint,
          extraParameters: __spreadValues(__spreadValues({}, request.extraParameters), request.resource && { resource: request.resource }),
          extendedExpiryToken: false,
          keyId: request.popKid
        };
        if (hasAttributeTokens) {
          validatedRequest.attributeTokens = CacheHelpers_exports.serializeAttributeTokens(request.attributeTokens);
        }
        this.handleExtraBrokerParams(validatedRequest, request.embeddedClientId);
        validatedRequest.extraParameters = validatedRequest.extraParameters || {};
        validatedRequest.extraParameters.telemetry = PlatformAuthConstants.MATS_TELEMETRY;
        if (request.authenticationScheme === Constants_exports.AuthenticationScheme.POP) {
          const shrParameters = {
            resourceRequestMethod: request.resourceRequestMethod,
            resourceRequestUri: request.resourceRequestUri,
            shrClaims: request.shrClaims,
            shrNonce: request.shrNonce,
            correlationId: this.correlationId
          };
          const popTokenGenerator = new PopTokenGenerator(this.browserCrypto, this.tokenBindingKeyManager, this.performanceClient);
          if (!validatedRequest.keyId) {
            const generatedReqCnfData = yield invokeAsync(popTokenGenerator.generateCnf.bind(popTokenGenerator), PerformanceEvents_exports.PopTokenGenerateCnf, this.logger, this.performanceClient, this.correlationId)(shrParameters, this.logger);
            validatedRequest.reqCnf = generatedReqCnfData.reqCnfString;
            validatedRequest.keyId = generatedReqCnfData.kid;
            validatedRequest.signPopToken = true;
          } else {
            validatedRequest.reqCnf = this.browserCrypto.base64UrlEncode(JSON.stringify({ kid: validatedRequest.keyId }));
            validatedRequest.signPopToken = false;
          }
          validatedRequest.resourceRequestMethod = request.resourceRequestMethod;
          validatedRequest.resourceRequestUri = request.resourceRequestUri;
          validatedRequest.shrClaims = request.shrClaims;
          validatedRequest.shrNonce = request.shrNonce;
        } else if (request.authenticationScheme === Constants_exports.AuthenticationScheme.DPOP) {
          Object.assign(validatedRequest, this.createDpopRequestParameters(request));
        }
        validatedRequest.extraParametersNoCache = createPlatformAuthExtraParametersNoCache(validatedRequest.tokenType, validatedRequest.resourceRequestMethod, validatedRequest.resourceRequestUri, dpopNonce);
        this.addRequestSKUs(validatedRequest);
        return validatedRequest;
      });
    }
    /**
     * Creates and validates the broker-specific parameters for a DPoP request.
     * @param request - Developer-provided token request.
     * @returns Broker parameters for a DPoP token and resource proof.
     */
    createDpopRequestParameters(request) {
      var _a, _b;
      if (request.popKid) {
        throw createBrowserAuthError(DPOP_POP_KID_NOT_SUPPORTED, this.correlationId);
      }
      if (!((_a = request.resourceRequestMethod) == null ? void 0 : _a.trim()) || !((_b = request.resourceRequestUri) == null ? void 0 : _b.trim())) {
        throw createClientConfigurationError(ClientConfigurationErrorCodes_exports.dpopMissingResourceContext, this.correlationId);
      }
      const resourceContext = normalizeDpopResourceRequestContext({
        htm: request.resourceRequestMethod,
        htu: request.resourceRequestUri
      }, this.correlationId);
      return {
        tokenType: PlatformAuthTokenType.DPOP_WITH_PROOF,
        preferBinding: PlatformAuthBindingPreference.ATTESTED,
        keyId: request.dpopJkt,
        resourceRequestMethod: resourceContext.htm,
        resourceRequestUri: resourceContext.htu
      };
    }
    /**
     * Provisions the local key and confirmation data for a DPoP broker request.
     * @param request - Broker request to prepare.
     * @param reuseExistingKey - Whether a complete existing key binding may be reused.
     */
    prepareDpopBrokerRequest(request, reuseExistingKey = false) {
      return __async(this, null, function* () {
        if (request.tokenType !== PlatformAuthTokenType.DPOP_WITH_PROOF) {
          return;
        }
        if (reuseExistingKey && (request.keyId || request.reqCnf)) {
          if (!request.keyId || !request.reqCnf) {
            throw createAuthError(AuthErrorCodes_exports.unexpectedError, this.correlationId, "DPoP request key binding is incomplete after redirect.");
          }
          const expectedReqCnf = this.createDpopBrokerReqCnf(request.keyId);
          if (request.reqCnf !== expectedReqCnf) {
            throw createAuthError(AuthErrorCodes_exports.unexpectedError, this.correlationId, "DPoP request key binding is invalid after redirect.");
          }
          const hasKey = this.tokenBindingKeyManager.hasTokenBindingKey !== void 0 ? yield this.tokenBindingKeyManager.hasTokenBindingKey(request.keyId, this.correlationId) : yield this.tokenBindingKeyManager.getTokenBindingPublicKeyJwk(request.keyId, this.correlationId).then(() => true, () => false);
          if (!hasKey) {
            throw createAuthError(AuthErrorCodes_exports.unexpectedError, this.correlationId, "DPoP request key is unavailable after redirect.");
          }
          return;
        }
        if (request.reqCnf) {
          throw createAuthError(AuthErrorCodes_exports.unexpectedError, this.correlationId, "Unexpected preexisting DPoP request key.");
        }
        if (!request.keyId) {
          request.keyId = yield this.tokenBindingKeyManager.provisionTokenBindingKey({
            tokenBindingKeyType: Constants_exports.AuthenticationScheme.DPOP.toLowerCase(),
            tokenBindingKeyAlgorithm: JsonWebTokenAlgorithms.ES256,
            correlationId: this.correlationId
          });
        }
        request.reqCnf = this.createDpopBrokerReqCnf(request.keyId);
      });
    }
    /**
     * Creates the confirmation claim for an MSAL-owned broker DPoP key.
     * @param keyId - Browser-managed DPoP key identifier.
     * @returns Encoded broker confirmation claim.
     */
    createDpopBrokerReqCnf(keyId) {
      return this.browserCrypto.base64UrlEncode(JSON.stringify({
        kid: keyId,
        xms_ksl: _PlatformAuthInteractionClient.MSAL_DPOP_KEY_STORAGE_LOCATION
      }));
    }
    /**
     * Ensures an owned DPoP key can survive redirect navigation before the
     * request metadata is persisted for phase two.
     */
    ensureRedirectDpopKeyIsPersisted(request) {
      return __async(this, null, function* () {
        if (!this.isDpopBrokerRequest(request) || !request.keyId) {
          return;
        }
        if (!(yield isTokenBindingKeyPersistedForRedirect(request, this.tokenBindingKeyManager))) {
          throw createAuthError(AuthErrorCodes_exports.unexpectedError, this.correlationId, "DPoP request key could not be persisted for redirect.");
        }
      });
    }
    /**
     * Validates and normalizes the DPoP binding outcome returned by the broker.
     * @param response - Broker response to validate.
     * @param request - Broker request associated with the response.
     * @returns The validated DPoP binding level, or `none` for non-DPoP requests.
     */
    validateDpopBrokerOutcome(response, request) {
      var _a, _b;
      const isDpopRequest = this.isDpopBrokerRequest(request);
      const normalizedResponse = this.normalizeDpopBrokerResponse(response);
      const normalizedRequestTokenType = (_a = request.tokenType) == null ? void 0 : _a.trim().toLowerCase();
      const bindingPreferenceSent = (_b = request.bindingPreferenceSent) != null ? _b : request.preferBinding !== void 0;
      const hasDpopResponse = this.isDpopBrokerTokenType(normalizedResponse.tokenType) || normalizedResponse.proof !== void 0 || normalizedResponse.hasBindingAttested;
      if (!isDpopRequest) {
        if (hasDpopResponse) {
          this.throwInvalidDpopResponse("unexpected_response", "Unexpected DPoP broker response.");
        }
        return "none";
      }
      if (!this.isDpopBrokerTokenType(normalizedResponse.tokenType)) {
        this.throwInvalidDpopResponse("unknown_token_type", "Unknown DPoP broker response.");
      }
      this.validateNormalizedDpopBrokerResponse(normalizedResponse, bindingPreferenceSent);
      if (normalizedResponse.tokenType === PlatformAuthTokenType.DPOP_WITH_PROOF.toLowerCase()) {
        return this.validateDpopBrokerL3Outcome(normalizedRequestTokenType, normalizedResponse);
      }
      return this.validateDpopBrokerL1Outcome(request, normalizedRequestTokenType, normalizedResponse, bindingPreferenceSent);
    }
    /**
     * Normalizes the canonical DPoP fields returned under response properties.
     */
    normalizeDpopBrokerResponse(response) {
      const responseProperties = response.properties;
      const rawTokenType = responseProperties == null ? void 0 : responseProperties.token_type;
      const tokenType = typeof rawTokenType === "string" ? rawTokenType.trim().toLowerCase() : void 0;
      const rawBindingAttested = responseProperties == null ? void 0 : responseProperties.binding_attested;
      let bindingAttested;
      if (typeof rawBindingAttested === "string") {
        const normalizedBindingAttested = rawBindingAttested.trim().toLowerCase();
        if (normalizedBindingAttested === "true") {
          bindingAttested = true;
        } else if (normalizedBindingAttested === "false") {
          bindingAttested = false;
        }
      }
      return {
        tokenType,
        proof: responseProperties == null ? void 0 : responseProperties.DPoP,
        bindingAttested,
        hasBindingAttested: rawBindingAttested !== void 0,
        hasMalformedBindingAttested: rawBindingAttested !== void 0 && bindingAttested === void 0
      };
    }
    /**
     * Validates normalized fields shared by L1 and L3 broker DPoP responses.
     */
    validateNormalizedDpopBrokerResponse(normalizedResponse, bindingPreferenceSent) {
      if (normalizedResponse.hasMalformedBindingAttested) {
        this.throwInvalidDpopResponse("invalid_attestation", "Conflicting DPoP broker response.");
      }
      if (bindingPreferenceSent && normalizedResponse.bindingAttested === void 0) {
        this.throwInvalidDpopResponse("missing_attestation", "Conflicting DPoP broker response.");
      }
    }
    /**
     * Validates a broker-returned L3 DPoP proof outcome.
     */
    validateDpopBrokerL3Outcome(normalizedRequestTokenType, normalizedResponse) {
      const dpopWithProofTokenType = PlatformAuthTokenType.DPOP_WITH_PROOF.toLowerCase();
      if (typeof normalizedResponse.proof !== "string" || normalizedResponse.proof.trim().length === 0) {
        this.throwInvalidDpopResponse("missing_proof", "Malformed DPoP broker response.");
      }
      if (normalizedResponse.bindingAttested !== true) {
        this.throwInvalidDpopResponse("invalid_attestation", "Malformed DPoP broker response.");
      }
      if (normalizedRequestTokenType !== dpopWithProofTokenType || normalizedResponse.tokenType !== dpopWithProofTokenType) {
        this.throwInvalidDpopResponse("conflicting_fields", "Malformed DPoP broker response.");
      }
      this.performanceClient.addFields({
        "ext.brokerDpopOutcome": "l3",
        "ext.brokerDpopBindingLevel": "L3"
      }, this.correlationId);
      return "L3";
    }
    /**
     * Validates an L1 DPoP outcome that MSAL will sign with its local key.
     */
    validateDpopBrokerL1Outcome(request, normalizedRequestTokenType, normalizedResponse, bindingPreferenceSent) {
      if (normalizedResponse.proof !== void 0) {
        this.throwInvalidDpopResponse("conflicting_fields", "Malformed DPoP broker L1 response.");
      }
      if (normalizedRequestTokenType !== PlatformAuthTokenType.DPOP_WITH_PROOF.toLowerCase()) {
        this.throwInvalidDpopResponse("conflicting_fields", "Malformed DPoP broker L1 response.");
      }
      if (normalizedResponse.bindingAttested !== false && !(!bindingPreferenceSent && normalizedResponse.bindingAttested === void 0)) {
        this.throwInvalidDpopResponse("invalid_attestation", "Malformed DPoP broker L1 response.");
      }
      if (!request.reqCnf || !request.keyId) {
        this.throwInvalidDpopResponse("missing_l1_binding", "Malformed DPoP broker L1 response.");
      }
      this.performanceClient.addFields({
        "ext.brokerDpopOutcome": "l1",
        "ext.brokerDpopBindingLevel": "L1"
      }, this.correlationId);
      return "L1";
    }
    /**
     * Emits bounded failure telemetry and rejects an invalid DPoP response.
     */
    throwInvalidDpopResponse(failureReason, message) {
      this.performanceClient.addFields({
        "ext.brokerDpopOutcome": "invalid_response",
        "ext.brokerDpopFailureReason": failureReason
      }, this.correlationId);
      throw createAuthError(AuthErrorCodes_exports.unexpectedError, this.correlationId, message);
    }
    /**
     * Returns the broker proof or signs an L1 resource proof with the local key.
     * @param response - Broker response containing the access token and optional proof.
     * @param request - Broker request containing the proof context and local key.
     * @returns The resource proof for the broker access token.
     */
    generateDpopProof(response, request) {
      return __async(this, null, function* () {
        var _a, _b;
        const brokerProof = (_a = response.properties) == null ? void 0 : _a.DPoP;
        if (brokerProof !== void 0) {
          return brokerProof;
        }
        const dpopProofGenerator = new DpopProofGenerator(this.browserCrypto, this.tokenBindingKeyManager);
        const currentNonce = request.resourceRequestUri ? this.browserStorage.getDpopNonce(request.resourceRequestUri, this.correlationId) : void 0;
        return dpopProofGenerator.generateResourceProof({
          htu: request.resourceRequestUri,
          htm: request.resourceRequestMethod,
          accessToken: response.access_token,
          nonce: currentNonce != null ? currentNonce : (_b = request.extraParametersNoCache) == null ? void 0 : _b.pop_nonce
        }, request.keyId, this.correlationId);
      });
    }
    /**
     * Removes a generated DPoP request key and clears its request metadata.
     * @param request - Broker request whose generated key should be removed.
     */
    resetGeneratedDpopRequestKey(request) {
      return __async(this, null, function* () {
        if (!this.isDpopBrokerRequest(request) || !request.keyId) {
          return;
        }
        const cleanupMeasurement = this.performanceClient.startMeasurement(PlatformAuthDpopKeyCleanup, this.correlationId);
        this.performanceClient.incrementFields({ "ext.brokerDpopKeyCleanupAttemptCount": 1 }, this.correlationId);
        try {
          if (request.keyId && !(yield this.removeDpopKey(request.keyId))) {
            throw createAuthError(AuthErrorCodes_exports.unexpectedError, this.correlationId, "Failed to remove generated DPoP request key.");
          }
          this.performanceClient.addFields({
            "ext.brokerDpopKeyCleanupOutcome": "succeeded"
          }, this.correlationId);
          cleanupMeasurement.end({ success: true });
          request.keyId = void 0;
          request.reqCnf = void 0;
        } catch (error) {
          this.performanceClient.addFields({
            "ext.brokerDpopKeyCleanupOutcome": "failed"
          }, this.correlationId);
          this.performanceClient.incrementFields({ "ext.brokerDpopKeyCleanupFailureCount": 1 }, this.correlationId);
          cleanupMeasurement.end({ success: false }, error);
          throw error;
        }
      });
    }
    /**
     * Attempts to remove a generated DPoP request key without replacing an
     * existing operation error with a cleanup failure.
     * @param request - Broker request whose generated key should be removed.
     */
    resetGeneratedDpopRequestKeyBestEffort(request) {
      return __async(this, null, function* () {
        try {
          yield this.resetGeneratedDpopRequestKey(request);
        } catch (e) {
          this.logger.error("1kxxak", this.correlationId);
          this.performanceClient.incrementFields({ removeTokenBindingKeyFailure: 1 }, this.correlationId);
          request.keyId = void 0;
          request.reqCnf = void 0;
        }
      });
    }
    /**
     * Records that a DPoP request is about to be dispatched to the platform broker.
     * @param request - Broker request about to cross the provider boundary.
     */
    addDpopBrokerAttemptTelemetry(request) {
      if (!this.isDpopBrokerRequest(request)) {
        return;
      }
      this.performanceClient.addFields({
        "ext.brokerDpopAttempted": 1
      }, this.correlationId);
    }
    /**
     * Determines whether a request uses the DPoP broker protocol.
     * @param request - Broker request to inspect.
     * @returns Whether the request uses a DPoP token type.
     */
    isDpopBrokerRequest(request) {
      return this.isDpopBrokerTokenType(request.tokenType);
    }
    /**
     * Determines whether a token type represents a DPoP broker request.
     * @param tokenType - Token type to inspect.
     * @returns Whether the token type is a supported DPoP broker token type.
     */
    isDpopBrokerTokenType(tokenType) {
      const normalizedTokenType = tokenType == null ? void 0 : tokenType.trim().toLowerCase();
      return normalizedTokenType === PlatformAuthTokenType.DPOP_WITH_PROOF || normalizedTokenType === Constants_exports.AuthenticationScheme.DPOP.toLowerCase();
    }
    /**
     * Removes a DPoP key while reporting cleanup failures.
     * @param keyId - Identifier of the DPoP key to remove.
     * @returns Whether the key was removed successfully.
     */
    removeDpopKey(keyId) {
      return __async(this, null, function* () {
        try {
          yield this.tokenBindingKeyManager.removeTokenBindingKey(keyId, this.correlationId);
          return true;
        } catch (e) {
          this.logger.error("1w60e4", this.correlationId);
          return false;
        }
      });
    }
    getCanonicalAuthority(request) {
      return __async(this, null, function* () {
        const requestAuthority = request.authority || this.config.auth.authority;
        const { azureCloudOptions, account } = request;
        if (account) {
          yield getDiscoveredAuthority(
            this.config,
            this.correlationId,
            this.performanceClient,
            this.browserStorage,
            this.logger,
            requestAuthority,
            azureCloudOptions,
            void 0,
            // requestExtraQueryParameters
            account
          );
        }
        const canonicalAuthority = new UrlString(requestAuthority, this.correlationId);
        canonicalAuthority.validateAsUri();
        return canonicalAuthority;
      });
    }
    getPrompt(prompt) {
      switch (this.apiId) {
        case ApiId.ssoSilent:
        case ApiId.acquireTokenSilent_silentFlow:
          this.logger.trace("12n1y2", this.correlationId);
          return Constants_exports.PromptValue.NONE;
      }
      if (!prompt) {
        this.logger.trace("0uid1p", this.correlationId);
        return void 0;
      }
      switch (prompt) {
        case Constants_exports.PromptValue.NONE:
        case Constants_exports.PromptValue.CONSENT:
        case Constants_exports.PromptValue.LOGIN:
          this.logger.trace("0i0hco", this.correlationId);
          return prompt;
        default:
          this.logger.trace(`0w3tpw ${prompt}`, this.correlationId);
          throw createBrowserAuthError(nativePromptNotSupported, this.correlationId);
      }
    }
    /**
     * Handles extra broker request parameters.
     * @param request - Platform broker request.
     * @param embeddedClientId - Embedded application client identifier.
     */
    handleExtraBrokerParams(request, embeddedClientId) {
      var _a, _b, _c, _d, _f;
      const hasOwnParameter = (parameter) => Object.prototype.hasOwnProperty.call(request.extraParameters, parameter);
      const hasExtraBrokerParams = hasOwnParameter(AADServerParamKeys_exports.BROKER_CLIENT_ID) && hasOwnParameter(AADServerParamKeys_exports.BROKER_REDIRECT_URI) && hasOwnParameter(AADServerParamKeys_exports.CLIENT_ID);
      if (!embeddedClientId && !hasExtraBrokerParams) {
        return;
      }
      const childRedirectUri = request.redirectUri;
      const childClientId = embeddedClientId || ((_a = request.extraParameters) == null ? void 0 : _a[AADServerParamKeys_exports.CLIENT_ID]) || "";
      if (embeddedClientId) {
        request.redirectUri = this.config.auth.redirectUri;
      } else if (request.extraParameters) {
        request.redirectUri = request.extraParameters[AADServerParamKeys_exports.BROKER_REDIRECT_URI];
      }
      const _e = request.extraParameters || {}, {
        [_b = AADServerParamKeys_exports.BROKER_CLIENT_ID]: _brkClientId,
        [_c = AADServerParamKeys_exports.BROKER_REDIRECT_URI]: _brkRedirectUri,
        [_d = AADServerParamKeys_exports.CLIENT_ID]: _clientId
      } = _e, remainingExtraParameters = __objRest(_e, [
        __restKey(_b),
        __restKey(_c),
        __restKey(_d)
      ]);
      request.extraParameters = __spreadProps(__spreadValues({}, remainingExtraParameters), {
        child_client_id: childClientId,
        child_redirect_uri: childRedirectUri
      });
      (_f = this.performanceClient) == null ? void 0 : _f.addFields({
        embeddedClientId: childClientId,
        embeddedRedirectUri: childRedirectUri
      }, this.correlationId);
    }
  };
  PlatformAuthInteractionClient.MSAL_DPOP_KEY_STORAGE_LOCATION = PlatformAuthEnclave.SOFTWARE;

  // node_modules/@azure/msal-browser/dist/protocol/Authorize.mjs
  var clientDataAccountTypeMapping = /* @__PURE__ */ new Map([
    ["e", "AAD"],
    ["m", "MSA"]
  ]);
  function parseClientData(clientdata) {
    var _a, _b, _c, _d, _e;
    if (!clientdata) {
      return null;
    }
    try {
      const shouldDecode = /%(?:[0-9A-Fa-f]{2})/.test(clientdata);
      const decoded = shouldDecode ? decodeURIComponent(clientdata) : clientdata;
      const parts = decoded.split("|");
      if (parts.length < 5) {
        return null;
      }
      return {
        accountType: clientDataAccountTypeMapping.get(((_a = parts[0]) == null ? void 0 : _a.trim()) || "") || "",
        error: ((_b = parts[1]) == null ? void 0 : _b.trim()) || "",
        subError: ((_c = parts[2]) == null ? void 0 : _c.trim()) || "",
        cloudInstance: ((_d = parts[3]) == null ? void 0 : _d.trim()) || "",
        callerDataBoundary: ((_e = parts[4]) == null ? void 0 : _e.trim()) || ""
      };
    } catch (e) {
      return null;
    }
  }
  function instrumentClientData(response, correlationId, performanceClient) {
    const parsed = parseClientData(response.clientdata);
    (parsed == null ? void 0 : parsed.accountType) && performanceClient.addFields({ accountType: parsed.accountType }, correlationId);
    (parsed == null ? void 0 : parsed.error) && performanceClient.addFields({ serverErrorNo: parsed.error }, correlationId);
    (parsed == null ? void 0 : parsed.subError) && performanceClient.addFields({ serverSubErrorNo: parsed.subError }, correlationId);
  }
  function getStandardParameters(config, authority, request, logger, performanceClient) {
    return __async(this, null, function* () {
      var _a;
      const parameters = Authorize_exports.getStandardAuthorizeRequestParameters(__spreadProps(__spreadValues({}, config.auth), { authority }), __spreadProps(__spreadValues({}, request), {
        /*
         * Computed here rather than per flow so every authorize request
         * carries it — GET, POST and EAR, interactive and silent alike.
         * A request may assert it instead when the topology, rather than
         * the current window, is what makes the popup unreachable.
         */
        popupOriginCheckDone: (_a = request.popupOriginCheckDone) != null ? _a : computePocd(config) === 1
      }), logger, performanceClient);
      RequestParameterBuilder_exports.addLibraryInfo(parameters, {
        sku: BrowserConstants.MSAL_SKU,
        version: version2,
        os: "",
        cpu: ""
      });
      if (config.system.protocolMode !== ProtocolMode.OIDC) {
        RequestParameterBuilder_exports.addApplicationTelemetry(parameters, config.telemetry.application);
      }
      if (request.platformBroker) {
        RequestParameterBuilder_exports.addNativeBroker(parameters);
        performanceClient.addFields({
          isPlatformAuthorizeRequest: true
        }, request.correlationId);
        if (request.authenticationScheme === Constants_exports.AuthenticationScheme.POP && request.reqCnf) {
          RequestParameterBuilder_exports.addPopToken(parameters, request.reqCnf);
        }
      }
      if (request.authenticationScheme === Constants_exports.AuthenticationScheme.DPOP && !request.platformBroker && request.dpopJkt) {
        parameters.set(AADServerParamKeys_exports.DPOP_JKT, request.dpopJkt);
      }
      RequestParameterBuilder_exports.instrumentBrokerParams(parameters, request.correlationId, performanceClient);
      return parameters;
    });
  }
  function getAuthCodeRequestUrl(config, authority, request, logger, performanceClient) {
    return __async(this, null, function* () {
      if (!request.codeChallenge) {
        throw createClientConfigurationError(ClientConfigurationErrorCodes_exports.pkceParamsMissing, request.correlationId);
      }
      const parameters = yield invokeAsync(getStandardParameters, GetStandardParams, logger, performanceClient, request.correlationId)(config, authority, request, logger, performanceClient);
      RequestParameterBuilder_exports.addResponseType(parameters, Constants_exports.OAuthResponseType.CODE);
      RequestParameterBuilder_exports.addCodeChallengeParams(parameters, request.codeChallenge, Constants_exports.S256_CODE_CHALLENGE_METHOD);
      RequestParameterBuilder_exports.addExtraParameters(parameters, __spreadValues(__spreadValues({}, request.extraQueryParameters), request.extraParameters));
      return Authorize_exports.getAuthorizeUrl(authority, parameters);
    });
  }
  function getAuthorizeFormAction(authority, request, parameters) {
    const queryParams = /* @__PURE__ */ new Map();
    RequestParameterBuilder_exports.addExtraParameters(queryParams, request.extraQueryParameters || {});
    if (parameters.has(AADServerParamKeys_exports.POPUP_ORIGIN_CHECK_DONE)) {
      queryParams.delete(AADServerParamKeys_exports.POPUP_ORIGIN_CHECK_DONE);
    }
    RequestParameterBuilder_exports.addCorrelationId(queryParams, request.correlationId);
    return Authorize_exports.getAuthorizeUrl(authority, queryParams);
  }
  function initializeEarRequest(config, request, logger, performanceClient) {
    return __async(this, null, function* () {
      if (!config.experimental.enableAsymmetricEar) {
        const earJwk = yield invokeAsync(generateEarKey, GenerateEarKey, logger, performanceClient, request.correlationId)();
        return __spreadProps(__spreadValues({}, request), {
          earJwk,
          asymmetricEar: void 0
        });
      }
      try {
        const { privateJwk, publicJwk } = yield invokeAsync(generateAsymmetricEarKey, GenerateAsymmetricEarKey, logger, performanceClient, request.correlationId)();
        const apv = generateAsymmetricEarApv(publicJwk);
        const earJwk = base64Encode(JSON.stringify(publicJwk));
        return __spreadProps(__spreadValues({}, request), {
          earJwk,
          asymmetricEar: { privateJwk, apv }
        });
      } catch (error) {
        if (error instanceof AuthError) {
          throw error;
        }
        throw createBrowserAuthError(
          asymmetricEarKeyError,
          request.correlationId,
          "request_initialization_failed"
          /* AsymmetricEarSubErrors.RequestInitializationFailed */
        );
      }
    });
  }
  function getEARFormData(config, authority, request, logger, performanceClient) {
    return __async(this, null, function* () {
      if (!request.earJwk) {
        throw createBrowserAuthError(earJwkEmpty, request.correlationId);
      }
      const parameters = yield getStandardParameters(config, authority, request, logger, performanceClient);
      RequestParameterBuilder_exports.addResponseType(parameters, Constants_exports.OAuthResponseType.IDTOKEN_TOKEN_REFRESHTOKEN);
      try {
        RequestParameterBuilder_exports.addEARParameters(parameters, request.earJwk, request.asymmetricEar ? base64Encode(JSON.stringify({
          alg: "ECDH-ES",
          enc: "A256GCM",
          apv: request.asymmetricEar.apv
        })) : void 0);
      } catch (e) {
        throw createBrowserAuthError(
          asymmetricEarKeyError,
          request.correlationId,
          "request_encoding_failed"
          /* AsymmetricEarSubErrors.RequestEncodingFailed */
        );
      }
      RequestParameterBuilder_exports.addCodeChallengeParams(parameters, request.codeChallenge, Constants_exports.S256_CODE_CHALLENGE_METHOD);
      RequestParameterBuilder_exports.addExtraParameters(parameters, __spreadValues({}, request.extraParameters));
      const action = getAuthorizeFormAction(authority, request, parameters);
      return { action, fields: Object.fromEntries(parameters) };
    });
  }
  function getEARForm(frame, config, authority, request, logger, performanceClient) {
    return __async(this, null, function* () {
      const { action, fields } = yield getEARFormData(config, authority, request, logger, performanceClient);
      return createForm(frame, action, fields);
    });
  }
  function getCodeFormData(config, authority, request, logger, performanceClient) {
    return __async(this, null, function* () {
      const parameters = yield getStandardParameters(config, authority, request, logger, performanceClient);
      RequestParameterBuilder_exports.addResponseType(parameters, Constants_exports.OAuthResponseType.CODE);
      RequestParameterBuilder_exports.addCodeChallengeParams(parameters, request.codeChallenge, request.codeChallengeMethod || Constants_exports.S256_CODE_CHALLENGE_METHOD);
      RequestParameterBuilder_exports.addExtraParameters(parameters, __spreadValues({}, request.extraParameters));
      const action = getAuthorizeFormAction(authority, request, parameters);
      return { action, fields: Object.fromEntries(parameters) };
    });
  }
  function getCodeForm(frame, config, authority, request, logger, performanceClient) {
    return __async(this, null, function* () {
      const { action, fields } = yield getCodeFormData(config, authority, request, logger, performanceClient);
      return createForm(frame, action, fields);
    });
  }
  function createForm(frame, action, fields) {
    const form = frame.createElement("form");
    form.method = "post";
    form.action = action;
    Object.keys(fields).forEach((name3) => {
      const input = frame.createElement("input");
      input.hidden = true;
      input.name = name3;
      input.value = fields[name3];
      form.appendChild(input);
    });
    frame.body.appendChild(form);
    return form;
  }
  function handleResponsePlatformBroker(_0, _1, _2, _3, _4, _5, _6, _7, _8, _9) {
    return __async(this, arguments, function* (request, accountId, apiId, config, browserStorage, nativeStorage, eventHandler, logger, performanceClient, platformAuthProvider, tokenBindingKeyManager = new TokenBindingKeyManager(logger, performanceClient)) {
      logger.verbose("11qcow", request.correlationId);
      if (!platformAuthProvider) {
        throw createBrowserAuthError(nativeConnectionNotEstablished, request.correlationId);
      }
      const browserCrypto = new CryptoOps(logger, performanceClient);
      const nativeInteractionClient = new PlatformAuthInteractionClient(config, browserStorage, browserCrypto, logger, eventHandler, config.system.navigationClient, apiId, performanceClient, platformAuthProvider, accountId, nativeStorage, request.correlationId, tokenBindingKeyManager);
      const { userRequestState } = ProtocolUtils_exports.parseRequestState(browserCrypto.base64Decode, request.state, request.correlationId);
      const brokerRequest = __spreadProps(__spreadValues({}, request), {
        state: userRequestState,
        prompt: void 0
        // Server should handle the prompt, ideally native broker can do this part silently
      });
      delete brokerRequest.asymmetricEar;
      try {
        return yield invokeAsync(nativeInteractionClient.acquireToken.bind(nativeInteractionClient), NativeInteractionClientAcquireToken, logger, performanceClient, request.correlationId)(brokerRequest);
      } catch (e) {
        yield removeTokenBindingKeyOnFailure(request, tokenBindingKeyManager, logger, performanceClient);
        throw e;
      }
    });
  }
  function handleResponseCode(_0, _1, _2, _3, _4, _5, _6, _7, _8, _9, _10, _11) {
    return __async(this, arguments, function* (request, response, codeVerifier, apiId, config, authClient, browserStorage, nativeStorage, eventHandler, logger, performanceClient, platformAuthProvider, tokenBindingKeyManager = new TokenBindingKeyManager(logger, performanceClient)) {
      ThrottlingUtils.removeThrottle(browserStorage, config.auth.clientId, request);
      instrumentClientData(response, request.correlationId, performanceClient);
      if (response.accountId) {
        Authorize_exports.validateAuthorizationResponse(response, request.state, request.correlationId);
        return invokeAsync(handleResponsePlatformBroker, HandleResponsePlatformBroker, logger, performanceClient, request.correlationId)(request, response.accountId, apiId, config, browserStorage, nativeStorage, eventHandler, logger, performanceClient, platformAuthProvider, tokenBindingKeyManager);
      }
      const authCodeRequest = __spreadProps(__spreadValues({}, request), {
        code: response.code || "",
        codeVerifier
      });
      const interactionHandler = new InteractionHandler(authClient, browserStorage, authCodeRequest, logger, performanceClient);
      const result = yield invokeAsync(interactionHandler.handleCodeResponse.bind(interactionHandler), HandleCodeResponse, logger, performanceClient, request.correlationId)(response, request, apiId);
      return result;
    });
  }
  function handleResponseEAR(_0, _1, _2, _3, _4, _5, _6, _7, _8, _9, _10) {
    return __async(this, arguments, function* (request, response, apiId, config, authority, browserStorage, nativeStorage, eventHandler, logger, performanceClient, platformAuthProvider, tokenBindingKeyManager = new TokenBindingKeyManager(logger, performanceClient)) {
      ThrottlingUtils.removeThrottle(browserStorage, config.auth.clientId, request);
      instrumentClientData(response, request.correlationId, performanceClient);
      Authorize_exports.validateAuthorizationResponse(response, request.state, request.correlationId);
      if (!response.ear_jwe) {
        throw createBrowserAuthError(earJweEmpty, request.correlationId);
      }
      if (!request.earJwk) {
        throw createBrowserAuthError(earJwkEmpty, request.correlationId);
      }
      let plaintext;
      if (request.asymmetricEar) {
        plaintext = yield invokeAsync(decryptAsymmetricEarResponse, DecryptEarResponse, logger, performanceClient, request.correlationId)(request.asymmetricEar.privateJwk, request.asymmetricEar.apv, response.ear_jwe, request.asymmetricEar.apv, { logger, performanceClient, correlationId: request.correlationId });
      } else {
        plaintext = yield invokeAsync(decryptEarResponse, DecryptEarResponse, logger, performanceClient, request.correlationId)(request.earJwk, response.ear_jwe);
      }
      let decryptedData;
      try {
        decryptedData = JSON.parse(plaintext);
      } catch (e) {
        throw createBrowserAuthError(
          failedToDecryptEarResponse,
          request.correlationId,
          "invalid_decrypted_response_payload"
          /* AsymmetricEarSubErrors.InvalidDecryptedResponsePayload */
        );
      }
      if (decryptedData.accountId) {
        return invokeAsync(handleResponsePlatformBroker, HandleResponsePlatformBroker, logger, performanceClient, request.correlationId)(request, decryptedData.accountId, apiId, config, browserStorage, nativeStorage, eventHandler, logger, performanceClient, platformAuthProvider, tokenBindingKeyManager);
      }
      const responseHandler = new ResponseHandler(config.auth.clientId, browserStorage, new CryptoOps(logger, performanceClient), logger, performanceClient, null, null, tokenBindingKeyManager);
      responseHandler.validateTokenResponse(decryptedData, request.correlationId);
      const additionalData = {
        code: "",
        state: request.state,
        nonce: request.nonce,
        client_info: decryptedData.client_info,
        cloud_graph_host_name: decryptedData.cloud_graph_host_name,
        cloud_instance_host_name: decryptedData.cloud_instance_host_name,
        cloud_instance_name: decryptedData.cloud_instance_name,
        msgraph_host: decryptedData.msgraph_host
      };
      return yield invokeAsync(responseHandler.handleServerTokenResponse.bind(responseHandler), PerformanceEvents_exports.HandleServerTokenResponse, logger, performanceClient, request.correlationId)(decryptedData, authority, TimeUtils_exports.nowSeconds(), request, apiId, additionalData, void 0, void 0, void 0, void 0);
    });
  }

  // node_modules/@azure/msal-browser/dist/crypto/PkceGenerator.mjs
  var RANDOM_BYTE_ARR_LENGTH = 32;
  function generatePkceCodes(performanceClient, logger, correlationId) {
    return __async(this, null, function* () {
      const codeVerifier = invoke(generateCodeVerifier, GenerateCodeVerifier, logger, performanceClient, correlationId)(performanceClient, logger, correlationId);
      const codeChallenge = yield invokeAsync(generateCodeChallengeFromVerifier, GenerateCodeChallengeFromVerifier, logger, performanceClient, correlationId)(codeVerifier, performanceClient, logger, correlationId);
      return {
        verifier: codeVerifier,
        challenge: codeChallenge
      };
    });
  }
  function generateCodeVerifier(performanceClient, logger, correlationId) {
    try {
      const buffer = new Uint8Array(RANDOM_BYTE_ARR_LENGTH);
      invoke(getRandomValues, GetRandomValues, logger, performanceClient, correlationId)(buffer);
      const pkceCodeVerifierB64 = urlEncodeArr(buffer);
      return pkceCodeVerifierB64;
    } catch (e) {
      throw createBrowserAuthError(pkceNotCreated, correlationId);
    }
  }
  function generateCodeChallengeFromVerifier(pkceCodeVerifier, performanceClient, logger, correlationId) {
    return __async(this, null, function* () {
      try {
        const pkceHashedCodeVerifier = yield invokeAsync(sha256Digest, Sha256Digest, logger, performanceClient, correlationId)(pkceCodeVerifier);
        return urlEncodeArr(new Uint8Array(pkceHashedCodeVerifier));
      } catch (e) {
        throw createBrowserAuthError(pkceNotCreated, correlationId);
      }
    });
  }

  // node_modules/@azure/msal-browser/dist/navigation/NavigationClient.mjs
  var NavigationClient = class _NavigationClient {
    /**
     * Navigates to other pages within the same web application
     * @param url
     * @param options
     */
    navigateInternal(url, options) {
      return _NavigationClient.defaultNavigateWindow(url, options);
    }
    /**
     * Navigates to other pages outside the web application i.e. the Identity Provider
     * @param url
     * @param options
     */
    navigateExternal(url, options) {
      return _NavigationClient.defaultNavigateWindow(url, options);
    }
    /**
     * Default navigation implementation invoked by the internal and external functions
     * @param url
     * @param options
     */
    static defaultNavigateWindow(url, options) {
      if (options.noHistory) {
        window.location.replace(url);
      } else {
        window.location.assign(url);
      }
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          reject(createBrowserAuthError(timedOut, "", "failed_to_redirect"));
        }, options.timeout);
      });
    }
  };

  // node_modules/@azure/msal-browser/dist/network/FetchClient.mjs
  var MAX_FETCH_POST_RETRIES = 1;
  var RETRY_DELAY_MS = 100;
  var FetchClient = class {
    /**
     * Fetch Client for REST endpoints - Get request
     * @param url
     * @param headers
     * @param body
     */
    sendGetRequestAsync(url, options) {
      return __async(this, null, function* () {
        let response;
        let responseHeaders = {};
        let responseStatus = 0;
        const reqHeaders = getFetchHeaders(options);
        try {
          response = yield fetch(url, {
            method: HTTP_REQUEST_TYPE.GET,
            headers: reqHeaders
          });
        } catch (e) {
          throw createNetworkError(createBrowserAuthError(window.navigator.onLine ? getRequestFailed : noNetworkConnectivity2, ""), void 0, void 0, e);
        }
        responseHeaders = getHeaderDict(response.headers);
        try {
          responseStatus = response.status;
          return {
            headers: responseHeaders,
            body: yield response.json(),
            status: responseStatus
          };
        } catch (e) {
          throw createNetworkError(createBrowserAuthError(failedToParseResponse, ""), responseStatus, responseHeaders, e);
        }
      });
    }
    /**
     * Fetch Client for REST endpoints - Post request
     * @param url
     * @param headers
     * @param body
     */
    sendPostRequestAsync(url, options) {
      return __async(this, null, function* () {
        const reqBody = options && options.body || "";
        const reqHeaders = getFetchHeaders(options);
        const correlationId = options == null ? void 0 : options.correlationId;
        const performanceClient = options == null ? void 0 : options.performanceClient;
        let response;
        let lastError;
        for (let attempt = 1; attempt <= MAX_FETCH_POST_RETRIES + 1; attempt++) {
          try {
            response = yield fetch(url, {
              method: HTTP_REQUEST_TYPE.POST,
              headers: reqHeaders,
              body: reqBody
            });
            break;
          } catch (e) {
            lastError = e;
            if (!shouldRetryPostFetchError(lastError, attempt)) {
              throw createNetworkError(createBrowserAuthError(window.navigator.onLine !== false ? postRequestFailed2 : noNetworkConnectivity2, correlationId || ""), void 0, void 0, lastError);
            }
            yield new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
            if (correlationId) {
              performanceClient == null ? void 0 : performanceClient.incrementFields({ fetchRetryCount: 1 }, correlationId);
            }
          }
        }
        if (!response) {
          throw createNetworkError(createBrowserAuthError(window.navigator.onLine !== false ? postRequestFailed2 : noNetworkConnectivity2, correlationId || ""), void 0, void 0, lastError);
        }
        let responseStatus = 0;
        let responseHeaders = {};
        responseHeaders = getHeaderDict(response.headers);
        try {
          responseStatus = response.status;
          return {
            headers: responseHeaders,
            body: yield response.json(),
            status: responseStatus
          };
        } catch (e) {
          throw createNetworkError(createBrowserAuthError(failedToParseResponse, correlationId || ""), responseStatus, responseHeaders, e);
        }
      });
    }
  };
  function shouldRetryPostFetchError(error, attempt) {
    return attempt <= MAX_FETCH_POST_RETRIES && window.navigator.onLine !== false && error.name !== "AbortError";
  }
  function getFetchHeaders(options) {
    try {
      const headers = new Headers();
      if (!(options && options.headers)) {
        return headers;
      }
      const optionsHeaders = options.headers;
      Object.entries(optionsHeaders).forEach(([key, value]) => {
        headers.append(key, value);
      });
      return headers;
    } catch (e) {
      throw createNetworkError(createBrowserAuthError(failedToBuildHeaders, ""), void 0, void 0, e);
    }
  }
  function getHeaderDict(headers) {
    try {
      const headerDict = {};
      headers.forEach((value, key) => {
        headerDict[key] = value;
      });
      return headerDict;
    } catch (e) {
      throw createBrowserAuthError(failedToParseHeaders, "");
    }
  }

  // node_modules/@azure/msal-browser/dist/config/Configuration.mjs
  var DEFAULT_POPUP_TIMEOUT_MS = 6e4;
  var DEFAULT_IFRAME_TIMEOUT_MS = 1e4;
  var DEFAULT_REDIRECT_TIMEOUT_MS = 3e4;
  var DEFAULT_NATIVE_BROKER_HANDSHAKE_TIMEOUT_MS = 2e3;
  function buildConfiguration({ auth: userInputAuth, cache: userInputCache, system: userInputSystem, experimental: userInputExperimental, telemetry: userInputTelemetry }, isBrowserEnvironment) {
    var _a, _b, _c;
    const DEFAULT_AUTH_OPTIONS = {
      clientId: "",
      authority: `${Constants_exports.DEFAULT_AUTHORITY}`,
      knownAuthorities: [],
      cloudDiscoveryMetadata: "",
      authorityMetadata: "",
      redirectUri: typeof window !== "undefined" && window.location ? window.location.href.split("?")[0].split("#")[0] : "",
      postLogoutRedirectUri: "",
      popupRelayUri: "",
      popupRelayProtocolVersion: 1,
      clientCapabilities: [],
      OIDCOptions: {
        responseMode: Constants_exports.ResponseMode.FRAGMENT,
        defaultScopes: [
          Constants_exports.OPENID_SCOPE,
          Constants_exports.PROFILE_SCOPE,
          Constants_exports.OFFLINE_ACCESS_SCOPE
        ]
      },
      azureCloudOptions: {
        azureCloudInstance: AzureCloudInstance.None,
        tenant: ""
      },
      instanceAware: false,
      isMcp: false,
      verifySSO: false,
      // Legacy polling needs COOP omitted, so it implies asserting pocd=1.
      originCheck: !(userInputSystem == null ? void 0 : userInputSystem.enableLegacyPolling)
    };
    const DEFAULT_CACHE_OPTIONS = {
      cacheLocation: BrowserCacheLocation.SessionStorage,
      cacheRetentionDays: 5
    };
    const DEFAULT_LOGGER_OPTIONS = {
      // eslint-disable-next-line @typescript-eslint/no-empty-function
      loggerCallback: () => {
      },
      logLevel: LogLevel.Info,
      piiLoggingEnabled: false
    };
    const DEFAULT_BROWSER_SYSTEM_OPTIONS = __spreadProps(__spreadValues({}, DEFAULT_SYSTEM_OPTIONS), {
      loggerOptions: DEFAULT_LOGGER_OPTIONS,
      networkClient: isBrowserEnvironment ? new FetchClient() : StubbedNetworkModule,
      navigationClient: new NavigationClient(),
      popupBridgeTimeout: (userInputSystem == null ? void 0 : userInputSystem.popupBridgeTimeout) || DEFAULT_POPUP_TIMEOUT_MS,
      iframeBridgeTimeout: (userInputSystem == null ? void 0 : userInputSystem.iframeBridgeTimeout) || DEFAULT_IFRAME_TIMEOUT_MS,
      redirectNavigationTimeout: DEFAULT_REDIRECT_TIMEOUT_MS,
      allowRedirectInIframe: false,
      navigatePopups: true,
      allowPlatformBroker: (userInputSystem == null ? void 0 : userInputSystem.protocolMode) !== ProtocolMode.OIDC,
      nativeBrokerHandshakeTimeout: (userInputSystem == null ? void 0 : userInputSystem.nativeBrokerHandshakeTimeout) || DEFAULT_NATIVE_BROKER_HANDSHAKE_TIMEOUT_MS,
      protocolMode: ProtocolMode.AAD,
      serverTelemetryEnabled: false,
      enableLegacyPolling: false
    });
    const providedSystemOptions = __spreadProps(__spreadValues(__spreadValues({}, DEFAULT_BROWSER_SYSTEM_OPTIONS), userInputSystem), {
      allowPlatformBroker: (_a = userInputSystem == null ? void 0 : userInputSystem.allowPlatformBroker) != null ? _a : DEFAULT_BROWSER_SYSTEM_OPTIONS.allowPlatformBroker,
      loggerOptions: (userInputSystem == null ? void 0 : userInputSystem.loggerOptions) || DEFAULT_LOGGER_OPTIONS
    });
    const DEFAULT_TELEMETRY_OPTIONS2 = {
      application: {
        appName: "",
        appVersion: ""
      },
      client: new StubPerformanceClient()
    };
    const DEFAULT_EXPERIMENTAL_OPTIONS = {
      enableAsymmetricEar: false,
      iframeTimeoutTelemetry: false,
      allowPlatformBrokerWithDOM: false
    };
    let logger;
    const getLogger = () => {
      if (!logger) {
        logger = new Logger(providedSystemOptions.loggerOptions, name2, version2);
      }
      return logger;
    };
    if ((userInputSystem == null ? void 0 : userInputSystem.protocolMode) !== ProtocolMode.OIDC && (userInputAuth == null ? void 0 : userInputAuth.OIDCOptions)) {
      getLogger().warning(JSON.stringify(createClientConfigurationError(ClientConfigurationErrorCodes_exports.cannotSetOIDCOptions, "")), "");
    }
    if ((userInputSystem == null ? void 0 : userInputSystem.protocolMode) && userInputSystem.protocolMode === ProtocolMode.OIDC && (providedSystemOptions == null ? void 0 : providedSystemOptions.allowPlatformBroker)) {
      throw createClientConfigurationError(ClientConfigurationErrorCodes_exports.cannotAllowPlatformBroker, "");
    }
    if ((userInputSystem == null ? void 0 : userInputSystem.enableLegacyPolling) && (userInputAuth == null ? void 0 : userInputAuth.originCheck) === true) {
      getLogger().warning("buildConfiguration: system.enableLegacyPolling is true and auth.originCheck is explicitly true. Legacy polling requires pocd=1, which the origin check will not produce in an embedded context. Unset auth.originCheck to let legacy polling assert it.", "");
    }
    if (((_b = userInputAuth == null ? void 0 : userInputAuth.originCheck) != null ? _b : DEFAULT_AUTH_OPTIONS.originCheck) === false && typeof window !== "undefined" && !topOpenerIsSameOriginOrAbsent(window)) {
      getLogger().warning("buildConfiguration: auth.originCheck is disabled and the top-level window has a cross-origin opener. MSAL will assert pocd=1, so the STS omits Cross-Origin-Opener-Policy and that opener can reach the auth popup. The application is responsible for this risk.", "");
    }
    const overlayedConfig = {
      auth: __spreadProps(__spreadValues(__spreadValues({}, DEFAULT_AUTH_OPTIONS), userInputAuth), {
        OIDCOptions: __spreadValues(__spreadValues({}, DEFAULT_AUTH_OPTIONS.OIDCOptions), userInputAuth == null ? void 0 : userInputAuth.OIDCOptions)
      }),
      cache: __spreadValues(__spreadValues({}, DEFAULT_CACHE_OPTIONS), userInputCache),
      system: providedSystemOptions,
      experimental: __spreadProps(__spreadValues(__spreadValues({}, DEFAULT_EXPERIMENTAL_OPTIONS), userInputExperimental), {
        enableAsymmetricEar: (_c = userInputExperimental == null ? void 0 : userInputExperimental.enableAsymmetricEar) != null ? _c : false
      }),
      telemetry: __spreadValues(__spreadValues({}, DEFAULT_TELEMETRY_OPTIONS2), userInputTelemetry)
    };
    if (overlayedConfig.experimental.enableAsymmetricEar && overlayedConfig.system.protocolMode !== ProtocolMode.EAR) {
      const logger2 = new Logger(providedSystemOptions.loggerOptions, name2, version2);
      logger2.warning("07xxx7", "");
      overlayedConfig.experimental.enableAsymmetricEar = false;
    }
    return overlayedConfig;
  }

  // node_modules/@azure/msal-browser/dist/broker/nativeBroker/PlatformAuthExtensionHandler.mjs
  var PlatformAuthExtensionHandler = class _PlatformAuthExtensionHandler {
    constructor(logger, handshakeTimeoutMs, performanceClient, extensionId, correlationId) {
      this.logger = logger;
      this.handshakeTimeoutMs = handshakeTimeoutMs;
      this.extensionId = extensionId;
      this.resolvers = /* @__PURE__ */ new Map();
      this.handshakeResolvers = /* @__PURE__ */ new Map();
      this.messageChannel = new MessageChannel();
      this.windowListener = this.onWindowMessage.bind(this);
      this.performanceClient = performanceClient;
      this.correlationId = correlationId || createNewGuid();
      this.handshakeEvent = this.performanceClient.startMeasurement(NativeMessageHandlerHandshake, this.correlationId);
      this.platformAuthType = PlatformAuthConstants.PLATFORM_EXTENSION_PROVIDER;
    }
    /**
     * Sends a given message to the extension and resolves with the extension response
     * @param request
     */
    sendMessage(request) {
      return __async(this, null, function* () {
        const correlationId = this.getCorrelationId(request.correlationId);
        const sendMessageMeasurement = this.performanceClient.startMeasurement(PlatformAuthExtensionGetToken, correlationId);
        sendMessageMeasurement.add({
          platformAuthProviderType: this.platformAuthType
        });
        this.logger.trace(`0on4p2 ${this.platformAuthType}`, correlationId);
        try {
          const extensionRequest = __spreadValues({}, request);
          delete extensionRequest.resourceRequestMethod;
          delete extensionRequest.resourceRequestUri;
          delete extensionRequest.bindingPreferenceSent;
          const messageBody = {
            method: NativeExtensionMethod.GetToken,
            request: extensionRequest
          };
          const req = {
            channel: PlatformAuthConstants.CHANNEL_ID,
            extensionId: this.extensionId,
            responseId: createNewGuid(),
            body: messageBody
          };
          this.logger.trace(`1qadfi ${this.platformAuthType}`, correlationId);
          this.messageChannel.port1.postMessage(req);
          request.bindingPreferenceSent = extensionRequest.preferBinding !== void 0;
          const response = yield new Promise((resolve, reject) => {
            this.resolvers.set(req.responseId, {
              resolve,
              reject,
              correlationId
            });
          });
          const validatedResponse = this.validatePlatformBrokerResponse(response, correlationId);
          sendMessageMeasurement.end({
            success: true,
            platformAuthProviderType: this.platformAuthType
          });
          return validatedResponse;
        } catch (e) {
          sendMessageMeasurement.end({
            success: false,
            platformAuthProviderType: this.platformAuthType
          }, e);
          throw e;
        }
      });
    }
    /**
     * Returns an instance of the MessageHandler that has successfully established a connection with an extension
     * @param {Logger} logger
     * @param {number} handshakeTimeoutMs
     * @param {IPerformanceClient} performanceClient
     * @param {ICrypto} crypto
     */
    static createProvider(logger, handshakeTimeoutMs, performanceClient, correlationId) {
      return __async(this, null, function* () {
        logger.trace("15zfnw", correlationId);
        const createProviderMeasurement = performanceClient.startMeasurement(PlatformAuthExtensionCreateProvider, correlationId);
        try {
          const preferredProvider = new _PlatformAuthExtensionHandler(logger, handshakeTimeoutMs, performanceClient, PlatformAuthConstants.PREFERRED_EXTENSION_ID, correlationId);
          yield preferredProvider.sendHandshakeRequest();
          createProviderMeasurement.add({
            platformAuthProviderAvailable: true,
            platformAuthProviderType: PlatformAuthConstants.PLATFORM_EXTENSION_PROVIDER
          });
          createProviderMeasurement.end({
            platformAuthProviderAvailable: true,
            platformAuthProviderType: PlatformAuthConstants.PLATFORM_EXTENSION_PROVIDER
          });
          return preferredProvider;
        } catch (e) {
          try {
            const backupProvider = new _PlatformAuthExtensionHandler(logger, handshakeTimeoutMs, performanceClient, void 0, correlationId);
            yield backupProvider.sendHandshakeRequest();
            createProviderMeasurement.add({
              platformAuthProviderAvailable: true,
              platformAuthProviderType: PlatformAuthConstants.PLATFORM_EXTENSION_PROVIDER
            });
            createProviderMeasurement.end({
              platformAuthProviderAvailable: true,
              platformAuthProviderType: PlatformAuthConstants.PLATFORM_EXTENSION_PROVIDER
            });
            return backupProvider;
          } catch (backupError) {
            createProviderMeasurement.add({
              platformAuthProviderAvailable: false
            });
            createProviderMeasurement.end({
              platformAuthProviderAvailable: false
            }, backupError);
            throw backupError;
          }
        }
      });
    }
    /**
     * Send handshake request helper.
     */
    sendHandshakeRequest() {
      return __async(this, null, function* () {
        this.logger.trace(`1dpg9o ${this.platformAuthType}`, this.correlationId);
        window.addEventListener("message", this.windowListener, false);
        const req = {
          channel: PlatformAuthConstants.CHANNEL_ID,
          extensionId: this.extensionId,
          responseId: createNewGuid(),
          body: {
            method: NativeExtensionMethod.HandshakeRequest
          }
        };
        this.handshakeEvent.add({
          extensionId: this.extensionId,
          extensionHandshakeTimeoutMs: this.handshakeTimeoutMs,
          platformAuthRequestCorrelationId: this.correlationId
        });
        this.messageChannel.port1.onmessage = (event) => {
          this.onChannelMessage(event);
        };
        window.postMessage(req, window.origin, [this.messageChannel.port2]);
        return new Promise((resolve, reject) => {
          this.handshakeResolvers.set(req.responseId, {
            resolve,
            reject,
            correlationId: this.correlationId
          });
          this.timeoutId = window.setTimeout(() => {
            window.removeEventListener("message", this.windowListener, false);
            this.messageChannel.port1.close();
            this.messageChannel.port2.close();
            this.handshakeEvent.add({
              extensionHandshakeTimedOut: true
            });
            this.handshakeEvent.end({
              extensionHandshakeTimedOut: true,
              success: false
            });
            reject(createBrowserAuthError(nativeHandshakeTimeout, this.correlationId));
            this.handshakeResolvers.delete(req.responseId);
          }, this.handshakeTimeoutMs);
        });
      });
    }
    /**
     * Invoked when a message is posted to the window. If a handshake request is received it means the extension is not installed.
     * @param event
     */
    onWindowMessage(event) {
      let correlationId = createGuid();
      this.logger.trace(`0jpn5u ${this.platformAuthType}`, correlationId);
      if (event.source !== window) {
        return;
      }
      const request = event.data;
      if (!request.channel || request.channel !== PlatformAuthConstants.CHANNEL_ID) {
        return;
      }
      if (request.extensionId && request.extensionId !== this.extensionId) {
        return;
      }
      if (request.body.method === NativeExtensionMethod.HandshakeRequest) {
        const handshakeResolver = this.handshakeResolvers.get(request.responseId);
        if (!handshakeResolver) {
          this.logger.trace(`07buhm ${this.platformAuthType} ${request.responseId}`, correlationId);
          return;
        }
        correlationId = handshakeResolver.correlationId;
        this.logger.verbose(request.extensionId ? `0xrkug ${request.extensionId}` : "No extension installed", correlationId);
        clearTimeout(this.timeoutId);
        this.messageChannel.port1.close();
        this.messageChannel.port2.close();
        window.removeEventListener("message", this.windowListener, false);
        this.handshakeEvent.add({
          extensionInstalled: false
        });
        this.handshakeEvent.end({
          success: false,
          extensionInstalled: false
        });
        handshakeResolver.reject(createBrowserAuthError(nativeExtensionNotInstalled, correlationId));
        this.handshakeResolvers.delete(request.responseId);
      }
    }
    /**
     * Invoked when a message is received from the extension on the MessageChannel port
     * @param event
     */
    onChannelMessage(event) {
      var _a;
      const request = event.data;
      const responseId = request == null ? void 0 : request.responseId;
      const resolver = responseId ? this.resolvers.get(responseId) : void 0;
      const handshakeResolver = responseId ? this.handshakeResolvers.get(responseId) : void 0;
      const correlationId = (resolver == null ? void 0 : resolver.correlationId) || (handshakeResolver == null ? void 0 : handshakeResolver.correlationId) || createGuid();
      this.logger.trace(`1py8yf ${this.platformAuthType}`, correlationId);
      try {
        const method = request.body.method;
        if (method === NativeExtensionMethod.Response) {
          if (!resolver) {
            return;
          }
          try {
            const response = request.body.response;
            this.logger.trace(`19hpgm ${this.platformAuthType}`, correlationId);
            if (response.status !== "Success") {
              resolver.reject(createNativeAuthError(response.code, correlationId, response.description, response.ext));
            } else if (response.result) {
              if (response.result["code"]) {
                resolver.reject(createNativeAuthError(response.result["code"], correlationId, response.result["description"], response.result["ext"]));
              } else {
                resolver.resolve(response.result);
              }
            } else {
              throw createAuthError(AuthErrorCodes_exports.unexpectedError, correlationId, "Event does not contain result.");
            }
          } finally {
            this.resolvers.delete(request.responseId);
          }
        } else if (method === NativeExtensionMethod.HandshakeResponse) {
          if (!handshakeResolver) {
            this.logger.trace(`082qnt ${this.platformAuthType} ${request.responseId}`, correlationId);
            return;
          }
          clearTimeout(this.timeoutId);
          window.removeEventListener("message", this.windowListener, false);
          this.extensionId = request.extensionId;
          this.extensionVersion = (_a = request.body.version) == null ? void 0 : _a.toString();
          this.logger.verbose(`0yf5ib ${this.platformAuthType} ${this.extensionId}`, correlationId);
          this.handshakeEvent.add({
            extensionId: this.extensionId,
            extensionVersion: this.extensionVersion,
            extensionInstalled: true
          });
          this.handshakeEvent.end({
            extensionId: this.extensionId,
            extensionVersion: this.extensionVersion,
            extensionInstalled: true,
            success: true
          });
          handshakeResolver.resolve();
          this.handshakeResolvers.delete(request.responseId);
        } else if (resolver) {
          this.resolvers.delete(request.responseId);
          resolver.reject(createAuthError(AuthErrorCodes_exports.unexpectedError, correlationId, "Extension response contains an unexpected method."));
        }
      } catch (err) {
        this.logger.error("0xf978", correlationId);
        this.logger.errorPii(`04i99o ${err}`, correlationId);
        this.logger.errorPii(`0xdvsy ${event}`, correlationId);
        if (resolver) {
          this.resolvers.delete(responseId);
          resolver.reject(err instanceof AuthError ? err : createAuthError(AuthErrorCodes_exports.unexpectedError, correlationId, "Unable to parse extension response."));
        } else if (handshakeResolver) {
          clearTimeout(this.timeoutId);
          window.removeEventListener("message", this.windowListener, false);
          this.messageChannel.port1.close();
          this.messageChannel.port2.close();
          this.handshakeEvent.end({
            success: false
          });
          this.handshakeResolvers.delete(responseId);
          handshakeResolver.reject(err);
        }
      }
    }
    /**
     * Validates native platform response before processing
     * @param response
     */
    validatePlatformBrokerResponse(response, correlationId) {
      const responseCorrelationId = this.getCorrelationId(correlationId);
      const validationMeasurement = this.performanceClient.startMeasurement(PlatformAuthExtensionValidateResponse, responseCorrelationId);
      if (response && Object.prototype.hasOwnProperty.call(response, "access_token") && Object.prototype.hasOwnProperty.call(response, "id_token") && Object.prototype.hasOwnProperty.call(response, "client_info") && Object.prototype.hasOwnProperty.call(response, "account") && Object.prototype.hasOwnProperty.call(response, "scope") && Object.prototype.hasOwnProperty.call(response, "expires_in")) {
        const validatedResponse = response;
        validationMeasurement.end({
          success: true,
          platformAuthProviderType: this.platformAuthType
        });
        return validatedResponse;
      } else {
        const error = createAuthError(AuthErrorCodes_exports.unexpectedError, responseCorrelationId, "Response missing expected properties.");
        validationMeasurement.end({
          success: false,
          platformAuthProviderType: this.platformAuthType
        }, error);
        throw error;
      }
    }
    getCorrelationId(correlationId) {
      return correlationId || this.correlationId;
    }
    /**
     * Returns the Id for the browser extension this handler is communicating with
     * @returns
     */
    getExtensionId() {
      return this.extensionId;
    }
    /**
     * Returns the version for the browser extension this handler is communicating with
     * @returns
     */
    getExtensionVersion() {
      return this.extensionVersion;
    }
    getExtensionName() {
      var _a;
      return this.getExtensionId() === PlatformAuthConstants.PREFERRED_EXTENSION_ID ? "chrome" : ((_a = this.getExtensionId()) == null ? void 0 : _a.length) ? "unknown" : void 0;
    }
  };

  // node_modules/@azure/msal-browser/dist/broker/nativeBroker/PlatformAuthDOMHandler.mjs
  var PlatformAuthDOMHandler = class _PlatformAuthDOMHandler {
    constructor(logger, performanceClient, correlationId) {
      this.logger = logger;
      this.performanceClient = performanceClient;
      this.correlationId = correlationId;
      this.platformAuthType = PlatformAuthConstants.PLATFORM_DOM_PROVIDER;
    }
    static createProvider(logger, performanceClient, correlationId) {
      return __async(this, null, function* () {
        logger.trace("12mj4a", correlationId);
        const createProviderMeasurement = performanceClient.startMeasurement(PlatformAuthDOMCreateProvider, correlationId);
        try {
          const platformAuthentication = window.navigator.platformAuthentication;
          if (!platformAuthentication) {
            createProviderMeasurement.add({
              platformAuthProviderAvailable: false
            });
            createProviderMeasurement.end({
              platformAuthProviderAvailable: false
            });
            return void 0;
          }
          const supportedContracts = yield invokeAsync(platformAuthentication.getSupportedContracts.bind(platformAuthentication), PlatformAuthDOMGetSupportedContracts, logger, performanceClient, correlationId)(PlatformAuthConstants.MICROSOFT_ENTRA_BROKERID);
          const contractSupported = supportedContracts == null ? void 0 : supportedContracts.includes(PlatformAuthConstants.PLATFORM_DOM_APIS);
          if (contractSupported) {
            logger.trace("1h5q1r", correlationId);
            createProviderMeasurement.add({
              platformAuthProviderAvailable: true,
              platformAuthProviderType: PlatformAuthConstants.PLATFORM_DOM_PROVIDER
            });
            createProviderMeasurement.end({
              platformAuthProviderAvailable: true,
              platformAuthProviderType: PlatformAuthConstants.PLATFORM_DOM_PROVIDER
            });
            return new _PlatformAuthDOMHandler(logger, performanceClient, correlationId);
          }
          createProviderMeasurement.add({
            platformAuthProviderAvailable: false
          });
          createProviderMeasurement.end({
            platformAuthProviderAvailable: false
          });
          return void 0;
        } catch (e) {
          createProviderMeasurement.add({
            platformAuthProviderAvailable: false
          });
          createProviderMeasurement.end({
            platformAuthProviderAvailable: false
          }, e);
          throw e;
        }
      });
    }
    /**
     * Returns the Id for the broker extension this handler is communicating with
     * @returns
     */
    getExtensionId() {
      return PlatformAuthConstants.MICROSOFT_ENTRA_BROKERID;
    }
    getExtensionVersion() {
      return "";
    }
    getExtensionName() {
      return PlatformAuthConstants.DOM_API_NAME;
    }
    /**
     * Send token request to platform broker via browser DOM API
     * @param request
     * @returns
     */
    sendMessage(request) {
      return __async(this, null, function* () {
        const correlationId = this.getCorrelationId(request.correlationId);
        const sendMessageMeasurement = this.performanceClient.startMeasurement(PlatformAuthDOMGetToken, correlationId);
        sendMessageMeasurement.add({
          platformAuthProviderType: this.platformAuthType
        });
        this.logger.trace(`02bcil ${this.platformAuthType}`, correlationId);
        try {
          const platformDOMRequest = invoke(this.initializePlatformDOMRequest.bind(this), PlatformAuthDOMInitializeRequest, this.logger, this.performanceClient, correlationId)(request);
          request.bindingPreferenceSent = platformDOMRequest.preferBinding !== void 0;
          const response = (
            // @ts-ignore
            yield window.navigator.platformAuthentication.executeGetToken(platformDOMRequest)
          );
          const validatedResponse = this.validatePlatformBrokerResponse(response, correlationId);
          sendMessageMeasurement.end({
            success: true,
            platformAuthProviderType: this.platformAuthType
          });
          return validatedResponse;
        } catch (e) {
          this.logger.error(`11im7g ${this.platformAuthType}`, correlationId);
          sendMessageMeasurement.end({
            success: false,
            platformAuthProviderType: this.platformAuthType
          }, e);
          throw e;
        }
      });
    }
    initializePlatformDOMRequest(request) {
      var _b, _c;
      const _a = request, { accountId, clientId, authority, scope, redirectUri, correlationId, state, preferBinding, enclave, reqCnf, extraParametersNoCache, extraParameters } = _a, remainingProperties = __objRest(_a, ["accountId", "clientId", "authority", "scope", "redirectUri", "correlationId", "state", "preferBinding", "enclave", "reqCnf", "extraParametersNoCache", "extraParameters"]);
      const requestCorrelationId = this.getCorrelationId(correlationId);
      this.logger.trace(`15d6yv ${this.platformAuthType}`, requestCorrelationId);
      delete remainingProperties.resourceRequestMethod;
      delete remainingProperties.resourceRequestUri;
      delete remainingProperties.bindingPreferenceSent;
      const validExtraParameters = this.getDOMExtraParams(remainingProperties, requestCorrelationId);
      const platformDOMRequest = {
        accountId,
        brokerId: this.getExtensionId(),
        authority,
        clientId,
        correlationId: requestCorrelationId,
        extraParameters: __spreadValues(__spreadValues({}, extraParameters), validExtraParameters),
        isSecurityTokenService: false,
        redirectUri,
        scope,
        state,
        preferBinding,
        enclave,
        requestConfirmation: reqCnf,
        extraParametersNoCache: extraParametersNoCache && __spreadValues({}, extraParametersNoCache)
      };
      (_b = platformDOMRequest.extraParameters) == null ? true : delete _b.bindingPreferenceSent;
      (_c = platformDOMRequest.extraParametersNoCache) == null ? true : delete _c.bindingPreferenceSent;
      return platformDOMRequest;
    }
    validatePlatformBrokerResponse(response, correlationId) {
      const validationMeasurement = this.performanceClient.startMeasurement(PlatformAuthDOMValidateResponse, correlationId);
      const requiredKeys = [
        "accessToken",
        "idToken",
        "clientInfo",
        "account",
        "scopes",
        "expiresIn"
      ];
      const isValid = response && requiredKeys.every((key) => Object.prototype.hasOwnProperty.call(response, key));
      if (response && Object.prototype.hasOwnProperty.call(response, "isSuccess")) {
        if (isValid && response.isSuccess === true) {
          this.logger.trace(`0h4vei ${this.platformAuthType}`, correlationId);
          try {
            const validatedResponse = this.convertToPlatformBrokerResponse(response, correlationId);
            validationMeasurement.end({
              success: true,
              platformAuthProviderType: this.platformAuthType
            });
            return validatedResponse;
          } catch (e) {
            validationMeasurement.end({
              success: false,
              platformAuthProviderType: this.platformAuthType
            }, e);
            throw e;
          }
        } else if (Object.prototype.hasOwnProperty.call(response, "error")) {
          const errorResponse = response;
          if (errorResponse.isSuccess === false && errorResponse.error && errorResponse.error.code) {
            this.logger.trace(`0g92vm ${this.platformAuthType}`, correlationId);
            const nativeAuthError = createNativeAuthError(errorResponse.error.code, correlationId, errorResponse.error.description, {
              error: parseInt(errorResponse.error.errorCode),
              protocol_error: errorResponse.error.protocolError,
              status: errorResponse.error.status,
              properties: errorResponse.error.properties
            });
            validationMeasurement.end({
              success: false,
              platformAuthProviderType: this.platformAuthType,
              brokerErrorName: errorResponse.error.code,
              brokerErrorCode: errorResponse.error.errorCode
            }, nativeAuthError);
            throw nativeAuthError;
          }
        }
      }
      const error = createAuthError(AuthErrorCodes_exports.unexpectedError, correlationId, "Response missing expected properties.");
      validationMeasurement.end({
        success: false,
        platformAuthProviderType: this.platformAuthType
      }, error);
      throw error;
    }
    getCorrelationId(correlationId) {
      return correlationId || this.correlationId;
    }
    convertToPlatformBrokerResponse(response, correlationId) {
      var _a;
      this.logger.trace(`14913t ${this.platformAuthType}`, correlationId);
      const responseProperties = response.properties || {};
      const nativeResponse = {
        access_token: response.accessToken,
        id_token: response.idToken,
        client_info: response.clientInfo,
        account: response.account,
        expires_in: response.expiresIn,
        scope: response.scopes,
        state: response.state || "",
        properties: responseProperties,
        extendedLifetimeToken: (_a = response.extendedLifetimeToken) != null ? _a : false,
        shr: response.proofOfPossessionPayload
      };
      return nativeResponse;
    }
    getDOMExtraParams(extraParameters, correlationId) {
      try {
        const stringifiedProperties = {};
        for (const [key, value] of Object.entries(extraParameters)) {
          if (!value) {
            continue;
          }
          if (typeof value === "object") {
            stringifiedProperties[key] = JSON.stringify(value);
          } else {
            stringifiedProperties[key] = String(value);
          }
        }
        return stringifiedProperties;
      } catch (e) {
        this.logger.error(`0eu9o3 ${this.platformAuthType}`, correlationId);
        this.logger.errorPii(`17rpl5 ${this.platformAuthType} ${e}`, correlationId);
        return {};
      }
    }
  };

  // node_modules/@azure/msal-browser/dist/broker/nativeBroker/PlatformAuthProvider.mjs
  function getPlatformAuthProvider(logger, performanceClient, correlationId, nativeBrokerHandshakeTimeout, enablePlatformBrokerDOMSupport) {
    return __async(this, null, function* () {
      logger.trace("134j0v", correlationId);
      const discoveryMeasurement = performanceClient.startMeasurement(PlatformAuthProviderDiscovery, correlationId);
      logger.trace(`04c81g ${enablePlatformBrokerDOMSupport}`, correlationId);
      let platformAuthProvider;
      try {
        if (enablePlatformBrokerDOMSupport) {
          try {
            platformAuthProvider = yield PlatformAuthDOMHandler.createProvider(logger, performanceClient, correlationId);
          } catch (e) {
            logger.trace("1ij09j", correlationId);
          }
          if (platformAuthProvider) {
            discoveryMeasurement.add({
              platformAuthProviderType: PlatformAuthConstants.PLATFORM_DOM_PROVIDER
            });
            discoveryMeasurement.end({
              success: true,
              platformAuthProviderType: PlatformAuthConstants.PLATFORM_DOM_PROVIDER
            });
            return platformAuthProvider;
          }
        }
        logger.trace("0l3na8", correlationId);
        platformAuthProvider = yield PlatformAuthExtensionHandler.createProvider(logger, nativeBrokerHandshakeTimeout || DEFAULT_NATIVE_BROKER_HANDSHAKE_TIMEOUT_MS, performanceClient, correlationId);
        if (platformAuthProvider) {
          discoveryMeasurement.add({
            platformAuthProviderType: PlatformAuthConstants.PLATFORM_EXTENSION_PROVIDER
          });
        }
        discoveryMeasurement.end({
          success: !!platformAuthProvider,
          platformAuthProviderType: platformAuthProvider ? PlatformAuthConstants.PLATFORM_EXTENSION_PROVIDER : void 0
        });
      } catch (e) {
        logger.trace("0icbd7", e);
        discoveryMeasurement.end({
          success: false
        }, e);
      }
      return platformAuthProvider;
    });
  }
  function isPlatformAuthAllowed(config, logger, correlationId, platformAuthProvider, authenticationScheme, performanceClient) {
    logger.trace("0uko3r", correlationId);
    const schemeSupported = !authenticationScheme || authenticationScheme === Constants_exports.AuthenticationScheme.BEARER || authenticationScheme === Constants_exports.AuthenticationScheme.POP || authenticationScheme === Constants_exports.AuthenticationScheme.DPOP;
    const fields = __spreadValues({
      allowPlatformBroker: config.system.allowPlatformBroker
    }, config.system.allowPlatformBroker && {
      platformAuthProviderType: platformAuthProvider instanceof PlatformAuthDOMHandler ? PlatformAuthConstants.PLATFORM_DOM_PROVIDER : platformAuthProvider ? PlatformAuthConstants.PLATFORM_EXTENSION_PROVIDER : void 0
    });
    performanceClient == null ? void 0 : performanceClient.addFields(fields, correlationId);
    if (!config.system.allowPlatformBroker && config.experimental.allowPlatformBrokerWithDOM) {
      throw createClientConfigurationError(ClientConfigurationErrorCodes_exports.invalidPlatformBrokerConfiguration, "");
    }
    if (!config.system.allowPlatformBroker) {
      logger.trace("04hozs", correlationId);
      return false;
    }
    if (!platformAuthProvider) {
      logger.trace("0kvv1r", correlationId);
      return false;
    }
    if (!schemeSupported) {
      logger.trace("1dd2nh", correlationId);
      return false;
    }
    logger.trace("18tev1", correlationId);
    return true;
  }

  // node_modules/@azure/msal-browser/dist/interaction_client/PopupClient.mjs
  var PopupClient = class extends StandardInteractionClient {
    constructor(config, storageImpl, browserCrypto, logger, eventHandler, navigationClient, performanceClient, nativeStorageImpl, correlationId, platformAuthHandler, waitForPopupResponseHook, tokenBindingKeyManager) {
      super(config, storageImpl, browserCrypto, logger, eventHandler, navigationClient, performanceClient, correlationId, platformAuthHandler, tokenBindingKeyManager);
      this.nativeStorage = nativeStorageImpl;
      this.eventHandler = eventHandler;
      this.waitForPopupResponseHook = waitForPopupResponseHook;
    }
    /**
     * Acquires tokens by opening a popup window to the /authorize endpoint of the authority
     * @param request
     * @param pkceCodes
     */
    acquireToken(request, pkceCodes) {
      var _a;
      let popupParams = void 0;
      try {
        const popupName = this.generatePopupName(request.scopes || Constants_exports.OIDC_DEFAULT_SCOPES, request.authority || this.config.auth.authority);
        popupParams = {
          popupName,
          popupWindowAttributes: request.popupWindowAttributes || {},
          popupWindowParent: (_a = request.popupWindowParent) != null ? _a : window
        };
        this.performanceClient.addFields({ isAsyncPopup: !this.config.system.navigatePopups }, this.correlationId);
        if (!this.config.system.navigatePopups) {
          this.logger.verbose("162h4u", this.correlationId);
          return this.acquireTokenPopupAsync(request, popupParams, pkceCodes);
        } else {
          const validatedRequest = __spreadProps(__spreadValues({}, request), {
            httpMethod: validateRequestMethod(request, this.config.system.protocolMode)
          });
          this.logger.verbose("1f9ok3", this.correlationId);
          popupParams.popup = this.openSizedPopup("about:blank", popupParams);
          return this.acquireTokenPopupAsync(validatedRequest, popupParams, pkceCodes);
        }
      } catch (e) {
        return Promise.reject(e);
      }
    }
    /**
     * Clears local cache for the current user then opens a popup window prompting the user to sign-out of the server
     * @param logoutRequest
     */
    logout(logoutRequest) {
      var _a, _b;
      try {
        this.logger.verbose("068rup", this.correlationId);
        const validLogoutRequest = this.initializeLogoutRequest(logoutRequest);
        const popupParams = {
          popupName: this.generateLogoutPopupName(validLogoutRequest),
          popupWindowAttributes: (logoutRequest == null ? void 0 : logoutRequest.popupWindowAttributes) || {},
          popupWindowParent: (_a = logoutRequest == null ? void 0 : logoutRequest.popupWindowParent) != null ? _a : window
        };
        validLogoutRequest.popupOriginCheckDone = (_b = this.getPopupOriginCheckDone(popupParams.popupWindowParent)) != null ? _b : validLogoutRequest.popupOriginCheckDone;
        const authority = logoutRequest && logoutRequest.authority;
        const mainWindowRedirectUri = logoutRequest && logoutRequest.mainWindowRedirectUri;
        if (!this.config.system.navigatePopups) {
          this.logger.verbose("1phd8u", this.correlationId);
          return this.logoutPopupAsync(validLogoutRequest, popupParams, authority, mainWindowRedirectUri);
        } else {
          this.logger.verbose("1a28da", this.correlationId);
          popupParams.popup = this.openSizedPopup("about:blank", popupParams);
          return this.logoutPopupAsync(validLogoutRequest, popupParams, authority, mainWindowRedirectUri);
        }
      } catch (e) {
        return Promise.reject(e);
      }
    }
    /**
     * Helper which obtains an access_token for your API via opening a popup window in the user's browser
     * @param request
     * @param popupParams
     * @param pkceCodes
     *
     * @returns A promise that is fulfilled when this function has completed, or rejected if an error was raised.
     */
    acquireTokenPopupAsync(request, popupParams, pkceCodes) {
      return __async(this, null, function* () {
        this.logger.verbose("1g77pg", this.correlationId);
        const validRequest = yield invokeAsync(initializeAuthorizationRequest, StandardInteractionClientInitializeAuthorizationRequest, this.logger, this.performanceClient, this.correlationId)(request, InteractionType.Popup, this.config, this.browserCrypto, this.browserStorage, this.logger, this.performanceClient, this.correlationId);
        if (popupParams.popup) {
          preconnect(validRequest.authority);
        }
        const isPlatformBroker = isPlatformAuthAllowed(this.config, this.logger, this.correlationId, this.platformAuthProvider, request.authenticationScheme);
        validRequest.platformBroker = isPlatformBroker;
        if (shouldUseEar(this.config.system.protocolMode, this.logger, this.performanceClient, this.correlationId)) {
          return this.executeEarFlow(validRequest, popupParams, pkceCodes);
        } else {
          return this.executeCodeFlow(validRequest, popupParams, pkceCodes);
        }
      });
    }
    /**
     * Executes auth code + PKCE flow
     * @param request
     * @param popupParams
     * @param pkceCodes
     * @returns
     */
    executeCodeFlow(request, popupParams, pkceCodes) {
      return __async(this, null, function* () {
        var _a;
        const correlationId = request.correlationId;
        const serverTelemetryManager = initializeServerTelemetryManager(ApiId.acquireTokenPopup, this.config.auth.clientId, this.correlationId, this.browserStorage, this.logger, void 0, this.config.system.serverTelemetryEnabled);
        const pkce = pkceCodes || (yield invokeAsync(generatePkceCodes, GeneratePkceCodes, this.logger, this.performanceClient, correlationId)(this.performanceClient, this.logger, correlationId));
        const tokenBindingParams = yield getTokenBindingRequestParams(request, this.tokenBindingKeyManager, this.logger, this.performanceClient);
        const popupRequest = __spreadProps(__spreadValues(__spreadProps(__spreadValues({}, request), {
          codeChallenge: pkce.challenge
        }), tokenBindingParams), {
          popupOriginCheckDone: this.getPopupOriginCheckDone(popupParams.popupWindowParent)
        });
        try {
          const authClient = yield invokeAsync(this.createAuthCodeClient.bind(this), StandardInteractionClientCreateAuthCodeClient, this.logger, this.performanceClient, correlationId)({
            serverTelemetryManager,
            requestAuthority: popupRequest.authority,
            requestAzureCloudOptions: popupRequest.azureCloudOptions,
            requestExtraQueryParameters: popupRequest.extraQueryParameters,
            account: popupRequest.account
          });
          if (popupRequest.httpMethod === Constants_exports.HttpMethod.POST) {
            return yield this.executeCodeFlowWithPost(popupRequest, popupParams, authClient, pkce.verifier);
          } else {
            const navigateUrl = yield invokeAsync(getAuthCodeRequestUrl, PerformanceEvents_exports.GetAuthCodeUrl, this.logger, this.performanceClient, correlationId)(this.config, authClient.authority, popupRequest, this.logger, this.performanceClient);
            const popupRelayUri = this.config.auth.popupRelayUri;
            popupParams.relayAction = { method: "GET", url: navigateUrl };
            const popupNavigateUrl = popupRelayUri ? buildPopupRelayUrl(popupRelayUri, this.getRelayStateId(request.state, correlationId), popupParams.relayAction, correlationId, this.config.auth.popupRelayProtocolVersion) : navigateUrl;
            const popupWindow = this.initiateAuthRequest(popupNavigateUrl, popupParams);
            this.eventHandler.emitEvent(EventType.POPUP_OPENED, correlationId, InteractionType.Popup, { popupWindow }, null);
            const responseString = yield this.waitForPopupResponse(request, popupWindow, popupParams.popupWindowParent, popupParams.relayAction);
            const serverParams = invoke(deserializeResponse, DeserializeResponse, this.logger, this.performanceClient, this.correlationId)(responseString, this.config.auth.OIDCOptions.responseMode, this.logger, this.correlationId);
            return yield invokeAsync(handleResponseCode, HandleResponseCode, this.logger, this.performanceClient, correlationId)(popupRequest, serverParams, pkce.verifier, ApiId.acquireTokenPopup, this.config, authClient, this.browserStorage, this.nativeStorage, this.eventHandler, this.logger, this.performanceClient, this.platformAuthProvider, this.tokenBindingKeyManager);
          }
        } catch (e) {
          (_a = popupParams.popup) == null ? void 0 : _a.close();
          yield removeTokenBindingKeyOnFailure(popupRequest, this.tokenBindingKeyManager, this.logger, this.performanceClient);
          if (e instanceof AuthError) {
            e.correlationId = this.correlationId;
            serverTelemetryManager.cacheFailedRequest(e);
          }
          throw e;
        }
      });
    }
    /**
     * Executes EAR flow
     * @param request
     */
    executeEarFlow(request, popupParams, pkceCodes) {
      return __async(this, null, function* () {
        const { correlationId, authority, azureCloudOptions, extraQueryParameters, account } = request;
        const discoveredAuthority = yield invokeAsync(getDiscoveredAuthority, StandardInteractionClientGetDiscoveredAuthority, this.logger, this.performanceClient, correlationId)(this.config, this.correlationId, this.performanceClient, this.browserStorage, this.logger, authority, azureCloudOptions, extraQueryParameters, account);
        const pkce = pkceCodes || (yield invokeAsync(generatePkceCodes, GeneratePkceCodes, this.logger, this.performanceClient, correlationId)(this.performanceClient, this.logger, correlationId));
        const tokenBindingParams = yield getTokenBindingRequestParams(request, this.tokenBindingKeyManager, this.logger, this.performanceClient);
        let popupRequest = __spreadProps(__spreadValues(__spreadProps(__spreadValues({}, request), {
          codeChallenge: pkce.challenge
        }), tokenBindingParams), {
          popupOriginCheckDone: this.getPopupOriginCheckDone(popupParams.popupWindowParent)
        });
        try {
          popupRequest = yield initializeEarRequest(this.config, popupRequest, this.logger, this.performanceClient);
          const popupWindow = yield this.openPostFormPopup(popupRequest, discoveredAuthority, popupParams, correlationId, true);
          const responseString = yield invokeAsync(this.waitForPopupResponse.bind(this), SilentHandlerMonitorIframeForHash, this.logger, this.performanceClient, correlationId)(popupRequest, popupWindow, popupParams.popupWindowParent, popupParams.relayAction);
          const serverParams = invoke(deserializeResponse, DeserializeResponse, this.logger, this.performanceClient, this.correlationId)(responseString, this.config.auth.OIDCOptions.responseMode, this.logger, this.correlationId);
          if (!serverParams.ear_jwe && serverParams.code) {
            const authClient = yield invokeAsync(this.createAuthCodeClient.bind(this), StandardInteractionClientCreateAuthCodeClient, this.logger, this.performanceClient, correlationId)({
              serverTelemetryManager: initializeServerTelemetryManager(ApiId.acquireTokenPopup, this.config.auth.clientId, correlationId, this.browserStorage, this.logger, void 0, this.config.system.serverTelemetryEnabled),
              requestAuthority: request.authority,
              requestAzureCloudOptions: request.azureCloudOptions,
              requestExtraQueryParameters: request.extraQueryParameters,
              account: request.account,
              authority: discoveredAuthority
            });
            return yield invokeAsync(handleResponseCode, HandleResponseCode, this.logger, this.performanceClient, correlationId)(popupRequest, serverParams, pkce.verifier, ApiId.acquireTokenPopup, this.config, authClient, this.browserStorage, this.nativeStorage, this.eventHandler, this.logger, this.performanceClient, this.platformAuthProvider, this.tokenBindingKeyManager);
          } else {
            return yield invokeAsync(handleResponseEAR, HandleResponseEar, this.logger, this.performanceClient, correlationId)(popupRequest, serverParams, ApiId.acquireTokenPopup, this.config, discoveredAuthority, this.browserStorage, this.nativeStorage, this.eventHandler, this.logger, this.performanceClient, this.platformAuthProvider, this.tokenBindingKeyManager);
          }
        } catch (e) {
          yield removeTokenBindingKeyOnFailure(popupRequest, this.tokenBindingKeyManager, this.logger, this.performanceClient);
          throw e;
        }
      });
    }
    executeCodeFlowWithPost(request, popupParams, authClient, pkceVerifier) {
      return __async(this, null, function* () {
        const correlationId = request.correlationId;
        const discoveredAuthority = yield invokeAsync(getDiscoveredAuthority, StandardInteractionClientGetDiscoveredAuthority, this.logger, this.performanceClient, correlationId)(this.config, this.correlationId, this.performanceClient, this.browserStorage, this.logger);
        const popupWindow = yield this.openPostFormPopup(request, discoveredAuthority, popupParams, correlationId, false);
        const responseString = yield invokeAsync(this.waitForPopupResponse.bind(this), SilentHandlerMonitorIframeForHash, this.logger, this.performanceClient, correlationId)(request, popupWindow, popupParams.popupWindowParent, popupParams.relayAction);
        const serverParams = invoke(deserializeResponse, DeserializeResponse, this.logger, this.performanceClient, this.correlationId)(responseString, this.config.auth.OIDCOptions.responseMode, this.logger, this.correlationId);
        return invokeAsync(handleResponseCode, HandleResponseCode, this.logger, this.performanceClient, correlationId)(request, serverParams, pkceVerifier, ApiId.acquireTokenPopup, this.config, authClient, this.browserStorage, this.nativeStorage, this.eventHandler, this.logger, this.performanceClient, this.platformAuthProvider, this.tokenBindingKeyManager);
      });
    }
    /**
     *
     * @param validRequest
     * @param popupName
     * @param requestAuthority
     * @param popup
     * @param mainWindowRedirectUri
     * @param popupWindowAttributes
     */
    logoutPopupAsync(validRequest, popupParams, requestAuthority, mainWindowRedirectUri) {
      return __async(this, null, function* () {
        var _a, _b, _c;
        this.logger.verbose("0b7yrk", this.correlationId);
        this.eventHandler.emitEvent(EventType.LOGOUT_START, this.correlationId, InteractionType.Popup, validRequest);
        const serverTelemetryManager = initializeServerTelemetryManager(ApiId.logoutPopup, this.config.auth.clientId, this.correlationId, this.browserStorage, this.logger, void 0, this.config.system.serverTelemetryEnabled);
        try {
          yield clearCacheOnLogout(this.browserStorage, this.browserCrypto, this.logger, this.correlationId, validRequest.account);
          const authClient = yield invokeAsync(this.createAuthCodeClient.bind(this), StandardInteractionClientCreateAuthCodeClient, this.logger, this.performanceClient, this.correlationId)({
            serverTelemetryManager,
            requestAuthority,
            account: validRequest.account || void 0
          });
          try {
            authClient.authority.endSessionEndpoint;
          } catch (e) {
            if (((_a = validRequest.account) == null ? void 0 : _a.homeAccountId) && validRequest.postLogoutRedirectUri && authClient.authority.protocolMode === ProtocolMode.OIDC) {
              this.eventHandler.emitEvent(EventType.LOGOUT_SUCCESS, validRequest.correlationId, InteractionType.Popup, validRequest);
              if (mainWindowRedirectUri) {
                const navigationOptions = {
                  apiId: ApiId.logoutPopup,
                  timeout: this.config.system.redirectNavigationTimeout,
                  noHistory: false
                };
                const absoluteUrl = UrlString.getAbsoluteUrl(mainWindowRedirectUri, getCurrentUri(), this.correlationId);
                yield this.navigationClient.navigateInternal(absoluteUrl, navigationOptions);
              }
              (_b = popupParams.popup) == null ? void 0 : _b.close();
              return;
            }
          }
          validRequest.state = ProtocolUtils_exports.setRequestState(this.browserCrypto, validRequest.state || "", {
            interactionType: InteractionType.Popup
          }, validRequest.correlationId);
          const logoutUri = authClient.getLogoutUri(validRequest);
          this.eventHandler.emitEvent(EventType.LOGOUT_SUCCESS, validRequest.correlationId, InteractionType.Popup, validRequest);
          const popupRelayUri = this.config.auth.popupRelayUri;
          popupParams.relayAction = { method: "GET", url: logoutUri };
          const popupNavigateUrl = popupRelayUri ? buildPopupRelayUrl(popupRelayUri, this.getRelayStateId(validRequest.state || "", this.correlationId), popupParams.relayAction, this.correlationId, this.config.auth.popupRelayProtocolVersion) : logoutUri;
          const popupWindow = this.openPopup(popupNavigateUrl, popupParams);
          this.eventHandler.emitEvent(EventType.POPUP_OPENED, validRequest.correlationId, InteractionType.Popup, { popupWindow }, null);
          yield this.waitForPopupResponse(validRequest, popupWindow, popupParams.popupWindowParent, popupParams.relayAction).catch(() => {
          });
          if (mainWindowRedirectUri) {
            const navigationOptions = {
              apiId: ApiId.logoutPopup,
              timeout: this.config.system.redirectNavigationTimeout,
              noHistory: false
            };
            const absoluteUrl = UrlString.getAbsoluteUrl(mainWindowRedirectUri, getCurrentUri(), this.correlationId);
            this.logger.verbose("0qcur2", this.correlationId);
            this.logger.verbosePii(`0oj7lk ${absoluteUrl}`, this.correlationId);
            yield this.navigationClient.navigateInternal(absoluteUrl, navigationOptions);
          } else {
            this.logger.verbose("03zgcf", this.correlationId);
          }
        } catch (e) {
          (_c = popupParams.popup) == null ? void 0 : _c.close();
          if (e instanceof AuthError) {
            e.correlationId = this.correlationId;
            serverTelemetryManager.cacheFailedRequest(e);
          }
          this.eventHandler.emitEvent(EventType.LOGOUT_FAILURE, this.correlationId, InteractionType.Popup, null, e);
          this.eventHandler.emitEvent(EventType.LOGOUT_END, this.correlationId, InteractionType.Popup);
          throw e;
        }
        this.eventHandler.emitEvent(EventType.LOGOUT_END, this.correlationId, InteractionType.Popup);
      });
    }
    /**
     * Opens a popup window with given request Url.
     * @param requestUrl
     */
    initiateAuthRequest(requestUrl, params) {
      if (requestUrl) {
        this.logger.infoPii(`1kcr9k ${requestUrl}`, this.correlationId);
        return this.openPopup(requestUrl, params);
      } else {
        this.logger.error("1l7hyp", this.correlationId);
        throw createBrowserAuthError(emptyNavigateUri, this.correlationId);
      }
    }
    /**
     * @hidden
     *
     * Configures popup window for login.
     *
     * @param urlNavigate
     * @param title
     * @param popUpWidth
     * @param popUpHeight
     * @param popupWindowAttributes
     * @ignore
     * @hidden
     */
    openPopup(urlNavigate, popupParams) {
      try {
        let popupWindow;
        if (popupParams.popup) {
          popupWindow = popupParams.popup;
          this.logger.verbosePii(`0cgeo7 ${urlNavigate}`, this.correlationId);
          popupWindow.location.assign(urlNavigate);
        } else if (typeof popupParams.popup === "undefined") {
          this.logger.verbosePii(`0c2awd ${urlNavigate}`, this.correlationId);
          popupWindow = this.openSizedPopup(urlNavigate, popupParams);
        }
        if (!popupWindow) {
          throw createBrowserAuthError(emptyWindowError, this.correlationId);
        }
        try {
          popupWindow.document.title = "Microsoft Authentication";
        } catch (e) {
          if (typeof DOMException !== "undefined" && e instanceof DOMException && e.name === "SecurityError") {
          } else {
            this.logger.verbose("1s1yfs", this.correlationId);
          }
        }
        if (popupWindow.focus) {
          popupWindow.focus();
        }
        this.currentWindow = popupWindow;
        return popupWindow;
      } catch (e) {
        this.logger.error(`0dxfb9 ${e.message}`, this.correlationId);
        throw createBrowserAuthError(popupWindowError, this.correlationId);
      }
    }
    /**
     * Helper function to set popup window dimensions and position
     * @param urlNavigate
     * @param popupName
     * @param popupWindowAttributes
     * @returns
     */
    openSizedPopup(urlNavigate, { popupName, popupWindowAttributes, popupWindowParent }) {
      var _a, _b, _c, _d;
      const winLeft = popupWindowParent.screenLeft ? popupWindowParent.screenLeft : popupWindowParent.screenX;
      const winTop = popupWindowParent.screenTop ? popupWindowParent.screenTop : popupWindowParent.screenY;
      const winWidth = popupWindowParent.innerWidth || document.documentElement.clientWidth || document.body.clientWidth;
      const winHeight = popupWindowParent.innerHeight || document.documentElement.clientHeight || document.body.clientHeight;
      let width = (_a = popupWindowAttributes.popupSize) == null ? void 0 : _a.width;
      let height = (_b = popupWindowAttributes.popupSize) == null ? void 0 : _b.height;
      let top = (_c = popupWindowAttributes.popupPosition) == null ? void 0 : _c.top;
      let left = (_d = popupWindowAttributes.popupPosition) == null ? void 0 : _d.left;
      if (!width || width < 0 || width > winWidth) {
        this.logger.verbose("08vfmo", this.correlationId);
        width = BrowserConstants.POPUP_WIDTH;
      }
      if (!height || height < 0 || height > winHeight) {
        this.logger.verbose("09cxa0", this.correlationId);
        height = BrowserConstants.POPUP_HEIGHT;
      }
      if (!top || top < 0 || top > winHeight) {
        this.logger.verbose("1qh4wo", this.correlationId);
        top = Math.max(0, winHeight / 2 - BrowserConstants.POPUP_HEIGHT / 2 + winTop);
      }
      if (!left || left < 0 || left > winWidth) {
        this.logger.verbose("1sz3en", this.correlationId);
        left = Math.max(0, winWidth / 2 - BrowserConstants.POPUP_WIDTH / 2 + winLeft);
      }
      return popupWindowParent.open(urlNavigate, popupName, `width=${width}, height=${height}, top=${top}, left=${left}, scrollbars=yes`);
    }
    /**
     * Generates the name for the popup based on the client id and request
     * @param clientId
     * @param request
     */
    generatePopupName(scopes, authority) {
      return `${BrowserConstants.POPUP_NAME_PREFIX}.${this.config.auth.clientId}.${scopes.join("-")}.${authority}.${this.correlationId}`;
    }
    /**
     * Generates the name for the popup based on the client id and request for logouts
     * @param clientId
     * @param request
     */
    generateLogoutPopupName(request) {
      const homeAccountId = request.account && request.account.homeAccountId;
      return `${BrowserConstants.POPUP_NAME_PREFIX}.${this.config.auth.clientId}.${homeAccountId}.${this.correlationId}`;
    }
    /**
     * Decodes the per-request library-state id from the encoded request state.
     */
    getRelayStateId(state, correlationId) {
      return ProtocolUtils_exports.parseRequestState(base64Decode, state, correlationId).libraryState.id;
    }
    /**
     * Delegated opening windows must pass the same origin check as the app.
     * A relay does not establish isolation from untrusted openers or ancestors.
     *
     * @param popupWindowParent Window that opens the popup.
     */
    getPopupOriginCheckDone(popupWindowParent) {
      if (popupWindowParent !== window) {
        return computePocd(this.config) === 1 && computePocd(this.config, popupWindowParent) === 1;
      }
      return void 0;
    }
    /**
     * Opens the interactive popup for a POST-form /authorize request. Shared by
     * the auth-code POST and EAR flows, which are identical apart from the form
     * builder (`isEAR` selects the EAR vs auth-code builders). When a
     * popup-relay page is configured the form is carried to the relay page
     * (which opens the IdP child popup); otherwise the form is submitted
     * directly into the popup.
     */
    openPostFormPopup(request, discoveredAuthority, popupParams, correlationId, isEAR) {
      return __async(this, null, function* () {
        const popupRelayUri = this.config.auth.popupRelayUri;
        if (popupRelayUri) {
          const getFormData = isEAR ? getEARFormData : getCodeFormData;
          const formData = yield getFormData(this.config, discoveredAuthority, request, this.logger, this.performanceClient);
          popupParams.relayAction = {
            method: "POST",
            action: formData.action,
            fields: formData.fields
          };
          const relayUrl = buildPopupRelayUrl(popupRelayUri, this.getRelayStateId(request.state, correlationId), popupParams.relayAction, correlationId, this.config.auth.popupRelayProtocolVersion);
          return this.initiateAuthRequest(relayUrl, popupParams);
        }
        const popupWindow = popupParams.popup || this.openPopup("about:blank", popupParams);
        const getForm = isEAR ? getEARForm : getCodeForm;
        const form = yield getForm(popupWindow.document, this.config, discoveredAuthority, request, this.logger, this.performanceClient);
        form.submit();
        return popupWindow;
      });
    }
    waitForPopupResponse(request, popupWindow, popupWindowParent, relayAction) {
      return __async(this, null, function* () {
        if (this.config.auth.popupRelayUri) {
          if (this.config.auth.popupRelayProtocolVersion === 2 && !relayAction) {
            throw createBrowserAuthError(popupRelayUnsupportedFlow, this.correlationId, "popup_relay_bad_request");
          }
          return waitForPopupRelayResponse(this.config.system.popupBridgeTimeout, this.logger, request, popupWindow, this.performanceClient, relayAction, this.config.auth.popupRelayProtocolVersion);
        }
        if (this.waitForPopupResponseHook) {
          return this.waitForPopupResponseHook(request, popupWindow, popupWindowParent);
        }
        return waitForBridgeResponse(this.config.system.popupBridgeTimeout, this.logger, request, this.performanceClient);
      });
    }
  };

  // node_modules/@azure/msal-browser/dist/interaction_client/RedirectClient.mjs
  function getNavigationType() {
    if (typeof window === "undefined" || typeof window.performance === "undefined" || typeof window.performance.getEntriesByType !== "function") {
      return void 0;
    }
    const navigationEntries = window.performance.getEntriesByType("navigation");
    const navigation = navigationEntries.length ? navigationEntries[0] : void 0;
    return navigation == null ? void 0 : navigation.type;
  }
  var RedirectClient = class extends StandardInteractionClient {
    constructor(config, storageImpl, browserCrypto, logger, eventHandler, navigationClient, performanceClient, nativeStorageImpl, correlationId, platformAuthHandler, tokenBindingKeyManager) {
      super(config, storageImpl, browserCrypto, logger, eventHandler, navigationClient, performanceClient, correlationId, platformAuthHandler, tokenBindingKeyManager);
      this.nativeStorage = nativeStorageImpl;
    }
    /**
     * Redirects the page to the /authorize endpoint of the IDP
     * @param request
     */
    acquireToken(request) {
      return __async(this, null, function* () {
        const validRequest = yield invokeAsync(initializeAuthorizationRequest, StandardInteractionClientInitializeAuthorizationRequest, this.logger, this.performanceClient, this.correlationId)(request, InteractionType.Redirect, this.config, this.browserCrypto, this.browserStorage, this.logger, this.performanceClient, this.correlationId);
        validRequest.platformBroker = isPlatformAuthAllowed(this.config, this.logger, this.correlationId, this.platformAuthProvider, request.authenticationScheme);
        let rejectBackButtonCancellation;
        const backButtonCancellation = new Promise((_, reject) => {
          rejectBackButtonCancellation = reject;
        });
        const handleBackButton = (event) => {
          if (event.persisted) {
            this.logger.verbose("0udvtt", this.correlationId);
            this.browserStorage.resetRequestCache(this.correlationId);
            this.eventHandler.emitEvent(EventType.RESTORE_FROM_BFCACHE, this.correlationId, InteractionType.Redirect);
            rejectBackButtonCancellation(createBrowserAuthError(userCancelled, this.correlationId));
          }
        };
        const redirectStartPage = this.getRedirectStartPage(request.redirectStartPage);
        this.logger.verbosePii(`0zao0a ${redirectStartPage}`, this.correlationId);
        this.browserStorage.setTemporaryCache(TemporaryCacheKeys.ORIGIN_URI, redirectStartPage, true);
        window.addEventListener("pageshow", handleBackButton);
        try {
          const redirectOperation = shouldUseEar(this.config.system.protocolMode, this.logger, this.performanceClient, this.correlationId) ? this.executeEarFlow(validRequest) : this.executeCodeFlow(validRequest);
          yield Promise.race([redirectOperation, backButtonCancellation]);
        } catch (e) {
          if (e instanceof AuthError) {
            e.correlationId = this.correlationId;
          }
          window.removeEventListener("pageshow", handleBackButton);
          throw e;
        }
      });
    }
    /**
     * Executes auth code + PKCE flow
     * @param request
     * @returns
     */
    executeCodeFlow(request) {
      return __async(this, null, function* () {
        const correlationId = request.correlationId;
        const serverTelemetryManager = initializeServerTelemetryManager(ApiId.acquireTokenRedirect, this.config.auth.clientId, this.correlationId, this.browserStorage, this.logger, void 0, this.config.system.serverTelemetryEnabled);
        const pkceCodes = yield invokeAsync(generatePkceCodes, GeneratePkceCodes, this.logger, this.performanceClient, correlationId)(this.performanceClient, this.logger, correlationId);
        const tokenBindingParams = yield getTokenBindingRequestParams(request, this.tokenBindingKeyManager, this.logger, this.performanceClient);
        const redirectRequest = __spreadValues(__spreadProps(__spreadValues({}, request), {
          codeChallenge: pkceCodes.challenge
        }), tokenBindingParams);
        try {
          if (!(yield isTokenBindingKeyPersistedForRedirect(redirectRequest, this.tokenBindingKeyManager))) {
            throw createBrowserAuthError(cryptoKeyNotFound, this.correlationId);
          }
          this.browserStorage.cacheAuthorizeRequest(redirectRequest, this.correlationId, pkceCodes.verifier);
          if (redirectRequest.httpMethod === Constants_exports.HttpMethod.POST) {
            return yield this.executeCodeFlowWithPost(redirectRequest);
          } else {
            const authClient = yield invokeAsync(this.createAuthCodeClient.bind(this), StandardInteractionClientCreateAuthCodeClient, this.logger, this.performanceClient, this.correlationId)({
              serverTelemetryManager,
              requestAuthority: redirectRequest.authority,
              requestAzureCloudOptions: redirectRequest.azureCloudOptions,
              requestExtraQueryParameters: redirectRequest.extraQueryParameters,
              account: redirectRequest.account
            });
            const navigateUrl = yield invokeAsync(getAuthCodeRequestUrl, PerformanceEvents_exports.GetAuthCodeUrl, this.logger, this.performanceClient, request.correlationId)(this.config, authClient.authority, redirectRequest, this.logger, this.performanceClient);
            return yield this.initiateAuthRequest(navigateUrl);
          }
        } catch (e) {
          yield removeTokenBindingKeyOnFailure(redirectRequest, this.tokenBindingKeyManager, this.logger, this.performanceClient);
          if (e instanceof AuthError) {
            e.correlationId = this.correlationId;
            serverTelemetryManager.cacheFailedRequest(e);
          }
          throw e;
        }
      });
    }
    /**
     * Executes EAR flow
     * @param request
     */
    executeEarFlow(request) {
      return __async(this, null, function* () {
        const { correlationId, authority, azureCloudOptions, extraQueryParameters, account } = request;
        const discoveredAuthority = yield invokeAsync(getDiscoveredAuthority, StandardInteractionClientGetDiscoveredAuthority, this.logger, this.performanceClient, correlationId)(this.config, this.correlationId, this.performanceClient, this.browserStorage, this.logger, authority, azureCloudOptions, extraQueryParameters, account);
        const pkceCodes = yield invokeAsync(generatePkceCodes, GeneratePkceCodes, this.logger, this.performanceClient, correlationId)(this.performanceClient, this.logger, correlationId);
        const tokenBindingParams = yield getTokenBindingRequestParams(request, this.tokenBindingKeyManager, this.logger, this.performanceClient);
        let redirectRequest = __spreadValues(__spreadProps(__spreadValues({}, request), {
          codeChallenge: pkceCodes.challenge
        }), tokenBindingParams);
        try {
          redirectRequest = yield initializeEarRequest(this.config, redirectRequest, this.logger, this.performanceClient);
          if (!(yield isTokenBindingKeyPersistedForRedirect(redirectRequest, this.tokenBindingKeyManager))) {
            throw createBrowserAuthError(cryptoKeyNotFound, this.correlationId);
          }
          this.browserStorage.cacheAuthorizeRequest(redirectRequest, this.correlationId, pkceCodes.verifier);
          const form = yield getEARForm(document, this.config, discoveredAuthority, redirectRequest, this.logger, this.performanceClient);
          form.submit();
          return yield new Promise((resolve, reject) => {
            setTimeout(() => {
              reject(createBrowserAuthError(timedOut, "", "failed_to_redirect"));
            }, this.config.system.redirectNavigationTimeout);
          });
        } catch (error) {
          this.browserStorage.resetRequestCache(correlationId);
          yield removeTokenBindingKeyOnFailure(redirectRequest, this.tokenBindingKeyManager, this.logger, this.performanceClient);
          throw error;
        }
      });
    }
    /**
     * Executes classic Authorization Code flow with a POST request.
     * @param request
     */
    executeCodeFlowWithPost(request) {
      return __async(this, null, function* () {
        const correlationId = request.correlationId;
        const discoveredAuthority = yield invokeAsync(getDiscoveredAuthority, StandardInteractionClientGetDiscoveredAuthority, this.logger, this.performanceClient, correlationId)(this.config, this.correlationId, this.performanceClient, this.browserStorage, this.logger);
        this.browserStorage.cacheAuthorizeRequest(request, this.correlationId);
        const form = yield getCodeForm(document, this.config, discoveredAuthority, request, this.logger, this.performanceClient);
        form.submit();
        return new Promise((resolve, reject) => {
          setTimeout(() => {
            reject(createBrowserAuthError(timedOut, "", "failed_to_redirect"));
          }, this.config.system.redirectNavigationTimeout);
        });
      });
    }
    /**
     * Checks if navigateToLoginRequestUrl is set, and:
     * - if true, performs logic to cache and navigate
     * - if false, handles hash string and parses response
     * @param hash {string} url hash
     * @param parentMeasurement {InProgressPerformanceEvent} parent measurement
     * @param request {CommonAuthorizationUrlRequest} request object
     * @param pkceVerifier {string} PKCE verifier
     * @param options {HandleRedirectPromiseOptions} options for handling redirect promise
     */
    handleRedirectPromise(request, pkceVerifier, parentMeasurement, options) {
      return __async(this, null, function* () {
        var _a;
        const originalTitle = document.title;
        document.title = "Microsoft Authentication";
        const serverTelemetryManager = initializeServerTelemetryManager(ApiId.handleRedirectPromise, this.config.auth.clientId, this.correlationId, this.browserStorage, this.logger, void 0, this.config.system.serverTelemetryEnabled);
        const navigateToLoginRequestUrl = (_a = options == null ? void 0 : options.navigateToLoginRequestUrl) != null ? _a : true;
        try {
          const [serverParams, responseString] = this.getRedirectResponse((options == null ? void 0 : options.hash) || "");
          if (!serverParams) {
            this.logger.info("1qmv0q", this.correlationId);
            yield removeTokenBindingKeyOnFailure(request, this.tokenBindingKeyManager, this.logger, this.performanceClient);
            this.browserStorage.resetRequestCache(this.correlationId);
            if (getNavigationType() !== "back_forward") {
              parentMeasurement.event.errorCode = "no_server_response";
            } else {
              this.logger.verbose("1eqegq", this.correlationId);
            }
            return null;
          }
          const loginRequestUrl = this.browserStorage.getTemporaryCache(TemporaryCacheKeys.ORIGIN_URI, this.correlationId, true) || "";
          const loginRequestUrlNormalized = UrlUtils_exports.normalizeUrlForComparison(loginRequestUrl, this.logger, this.correlationId);
          const currentUrlNormalized = UrlUtils_exports.normalizeUrlForComparison(window.location.href, this.logger, this.correlationId);
          if (loginRequestUrlNormalized === currentUrlNormalized && navigateToLoginRequestUrl) {
            this.logger.verbose("11yred", this.correlationId);
            if (loginRequestUrl.indexOf("#") > -1) {
              replaceHash(loginRequestUrl);
            }
            const handleHashResult = yield this.handleResponse(serverParams, request, pkceVerifier, serverTelemetryManager);
            return handleHashResult;
          } else if (!navigateToLoginRequestUrl) {
            this.logger.verbose("0v4sdv", this.correlationId);
            return yield this.handleResponse(serverParams, request, pkceVerifier, serverTelemetryManager);
          } else if (!isInIframe() || this.config.system.allowRedirectInIframe) {
            this.browserStorage.setTemporaryCache(TemporaryCacheKeys.URL_HASH, responseString, true);
            const navigationOptions = {
              apiId: ApiId.handleRedirectPromise,
              timeout: this.config.system.redirectNavigationTimeout,
              noHistory: true
            };
            let processHashOnRedirect = true;
            if (!loginRequestUrl) {
              const homepage = getHomepage(this.correlationId);
              this.browserStorage.setTemporaryCache(TemporaryCacheKeys.ORIGIN_URI, homepage, true);
              this.logger.warning("1dutq1", this.correlationId);
              processHashOnRedirect = yield this.navigationClient.navigateInternal(homepage, navigationOptions);
            } else {
              this.logger.verbose(`08jpy1 ${loginRequestUrl}`, this.correlationId);
              processHashOnRedirect = yield this.navigationClient.navigateInternal(loginRequestUrl, navigationOptions);
            }
            if (!processHashOnRedirect) {
              return yield this.handleResponse(serverParams, request, pkceVerifier, serverTelemetryManager);
            }
          }
          return null;
        } catch (e) {
          yield removeTokenBindingKeyOnFailure(request, this.tokenBindingKeyManager, this.logger, this.performanceClient);
          if (e instanceof AuthError) {
            e.correlationId = this.correlationId;
            serverTelemetryManager.cacheFailedRequest(e);
          }
          throw e;
        } finally {
          document.title = originalTitle;
        }
      });
    }
    /**
     * Gets the response hash for a redirect request
     * Returns null if interactionType in the state value is not "redirect" or the hash does not contain known properties
     * @param hash
     */
    getRedirectResponse(userProvidedResponse) {
      this.logger.verbose("1c5i8m", this.correlationId);
      let responseString = userProvidedResponse;
      if (!responseString) {
        if (this.config.auth.OIDCOptions.responseMode === Constants_exports.ResponseMode.QUERY) {
          responseString = window.location.search;
        } else {
          responseString = window.location.hash;
        }
      }
      let response = UrlUtils_exports.getDeserializedResponse(responseString);
      if (response) {
        try {
          validateInteractionType(response, this.browserCrypto, InteractionType.Redirect, this.correlationId);
        } catch (e) {
          if (e instanceof AuthError) {
            this.logger.error(`0bkq6p ${e.errorCode} ${e.errorMessage}`, this.correlationId);
          }
          return [null, ""];
        }
        this.logger.verbose("00uvho", this.correlationId);
        return [response, responseString];
      }
      const cachedHash = this.browserStorage.getTemporaryCache(TemporaryCacheKeys.URL_HASH, this.correlationId, true);
      this.browserStorage.removeItem(this.browserStorage.generateCacheKey(TemporaryCacheKeys.URL_HASH));
      if (cachedHash) {
        response = UrlUtils_exports.getDeserializedResponse(cachedHash);
        if (response) {
          this.logger.verbose("001671", this.correlationId);
          return [response, cachedHash];
        }
      }
      return [null, ""];
    }
    /**
     * Checks if hash exists and handles in window.
     * @param hash
     * @param state
     */
    handleResponse(serverParams, request, codeVerifier, serverTelemetryManager) {
      return __async(this, null, function* () {
        const state = serverParams.state;
        if (!state) {
          throw createBrowserAuthError(noStateInHash, request.correlationId);
        }
        const { authority, azureCloudOptions, extraQueryParameters, account } = request;
        if (serverParams.ear_jwe) {
          const discoveredAuthority = yield invokeAsync(getDiscoveredAuthority, StandardInteractionClientGetDiscoveredAuthority, this.logger, this.performanceClient, request.correlationId)(this.config, this.correlationId, this.performanceClient, this.browserStorage, this.logger, authority, azureCloudOptions, extraQueryParameters, account);
          return invokeAsync(handleResponseEAR, HandleResponseEar, this.logger, this.performanceClient, request.correlationId)(request, serverParams, ApiId.acquireTokenRedirect, this.config, discoveredAuthority, this.browserStorage, this.nativeStorage, this.eventHandler, this.logger, this.performanceClient, this.platformAuthProvider, this.tokenBindingKeyManager);
        }
        const authClient = yield invokeAsync(this.createAuthCodeClient.bind(this), StandardInteractionClientCreateAuthCodeClient, this.logger, this.performanceClient, this.correlationId)({
          serverTelemetryManager,
          requestAuthority: request.authority,
          requestExtraQueryParameters: request.extraQueryParameters
        });
        return invokeAsync(handleResponseCode, HandleResponseCode, this.logger, this.performanceClient, request.correlationId)(request, serverParams, codeVerifier, ApiId.acquireTokenRedirect, this.config, authClient, this.browserStorage, this.nativeStorage, this.eventHandler, this.logger, this.performanceClient, this.platformAuthProvider, this.tokenBindingKeyManager);
      });
    }
    /**
     * Redirects window to given URL.
     * @param urlNavigate
     */
    initiateAuthRequest(requestUrl) {
      return __async(this, null, function* () {
        this.logger.verbose("0yaw2e", this.correlationId);
        if (requestUrl) {
          this.logger.infoPii(`1luf83 ${requestUrl}`, this.correlationId);
          const navigationOptions = {
            apiId: ApiId.acquireTokenRedirect,
            timeout: this.config.system.redirectNavigationTimeout,
            noHistory: false
          };
          const onRedirectNavigate = this.config.auth.onRedirectNavigate;
          if (typeof onRedirectNavigate === "function") {
            this.logger.verbose("1nehvl", this.correlationId);
            const navigate = onRedirectNavigate(requestUrl);
            if (navigate !== false) {
              this.logger.verbose("1a0jxh", this.correlationId);
              yield this.navigationClient.navigateExternal(requestUrl, navigationOptions);
              return;
            } else {
              this.logger.verbose("09k5h5", this.correlationId);
              return;
            }
          } else {
            this.logger.verbose("0klwf7", this.correlationId);
            yield this.navigationClient.navigateExternal(requestUrl, navigationOptions);
            return;
          }
        } else {
          this.logger.info("0rlh4e", this.correlationId);
          throw createBrowserAuthError(emptyNavigateUri, this.correlationId);
        }
      });
    }
    /**
     * Use to log out the current user, and redirect the user to the postLogoutRedirectUri.
     * Default behaviour is to redirect the user to `window.location.href`.
     * @param logoutRequest
     */
    logout(logoutRequest) {
      return __async(this, null, function* () {
        var _a, _b;
        this.logger.verbose("1rkurh", this.correlationId);
        const validLogoutRequest = this.initializeLogoutRequest(logoutRequest);
        const serverTelemetryManager = initializeServerTelemetryManager(ApiId.logout, this.config.auth.clientId, this.correlationId, this.browserStorage, this.logger, void 0, this.config.system.serverTelemetryEnabled);
        try {
          this.eventHandler.emitEvent(EventType.LOGOUT_START, this.correlationId, InteractionType.Redirect, logoutRequest);
          yield clearCacheOnLogout(this.browserStorage, this.browserCrypto, this.logger, this.correlationId, validLogoutRequest.account);
          const navigationOptions = {
            apiId: ApiId.logout,
            timeout: this.config.system.redirectNavigationTimeout,
            noHistory: false
          };
          const authClient = yield invokeAsync(this.createAuthCodeClient.bind(this), StandardInteractionClientCreateAuthCodeClient, this.logger, this.performanceClient, this.correlationId)({
            serverTelemetryManager,
            requestAuthority: logoutRequest && logoutRequest.authority,
            requestExtraQueryParameters: logoutRequest == null ? void 0 : logoutRequest.extraQueryParameters,
            account: logoutRequest && logoutRequest.account || void 0
          });
          if (authClient.authority.protocolMode === ProtocolMode.OIDC) {
            try {
              authClient.authority.endSessionEndpoint;
            } catch (e) {
              if ((_a = validLogoutRequest.account) == null ? void 0 : _a.homeAccountId) {
                this.eventHandler.emitEvent(EventType.LOGOUT_SUCCESS, this.correlationId, InteractionType.Redirect, validLogoutRequest);
                return;
              }
            }
          }
          validLogoutRequest.state = ProtocolUtils_exports.setRequestState(this.browserCrypto, validLogoutRequest.state || "", {
            interactionType: InteractionType.Redirect
          }, validLogoutRequest.correlationId);
          const logoutUri = authClient.getLogoutUri(validLogoutRequest);
          if ((_b = validLogoutRequest.account) == null ? void 0 : _b.homeAccountId) {
            this.eventHandler.emitEvent(EventType.LOGOUT_SUCCESS, this.correlationId, InteractionType.Redirect, validLogoutRequest);
          }
          const onRedirectNavigate = this.config.auth.onRedirectNavigate;
          if (typeof onRedirectNavigate === "function") {
            const navigate = onRedirectNavigate(logoutUri);
            if (navigate !== false) {
              this.logger.verbose("06v57e", this.correlationId);
              if (!this.browserStorage.getInteractionInProgress()) {
                this.browserStorage.setInteractionInProgress(true, INTERACTION_TYPE.SIGNOUT);
              }
              yield this.navigationClient.navigateExternal(logoutUri, navigationOptions);
              return;
            } else {
              this.browserStorage.setInteractionInProgress(false);
              this.logger.verbose("0xqes1", this.correlationId);
            }
          } else {
            if (!this.browserStorage.getInteractionInProgress()) {
              this.browserStorage.setInteractionInProgress(true, INTERACTION_TYPE.SIGNOUT);
            }
            yield this.navigationClient.navigateExternal(logoutUri, navigationOptions);
            return;
          }
        } catch (e) {
          if (e instanceof AuthError) {
            e.correlationId = this.correlationId;
            serverTelemetryManager.cacheFailedRequest(e);
          }
          this.eventHandler.emitEvent(EventType.LOGOUT_FAILURE, this.correlationId, InteractionType.Redirect, null, e);
          this.eventHandler.emitEvent(EventType.LOGOUT_END, this.correlationId, InteractionType.Redirect);
          throw e;
        }
        this.eventHandler.emitEvent(EventType.LOGOUT_END, this.correlationId, InteractionType.Redirect);
      });
    }
    /**
     * Use to get the redirectStartPage either from request or use current window
     * @param requestStartPage
     */
    getRedirectStartPage(requestStartPage) {
      const redirectStartPage = requestStartPage || window.location.href;
      const absoluteRedirectStartPage = UrlString.getAbsoluteUrl(redirectStartPage, getCurrentUri(), this.correlationId);
      UrlUtils_exports.validateUrl(absoluteRedirectStartPage, this.logger, this.correlationId);
      return absoluteRedirectStartPage;
    }
  };

  // node_modules/@azure/msal-browser/dist/interaction_handler/SilentHandler.mjs
  function initiateCodeRequest(frame, requestUrl, logger, correlationId) {
    return __async(this, null, function* () {
      if (!requestUrl) {
        logger.info("1l7hyp", correlationId);
        throw createBrowserAuthError(emptyNavigateUri, correlationId);
      }
      frame.src = requestUrl;
      return frame;
    });
  }
  function initiateCodeFlowWithPost(frame, config, authority, request, logger, performanceClient) {
    return __async(this, null, function* () {
      if (!frame.contentDocument) {
        throw "No document associated with iframe!";
      }
      const form = yield getCodeForm(frame.contentDocument, config, authority, request, logger, performanceClient);
      form.submit();
      return frame;
    });
  }
  function initiateEarRequest(frame, config, authority, request, logger, performanceClient) {
    return __async(this, null, function* () {
      if (!frame.contentDocument) {
        throw "No document associated with iframe!";
      }
      const form = yield getEARForm(frame.contentDocument, config, authority, request, logger, performanceClient);
      form.submit();
      return frame;
    });
  }
  function createHiddenIframe() {
    const authFrame = document.createElement("iframe");
    authFrame.className = "msalSilentIframe";
    authFrame.title = "Microsoft Authentication";
    authFrame.style.visibility = "hidden";
    authFrame.style.position = "absolute";
    authFrame.style.width = authFrame.style.height = "0";
    authFrame.style.border = "0";
    authFrame.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms");
    authFrame.setAttribute("allow", "local-network-access *");
    document.body.appendChild(authFrame);
    return authFrame;
  }
  function removeHiddenIframe(iframe) {
    if (document.body === iframe.parentNode) {
      document.body.removeChild(iframe);
    }
  }

  // node_modules/@azure/msal-browser/dist/interaction_client/SilentIframeClient.mjs
  var SilentIframeClient = class extends StandardInteractionClient {
    constructor(config, storageImpl, browserCrypto, logger, eventHandler, navigationClient, apiId, performanceClient, nativeStorageImpl, correlationId, platformAuthProvider, waitForIframeResponseHook, tokenBindingKeyManager) {
      super(config, storageImpl, browserCrypto, logger, eventHandler, navigationClient, performanceClient, correlationId, platformAuthProvider, tokenBindingKeyManager);
      this.apiId = apiId;
      this.nativeStorage = nativeStorageImpl;
      this.waitForIframeResponseHook = waitForIframeResponseHook;
    }
    /**
     * Acquires a token silently by opening a hidden iframe to the /authorize endpoint with prompt=none or prompt=no_session
     * @param request
     */
    acquireToken(request) {
      return __async(this, null, function* () {
        if (!request.loginHint && !request.sid && (!request.account || !request.account.username)) {
          this.logger.warning("1kl318", this.correlationId);
        }
        const inputRequest = __spreadValues({}, request);
        if (inputRequest.prompt) {
          if (inputRequest.prompt !== Constants_exports.PromptValue.NONE && inputRequest.prompt !== Constants_exports.PromptValue.NO_SESSION) {
            this.logger.warning(`0bmctg ${inputRequest.prompt} ${Constants_exports.PromptValue.NONE}`, this.correlationId);
            inputRequest.prompt = Constants_exports.PromptValue.NONE;
          }
        } else {
          inputRequest.prompt = Constants_exports.PromptValue.NONE;
        }
        const silentRequest = yield invokeAsync(initializeAuthorizationRequest, StandardInteractionClientInitializeAuthorizationRequest, this.logger, this.performanceClient, this.correlationId)(inputRequest, InteractionType.Silent, this.config, this.browserCrypto, this.browserStorage, this.logger, this.performanceClient, this.correlationId);
        silentRequest.platformBroker = isPlatformAuthAllowed(this.config, this.logger, this.correlationId, this.platformAuthProvider, silentRequest.authenticationScheme);
        preconnect(silentRequest.authority);
        if (shouldUseEar(this.config.system.protocolMode, this.logger, this.performanceClient, this.correlationId)) {
          return this.executeEarFlow(silentRequest);
        } else {
          return this.executeCodeFlow(silentRequest);
        }
      });
    }
    /**
     * Executes auth code + PKCE flow
     * @param request
     * @returns
     */
    executeCodeFlow(request) {
      return __async(this, null, function* () {
        let authClient;
        const serverTelemetryManager = initializeServerTelemetryManager(this.apiId, this.config.auth.clientId, this.correlationId, this.browserStorage, this.logger, void 0, this.config.system.serverTelemetryEnabled);
        try {
          authClient = yield invokeAsync(this.createAuthCodeClient.bind(this), StandardInteractionClientCreateAuthCodeClient, this.logger, this.performanceClient, request.correlationId)({
            serverTelemetryManager,
            requestAuthority: request.authority,
            requestAzureCloudOptions: request.azureCloudOptions,
            requestExtraQueryParameters: request.extraQueryParameters,
            account: request.account
          });
          return yield invokeAsync(this.silentTokenHelper.bind(this), SilentIframeClientTokenHelper, this.logger, this.performanceClient, request.correlationId)(authClient, request);
        } catch (e) {
          if (e instanceof AuthError) {
            e.correlationId = this.correlationId;
            serverTelemetryManager.cacheFailedRequest(e);
          }
          if (!authClient || !(e instanceof AuthError) || e.errorCode !== BrowserConstants.INVALID_GRANT_ERROR) {
            throw e;
          }
          this.performanceClient.addFields({
            retryError: e.errorCode
          }, this.correlationId);
          return yield invokeAsync(this.silentTokenHelper.bind(this), SilentIframeClientTokenHelper, this.logger, this.performanceClient, this.correlationId)(authClient, request);
        }
      });
    }
    /**
     * Executes EAR flow
     * @param request
     */
    executeEarFlow(request) {
      return __async(this, null, function* () {
        const { correlationId, authority, azureCloudOptions, extraQueryParameters, account } = request;
        const discoveredAuthority = yield invokeAsync(getDiscoveredAuthority, StandardInteractionClientGetDiscoveredAuthority, this.logger, this.performanceClient, correlationId)(this.config, this.correlationId, this.performanceClient, this.browserStorage, this.logger, authority, azureCloudOptions, extraQueryParameters, account);
        const pkceCodes = yield invokeAsync(generatePkceCodes, GeneratePkceCodes, this.logger, this.performanceClient, correlationId)(this.performanceClient, this.logger, correlationId);
        const silentRequest = yield initializeEarRequest(this.config, __spreadProps(__spreadValues({}, request), {
          codeChallenge: pkceCodes.challenge
        }), this.logger, this.performanceClient);
        const iframe = createHiddenIframe();
        const responseType = this.config.auth.OIDCOptions.responseMode;
        let responseString;
        try {
          const responsePromise = invokeAsync(this.waitForIframeResponse.bind(this), SilentHandlerMonitorIframeForHash, this.logger, this.performanceClient, correlationId)(iframe, request);
          responsePromise.catch(() => {
          });
          yield invokeAsync(initiateEarRequest, SilentHandlerInitiateAuthRequest, this.logger, this.performanceClient, correlationId)(iframe, this.config, discoveredAuthority, silentRequest, this.logger, this.performanceClient);
          responseString = yield responsePromise;
        } finally {
          invoke(removeHiddenIframe, RemoveHiddenIframe, this.logger, this.performanceClient, correlationId)(iframe);
        }
        const serverParams = invoke(deserializeResponse, DeserializeResponse, this.logger, this.performanceClient, correlationId)(responseString, responseType, this.logger, this.correlationId);
        if (!serverParams.ear_jwe && serverParams.code) {
          const authClient = yield invokeAsync(this.createAuthCodeClient.bind(this), StandardInteractionClientCreateAuthCodeClient, this.logger, this.performanceClient, correlationId)({
            serverTelemetryManager: initializeServerTelemetryManager(this.apiId, this.config.auth.clientId, correlationId, this.browserStorage, this.logger, void 0, this.config.system.serverTelemetryEnabled),
            requestAuthority: request.authority,
            requestAzureCloudOptions: request.azureCloudOptions,
            requestExtraQueryParameters: request.extraQueryParameters,
            account: request.account,
            authority: discoveredAuthority
          });
          return invokeAsync(handleResponseCode, HandleResponseCode, this.logger, this.performanceClient, correlationId)(silentRequest, serverParams, pkceCodes.verifier, this.apiId, this.config, authClient, this.browserStorage, this.nativeStorage, this.eventHandler, this.logger, this.performanceClient, this.platformAuthProvider, this.tokenBindingKeyManager);
        } else {
          return invokeAsync(handleResponseEAR, HandleResponseEar, this.logger, this.performanceClient, correlationId)(silentRequest, serverParams, this.apiId, this.config, discoveredAuthority, this.browserStorage, this.nativeStorage, this.eventHandler, this.logger, this.performanceClient, this.platformAuthProvider, this.tokenBindingKeyManager);
        }
      });
    }
    /**
     * Verifies SSO capability by making an iframe request to /authorize without exchanging the code for tokens.
     * This is useful for verifying SSO capability in the background without the overhead of a full token exchange.
     * @param request - The SSO silent request
     * @returns true if SSO verification was successful with a valid authorization code, false otherwise
     */
    verifySso(request) {
      return __async(this, null, function* () {
        const inputRequest = __spreadValues({}, request);
        if (!inputRequest.prompt) {
          inputRequest.prompt = Constants_exports.PromptValue.NONE;
        }
        const silentRequest = yield invokeAsync(initializeAuthorizationRequest, StandardInteractionClientInitializeAuthorizationRequest, this.logger, this.performanceClient, this.correlationId)(inputRequest, InteractionType.Silent, this.config, this.browserCrypto, this.browserStorage, this.logger, this.performanceClient, this.correlationId);
        const authClient = yield invokeAsync(this.createAuthCodeClient.bind(this), StandardInteractionClientCreateAuthCodeClient, this.logger, this.performanceClient, this.correlationId)({
          serverTelemetryManager: initializeServerTelemetryManager(this.apiId, this.config.auth.clientId, this.correlationId, this.browserStorage, this.logger, void 0, this.config.system.serverTelemetryEnabled),
          requestAuthority: silentRequest.authority,
          requestAzureCloudOptions: silentRequest.azureCloudOptions,
          requestExtraQueryParameters: silentRequest.extraQueryParameters,
          account: silentRequest.account
        });
        const { serverParams } = yield this.silentAuthorizeHelper(authClient, silentRequest);
        const correlationId = silentRequest.correlationId;
        Authorize_exports.validateAuthorizationResponse(serverParams, silentRequest.state, correlationId);
        if (!serverParams.code) {
          this.logger.warning("0y34ti", correlationId);
          return false;
        }
        this.logger.verbose("0kkkcj", correlationId);
        return true;
      });
    }
    /**
     * Currently Unsupported
     */
    logout() {
      return Promise.reject(createBrowserAuthError(silentLogoutUnsupported, ""));
    }
    /**
     * Helper which acquires an authorization code silently using a hidden iframe from given url
     * using the scopes requested as part of the id, and exchanges the code for a set of OAuth tokens.
     * @param navigateUrl
     * @param userRequestScopes
     */
    silentTokenHelper(authClient, request) {
      return __async(this, null, function* () {
        const { serverParams, pkceCodes, silentRequest } = yield this.silentAuthorizeHelper(authClient, request);
        try {
          return yield invokeAsync(handleResponseCode, HandleResponseCode, this.logger, this.performanceClient, request.correlationId)(silentRequest, serverParams, pkceCodes.verifier, this.apiId, this.config, authClient, this.browserStorage, this.nativeStorage, this.eventHandler, this.logger, this.performanceClient, this.platformAuthProvider, this.tokenBindingKeyManager);
        } catch (e) {
          yield removeTokenBindingKeyOnFailure(silentRequest, this.tokenBindingKeyManager, this.logger, this.performanceClient);
          throw e;
        }
      });
    }
    /**
     * Shared helper that generates PKCE codes, builds the /authorize URL,
     * loads it in a hidden iframe, waits for the redirect-bridge response,
     * and returns the deserialized server parameters along with the PKCE codes
     * and the request that was sent.
     */
    silentAuthorizeHelper(authClient, request) {
      return __async(this, null, function* () {
        const correlationId = request.correlationId;
        const pkceCodes = yield invokeAsync(generatePkceCodes, GeneratePkceCodes, this.logger, this.performanceClient, correlationId)(this.performanceClient, this.logger, correlationId);
        const tokenBindingParams = yield getTokenBindingRequestParams(request, this.tokenBindingKeyManager, this.logger, this.performanceClient);
        const silentRequest = __spreadValues(__spreadProps(__spreadValues({}, request), {
          codeChallenge: pkceCodes.challenge
        }), tokenBindingParams);
        try {
          const iframe = createHiddenIframe();
          const responseType = this.config.auth.OIDCOptions.responseMode;
          let responseString;
          try {
            const responsePromise = invokeAsync(this.waitForIframeResponse.bind(this), SilentHandlerMonitorIframeForHash, this.logger, this.performanceClient, correlationId)(iframe, request);
            responsePromise.catch(() => {
            });
            if (request.httpMethod === Constants_exports.HttpMethod.POST) {
              yield invokeAsync(initiateCodeFlowWithPost, SilentHandlerInitiateAuthRequest, this.logger, this.performanceClient, correlationId)(iframe, this.config, authClient.authority, silentRequest, this.logger, this.performanceClient);
            } else {
              const navigateUrl = yield invokeAsync(getAuthCodeRequestUrl, PerformanceEvents_exports.GetAuthCodeUrl, this.logger, this.performanceClient, correlationId)(this.config, authClient.authority, silentRequest, this.logger, this.performanceClient);
              yield invokeAsync(initiateCodeRequest, SilentHandlerInitiateAuthRequest, this.logger, this.performanceClient, correlationId)(iframe, navigateUrl, this.logger, correlationId);
            }
            responseString = yield responsePromise;
          } finally {
            invoke(removeHiddenIframe, RemoveHiddenIframe, this.logger, this.performanceClient, correlationId)(iframe);
          }
          const serverParams = invoke(deserializeResponse, DeserializeResponse, this.logger, this.performanceClient, correlationId)(responseString, responseType, this.logger, this.correlationId);
          return { serverParams, pkceCodes, silentRequest };
        } catch (e) {
          yield removeTokenBindingKeyOnFailure(silentRequest, this.tokenBindingKeyManager, this.logger, this.performanceClient);
          throw e;
        }
      });
    }
    waitForIframeResponse(iframe, request) {
      return __async(this, null, function* () {
        if (this.waitForIframeResponseHook) {
          return this.waitForIframeResponseHook(iframe, request);
        }
        return waitForBridgeResponse(this.config.system.iframeBridgeTimeout, this.logger, request, this.performanceClient, this.config.experimental);
      });
    }
  };

  // node_modules/@azure/msal-browser/dist/interaction_client/SilentRefreshClient.mjs
  var SilentRefreshClient = class extends StandardInteractionClient {
    /**
     * Exchanges the refresh token for new tokens
     * @param request
     */
    acquireToken(request) {
      return __async(this, null, function* () {
        const baseRequest = yield invokeAsync(initializeBaseRequest, InitializeBaseRequest, this.logger, this.performanceClient, request.correlationId)(request, this.config, this.performanceClient, this.logger, this.correlationId);
        const tokenBindingParams = yield getTokenBindingRequestParams(baseRequest, this.tokenBindingKeyManager, this.logger, this.performanceClient);
        const silentRequest = __spreadValues(__spreadValues(__spreadValues({}, request), baseRequest), tokenBindingParams);
        if (request.redirectUri) {
          silentRequest.redirectUri = getRedirectUri(request.redirectUri, this.config.auth.redirectUri, this.logger, this.correlationId);
        }
        const serverTelemetryManager = initializeServerTelemetryManager(ApiId.acquireTokenSilent_silentFlow, this.config.auth.clientId, this.correlationId, this.browserStorage, this.logger, void 0, this.config.system.serverTelemetryEnabled);
        const refreshTokenClient = yield this.createRefreshTokenClient({
          serverTelemetryManager,
          authorityUrl: silentRequest.authority,
          azureCloudOptions: silentRequest.azureCloudOptions,
          account: silentRequest.account
        });
        return invokeAsync(refreshTokenClient.acquireTokenByRefreshToken.bind(refreshTokenClient), RefreshTokenClientAcquireTokenByRefreshToken, this.logger, this.performanceClient, request.correlationId)(silentRequest, ApiId.acquireTokenSilent_silentFlow).catch((e) => {
          e.correlationId = this.correlationId;
          serverTelemetryManager.cacheFailedRequest(e);
          throw e;
        });
      });
    }
    /**
     * Currently Unsupported
     */
    logout() {
      return Promise.reject(createBrowserAuthError(silentLogoutUnsupported, ""));
    }
    /**
     * Creates a Refresh Client with the given authority, or the default authority.
     * @param params {
     *         serverTelemetryManager: ServerTelemetryManager;
     *         authorityUrl?: string;
     *         azureCloudOptions?: AzureCloudOptions;
     *         extraQueryParams?: StringDict;
     *         account?: AccountInfo;
     *        }
     */
    createRefreshTokenClient(params) {
      return __async(this, null, function* () {
        const clientConfig = yield invokeAsync(this.getClientConfiguration.bind(this), StandardInteractionClientGetClientConfiguration, this.logger, this.performanceClient, this.correlationId)({
          serverTelemetryManager: params.serverTelemetryManager,
          requestAuthority: params.authorityUrl,
          requestAzureCloudOptions: params.azureCloudOptions,
          requestExtraQueryParameters: params.extraQueryParameters,
          account: params.account
        });
        return new RefreshTokenClient(clientConfig, this.performanceClient);
      });
    }
  };

  // node_modules/@azure/msal-browser/dist/interaction_client/HybridSpaAuthorizationCodeClient.mjs
  var HybridSpaAuthorizationCodeClient = class extends AuthorizationCodeClient {
    constructor(config, performanceClient) {
      super(config, performanceClient);
      this.includeRedirectUri = false;
    }
  };

  // node_modules/@azure/msal-browser/dist/interaction_client/SilentAuthCodeClient.mjs
  var SilentAuthCodeClient = class extends StandardInteractionClient {
    constructor(config, storageImpl, browserCrypto, logger, eventHandler, navigationClient, apiId, performanceClient, correlationId, platformAuthProvider, tokenBindingKeyManager) {
      super(config, storageImpl, browserCrypto, logger, eventHandler, navigationClient, performanceClient, correlationId, platformAuthProvider, tokenBindingKeyManager);
      this.apiId = apiId;
    }
    /**
     * Acquires a token silently by redeeming an authorization code against the /token endpoint
     * @param request
     */
    acquireToken(request) {
      return __async(this, null, function* () {
        if (!request.code) {
          throw createBrowserAuthError(authCodeRequired, this.correlationId);
        }
        const silentRequest = yield invokeAsync(initializeAuthorizationRequest, StandardInteractionClientInitializeAuthorizationRequest, this.logger, this.performanceClient, this.correlationId)(
          request,
          InteractionType.Silent,
          this.config,
          this.browserCrypto,
          this.browserStorage,
          this.logger,
          this.performanceClient,
          /*
           * correlationId is optional in request payload, while this.correlationId is always instantiated as request.correlationId || createGuid().
           * Each auth request creates a new instance of *Client so we can safely use this.correlationId.
           */
          this.correlationId
        );
        const serverTelemetryManager = initializeServerTelemetryManager(this.apiId, this.config.auth.clientId, this.correlationId, this.browserStorage, this.logger, void 0, this.config.system.serverTelemetryEnabled);
        try {
          const tokenBindingParams = yield getTokenBindingRequestParams(silentRequest, this.tokenBindingKeyManager, this.logger, this.performanceClient);
          const authCodeRequest = __spreadValues(__spreadProps(__spreadValues({}, silentRequest), {
            code: request.code
          }), tokenBindingParams);
          const clientConfig = yield invokeAsync(this.getClientConfiguration.bind(this), StandardInteractionClientGetClientConfiguration, this.logger, this.performanceClient, this.correlationId)({
            serverTelemetryManager,
            requestAuthority: silentRequest.authority,
            requestAzureCloudOptions: silentRequest.azureCloudOptions,
            requestExtraQueryParameters: silentRequest.extraQueryParameters,
            account: silentRequest.account
          });
          const authClient = new HybridSpaAuthorizationCodeClient(clientConfig, this.performanceClient);
          this.logger.verbose("1uic5e", this.correlationId);
          const interactionHandler = new InteractionHandler(authClient, this.browserStorage, authCodeRequest, this.logger, this.performanceClient);
          return yield invokeAsync(interactionHandler.handleCodeResponseFromServer.bind(interactionHandler), PerformanceEvents_exports.HandleCodeResponseFromServer, this.logger, this.performanceClient, this.correlationId)({
            code: request.code,
            msgraph_host: request.msGraphHost,
            cloud_graph_host_name: request.cloudGraphHostName,
            cloud_instance_host_name: request.cloudInstanceHostName
          }, silentRequest, this.apiId, false);
        } catch (e) {
          if (e instanceof AuthError) {
            e.correlationId = this.correlationId;
            serverTelemetryManager.cacheFailedRequest(e);
          }
          throw e;
        }
      });
    }
    /**
     * Currently Unsupported
     */
    logout() {
      return Promise.reject(createBrowserAuthError(silentLogoutUnsupported, ""));
    }
  };

  // node_modules/@azure/msal-browser/dist/utils/MsalFrameStatsUtils.mjs
  function collectInstanceStats(currentClientId, performanceEvent, logger, correlationId) {
    var _a;
    const frameInstances = (
      // @ts-ignore
      ((_a = window.msal) == null ? void 0 : _a.clientIds) || []
    );
    const msalInstanceCount = frameInstances.length;
    const sameClientIdInstanceCount = frameInstances.filter((i) => i === currentClientId).length;
    if (sameClientIdInstanceCount > 1) {
      logger.warning("1e88vg", correlationId);
    }
    performanceEvent.add({
      msalInstanceCount,
      sameClientIdInstanceCount
    });
  }

  // node_modules/@azure/msal-browser/dist/request/SilentRequestHelpers.mjs
  function resolveSilentRequestPreparation(input, platformAuthProvider, logger, performanceClient) {
    const { request, account, correlationId, config } = input;
    const prepareRequest = account.nativeAccountId && isPlatformAuthAllowed(config, logger, correlationId, platformAuthProvider, request.authenticationScheme, performanceClient) ? preparePlatformSilentRequest : prepareWebSilentRequest;
    return prepareRequest(input);
  }
  function prepareWebSilentRequest({ request, account, correlationId, config }) {
    var _a;
    const thumbprint = getRequestThumbprint(config.auth.clientId, __spreadProps(__spreadValues({}, request), {
      authority: request.authority || config.auth.authority,
      correlationId
    }), account.homeAccountId);
    return {
      key: JSON.stringify(__spreadProps(__spreadValues({}, thumbprint), {
        accountTenantId: account.tenantId,
        forceRefresh: !!request.forceRefresh,
        cacheLookupPolicy: (_a = request.cacheLookupPolicy) != null ? _a : CacheLookupPolicy.Default,
        extraParameters: canonicalizeStringDict(request.extraParameters),
        extraQueryParameters: canonicalizeStringDict(request.extraQueryParameters)
      })),
      request,
      account
    };
  }
  function preparePlatformSilentRequest({ request, account, config }) {
    const platformRequest = snapshotPlatformSilentRequest(__spreadProps(__spreadValues({}, request), {
      account
    }));
    return {
      key: platformRequest.authenticationScheme === Constants_exports.AuthenticationScheme.DPOP ? void 0 : `platform:${getPlatformSilentRequestKey(platformRequest, config)}`,
      request: platformRequest,
      account: platformRequest.account
    };
  }
  function getPlatformSilentRequestKey(request, config) {
    var _a, _b, _c;
    const thumbprint = getRequestThumbprint(config.auth.clientId, __spreadProps(__spreadValues({}, request), {
      authority: request.authority || config.auth.authority,
      correlationId: request.correlationId || "",
      scopes: new ScopeSet([...request.scopes || [], ...Constants_exports.OIDC_DEFAULT_SCOPES], request.correlationId || "").asArray().sort()
    }), request.account.homeAccountId);
    return JSON.stringify(__spreadProps(__spreadValues({}, thumbprint), {
      accountId: request.account.nativeAccountId,
      accountTenantId: request.account.tenantId,
      accountEnvironment: request.account.environment,
      azureCloudInstance: (_a = request.azureCloudOptions) == null ? void 0 : _a.azureCloudInstance,
      cloudTenantId: (_b = request.azureCloudOptions) == null ? void 0 : _b.tenant,
      redirectUri: request.redirectUri || config.auth.redirectUri,
      nonce: request.nonce,
      prompt: request.prompt,
      state: request.state,
      loginHint: request.loginHint,
      popKid: request.popKid,
      shrNonce: request.shrNonce,
      skipBrokerClaims: request.embeddedClientId ? !!request.skipBrokerClaims : void 0,
      extraParameters: canonicalizeStringDict(request.extraParameters),
      extraQueryParameters: canonicalizeStringDict(request.extraQueryParameters),
      forceRefresh: !!request.forceRefresh,
      cacheLookupPolicy: (_c = request.cacheLookupPolicy) != null ? _c : CacheLookupPolicy.Default
    }));
  }
  function snapshotPlatformSilentRequest(request) {
    const snapshot = __spreadValues({}, request);
    delete snapshot.extraParametersNoCache;
    return __spreadProps(__spreadValues({}, snapshot), {
      scopes: [...request.scopes || []],
      account: __spreadValues({}, request.account),
      azureCloudOptions: request.azureCloudOptions ? __spreadValues({}, request.azureCloudOptions) : void 0,
      extraParameters: request.extraParameters ? __spreadValues({}, request.extraParameters) : void 0,
      extraQueryParameters: request.extraQueryParameters ? __spreadValues({}, request.extraQueryParameters) : void 0,
      attributeTokens: request.attributeTokens ? [...request.attributeTokens] : void 0,
      storeInCache: request.storeInCache ? __spreadValues({}, request.storeInCache) : void 0
    });
  }
  function canonicalizeStringDict(values = {}) {
    return Object.keys(values).sort().map((key) => [key, values[key]]);
  }

  // node_modules/@azure/msal-browser/dist/controllers/StandardController.mjs
  function preflightCheck2(initialized, performanceEvent, config, request) {
    try {
      preflightCheck(initialized);
      enforceResourceParameter(config.auth.isMcp, request);
    } catch (e) {
      performanceEvent.end({ success: false }, e, request.account);
      throw e;
    }
  }
  var StandardController = class _StandardController {
    /**
     * @constructor
     * Constructor for the PublicClientApplication used to instantiate the PublicClientApplication object
     *
     * Important attributes in the Configuration object for auth are:
     * - clientID: the application ID of your application. You can obtain one by registering your application with our Application registration portal : https://portal.azure.com/#blade/Microsoft_AAD_IAM/ActiveDirectoryMenuBlade/RegisteredAppsPreview
     * - authority: the authority URL for your application.
     * - redirect_uri: the uri of your application registered in the portal.
     *
     * In Azure AD, authority is a URL indicating the Azure active directory that MSAL uses to obtain tokens.
     * It is of the form https://login.microsoftonline.com/{Enter_the_Tenant_Info_Here}
     * If your application supports Accounts in one organizational directory, replace "Enter_the_Tenant_Info_Here" value with the Tenant Id or Tenant name (for example, contoso.microsoft.com).
     * If your application supports Accounts in any organizational directory, replace "Enter_the_Tenant_Info_Here" value with organizations.
     * If your application supports Accounts in any organizational directory and personal Microsoft accounts, replace "Enter_the_Tenant_Info_Here" value with common.
     * To restrict support to Personal Microsoft accounts only, replace "Enter_the_Tenant_Info_Here" value with consumers.
     *
     * In Azure B2C, authority is of the form https://{instance}/tfp/{tenant}/{policyName}/
     * Full B2C functionality will be available in this library in future versions.
     *
     * @param configuration Object for the MSAL PublicClientApplication instance
     */
    constructor(operatingContext) {
      this.operatingContext = operatingContext;
      this.isBrowserEnvironment = this.operatingContext.isBrowserEnvironment();
      this.config = operatingContext.getConfig();
      this.initialized = false;
      this.logger = this.operatingContext.getLogger();
      this.networkClient = this.config.system.networkClient;
      this.navigationClient = this.config.system.navigationClient;
      this.redirectResponse = /* @__PURE__ */ new Map();
      this.hybridAuthCodeResponses = /* @__PURE__ */ new Map();
      this.performanceClient = this.config.telemetry.client;
      this.performanceClient.addGlobalFields({
        allowPlatformBroker: this.config.system.allowPlatformBroker
      });
      if (this.isBrowserEnvironment) {
        this.browserCrypto = new CryptoOps(this.logger, this.performanceClient);
        this.tokenBindingKeyManager = new TokenBindingKeyManager(this.logger, this.performanceClient);
      } else {
        this.browserCrypto = DEFAULT_CRYPTO_IMPLEMENTATION;
        this.tokenBindingKeyManager = DEFAULT_TOKEN_BINDING_KEY_MANAGER;
      }
      this.eventHandler = new EventHandler(this.logger);
      this.browserStorage = this.isBrowserEnvironment ? new BrowserCacheManager(this.config.auth.clientId, this.config.cache, this.browserCrypto, this.logger, this.performanceClient, this.eventHandler, buildStaticAuthorityOptions(this.config.auth), this.tokenBindingKeyManager) : DEFAULT_BROWSER_CACHE_MANAGER(this.config.auth.clientId, this.logger, this.performanceClient, this.eventHandler, void 0, this.tokenBindingKeyManager);
      const nativeCacheOptions = {
        cacheLocation: BrowserCacheLocation.MemoryStorage,
        cacheRetentionDays: 5
      };
      this.nativeInternalStorage = new BrowserCacheManager(this.config.auth.clientId, nativeCacheOptions, this.browserCrypto, this.logger, this.performanceClient, this.eventHandler, void 0, this.tokenBindingKeyManager);
      this.activeSilentTokenRequests = /* @__PURE__ */ new Map();
      this.trackStateChange = this.trackStateChange.bind(this);
      this.trackStateChangeWithMeasurement = this.trackStateChangeWithMeasurement.bind(this);
    }
    static createController(operatingContext, request) {
      return __async(this, null, function* () {
        const controller = new _StandardController(operatingContext);
        yield controller.initialize(request);
        return controller;
      });
    }
    trackStateChange(correlationId, event) {
      if (!correlationId) {
        return;
      }
      if (event.type === "visibilitychange") {
        this.logger.info("16v6hv", correlationId);
        this.performanceClient.incrementFields({ visibilityChangeCount: 1 }, correlationId);
      } else if (event.type === "online") {
        this.logger.info("0zirfd", correlationId);
        this.performanceClient.incrementFields({ onlineStatusChangeCount: 1 }, correlationId);
      } else if (event.type === "offline") {
        this.logger.info("1xk9ef", correlationId);
        this.performanceClient.incrementFields({ onlineStatusChangeCount: 1 }, correlationId);
      }
    }
    /**
     * Initializer function to perform async startup tasks such as connecting to WAM extension
     * @param request {?InitializeApplicationRequest} correlation id
     */
    initialize(request) {
      return __async(this, null, function* () {
        const correlationId = this.getRequestCorrelationId(request);
        this.logger.trace("1f7joy", correlationId);
        if (this.initialized) {
          this.logger.info("061m5x", correlationId);
          return;
        }
        if (!this.isBrowserEnvironment) {
          this.logger.info("19fvpi", correlationId);
          this.initialized = true;
          this.eventHandler.emitEvent(EventType.INITIALIZE_END, correlationId);
          return;
        }
        const allowPlatformBroker = this.config.system.allowPlatformBroker;
        const initMeasurement = this.performanceClient.startMeasurement(InitializeClientApplication, correlationId);
        this.eventHandler.emitEvent(EventType.INITIALIZE_START, correlationId);
        this.logMultipleInstances(initMeasurement, correlationId);
        initMeasurement.add({ isMcp: this.config.auth.isMcp });
        yield invokeAsync(this.browserStorage.initialize.bind(this.browserStorage), InitializeCache, this.logger, this.performanceClient, correlationId)(correlationId);
        if (allowPlatformBroker) {
          try {
            this.platformAuthProvider = yield getPlatformAuthProvider(this.logger, this.performanceClient, correlationId, this.config.system.nativeBrokerHandshakeTimeout, this.config.experimental.allowPlatformBrokerWithDOM);
          } catch (e) {
            this.logger.verbose(e, correlationId);
          }
        }
        if (this.config.cache.cacheLocation === BrowserCacheLocation.LocalStorage) {
          this.eventHandler.subscribeCrossTab();
        }
        !this.config.system.navigatePopups && (yield this.preGeneratePkceCodes(correlationId));
        this.initialized = true;
        this.eventHandler.emitEvent(EventType.INITIALIZE_END, correlationId);
        initMeasurement.end({
          allowPlatformBroker,
          success: true
        });
      });
    }
    // #region Redirect Flow
    /**
     * Event handler function which allows users to fire events after the PublicClientApplication object
     * has loaded during redirect flows. This should be invoked on all page loads involved in redirect
     * auth flows.
     * @param hash Hash to process. Defaults to the current value of window.location.hash. Only needs to be provided explicitly if the response to be handled is not contained in the current value.
     * @param options Object containing optional configuration for redirect promise handling.
     * @returns Token response or null. If the return value is null, then no auth redirect was detected.
     */
    handleRedirectPromise(options) {
      return __async(this, null, function* () {
        this.logger.verbose("02l8bm", "");
        blockAPICallsBeforeInitialize(this.initialized);
        if (this.isBrowserEnvironment) {
          const redirectResponseKey = (options == null ? void 0 : options.hash) || "";
          let response = this.redirectResponse.get(redirectResponseKey);
          if (typeof response === "undefined") {
            response = this.handleRedirectPromiseInternal(options);
            this.redirectResponse.set(redirectResponseKey, response);
            this.logger.verbose("1wn9kp", "");
          } else {
            this.logger.verbose("0w0gm3", "");
          }
          return response;
        }
        this.logger.verbose("12xi63", "");
        return null;
      });
    }
    /**
     * The internal details of handleRedirectPromise. This is separated out to a helper to allow handleRedirectPromise to memoize requests
     * @param hash
     * @returns
     */
    handleRedirectPromiseInternal(options) {
      return __async(this, null, function* () {
        var _a;
        const responseString = (options == null ? void 0 : options.hash) || (this.config.auth.OIDCOptions.responseMode === Constants_exports.ResponseMode.QUERY ? window.location.search : window.location.hash);
        const anyClientInteractionInProgress = this.browserStorage.isInteractionInProgress(false);
        const currentClientInteraction = this.browserStorage.isInteractionInProgress(true);
        const isBridgeCallback = isInPopup() || isInIframe() && !this.config.system.allowRedirectInIframe;
        if (!isBridgeCallback && (!anyClientInteractionInProgress || currentClientInteraction)) {
          clearHash(window);
        }
        if (!currentClientInteraction) {
          this.logger.info("0le6uv", "");
          return null;
        }
        const interactionType = (_a = this.browserStorage.getInteractionInProgress()) == null ? void 0 : _a.type;
        if (interactionType === INTERACTION_TYPE.SIGNOUT) {
          this.logger.verbose("1ywcv2", "");
          this.browserStorage.setInteractionInProgress(false);
          return null;
        }
        const loggedInAccounts = this.getAllAccounts();
        const platformBrokerRequest = this.browserStorage.getCachedNativeRequest();
        const useNative = platformBrokerRequest && !(options == null ? void 0 : options.hash);
        let rootMeasurement;
        let redirectResponse;
        let cachedRedirectRequest;
        try {
          if (useNative && this.platformAuthProvider) {
            const correlationId = (platformBrokerRequest == null ? void 0 : platformBrokerRequest.correlationId) || "";
            this.eventHandler.emitEvent(EventType.HANDLE_REDIRECT_START, correlationId, InteractionType.Redirect);
            rootMeasurement = this.performanceClient.startMeasurement(AcquireTokenRedirect, correlationId);
            this.logger.trace("12v7is", correlationId);
            rootMeasurement.add({
              isPlatformBrokerRequest: true
            });
            const nativeClient = new PlatformAuthInteractionClient(this.config, this.browserStorage, this.browserCrypto, this.logger, this.eventHandler, this.navigationClient, ApiId.handleRedirectPromise, this.performanceClient, this.platformAuthProvider, platformBrokerRequest.accountId, this.nativeInternalStorage, platformBrokerRequest.correlationId, this.tokenBindingKeyManager);
            redirectResponse = invokeAsync(nativeClient.handleRedirectPromise.bind(nativeClient), HandleNativeRedirectPromiseMeasurement, this.logger, this.performanceClient, rootMeasurement.event.correlationId)();
          } else {
            const [standardRequest, codeVerifier] = this.browserStorage.getCachedRequest("");
            cachedRedirectRequest = standardRequest;
            const correlationId = standardRequest.correlationId;
            this.eventHandler.emitEvent(EventType.HANDLE_REDIRECT_START, correlationId, InteractionType.Redirect);
            rootMeasurement = this.performanceClient.startMeasurement(AcquireTokenRedirect, correlationId);
            this.logger.trace("0znzs5", correlationId);
            const redirectClient = this.createRedirectClient(correlationId);
            redirectResponse = invokeAsync(redirectClient.handleRedirectPromise.bind(redirectClient), HandleRedirectPromiseMeasurement, this.logger, this.performanceClient, rootMeasurement.event.correlationId)(standardRequest, codeVerifier, rootMeasurement, (options == null ? void 0 : options.hash) ? options : __spreadProps(__spreadValues({}, options), { hash: responseString }));
          }
        } catch (e) {
          this.browserStorage.resetRequestCache("");
          throw e;
        }
        return redirectResponse.then((result) => {
          var _a2;
          if (result) {
            this.browserStorage.resetRequestCache(result.correlationId);
            this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_SUCCESS, result.correlationId, InteractionType.Redirect, result);
            this.logger.verbose("0ui8f5", result.correlationId);
            const isLoggingIn = loggedInAccounts.length < this.getAllAccounts().length;
            if (isLoggingIn) {
              this.eventHandler.emitEvent(EventType.LOGIN_SUCCESS, result.correlationId, InteractionType.Redirect, result.account);
              this.logger.verbose("16im3l", result.correlationId);
            }
            rootMeasurement.end({
              success: true,
              isNativeBroker: (_a2 = result.fromPlatformBroker) != null ? _a2 : false
            }, void 0, result.account);
            this.verifySsoCapability(cachedRedirectRequest, InteractionType.Redirect);
          } else {
            if (!!rootMeasurement.event.errorCode) {
              rootMeasurement.end({ success: false });
            } else {
              rootMeasurement.discard();
            }
          }
          this.eventHandler.emitEvent(EventType.HANDLE_REDIRECT_END, rootMeasurement.event.correlationId, InteractionType.Redirect);
          return result;
        }).catch((e) => {
          this.browserStorage.resetRequestCache(rootMeasurement.event.correlationId);
          const eventError = e;
          this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_FAILURE, rootMeasurement.event.correlationId, InteractionType.Redirect, null, eventError);
          this.eventHandler.emitEvent(EventType.HANDLE_REDIRECT_END, rootMeasurement.event.correlationId, InteractionType.Redirect);
          rootMeasurement.end({
            success: false
          }, eventError);
          throw e;
        });
      });
    }
    /**
     * Use when you want to obtain an access_token for your API by redirecting the user's browser window to the authorization endpoint. This function redirects
     * the page, so any code that follows this function will not execute.
     *
     * IMPORTANT: It is NOT recommended to have code that is dependent on the resolution of the Promise. This function will navigate away from the current
     * browser window. It currently returns a Promise in order to reflect the asynchronous nature of the code running in this function.
     *
     * @param request
     */
    acquireTokenRedirect(request) {
      return __async(this, null, function* () {
        const correlationId = this.getRequestCorrelationId(request);
        this.logger.verbose("0os66p", correlationId);
        redirectPreflightCheck(this.initialized, this.config);
        this.browserStorage.setInteractionInProgress(true, INTERACTION_TYPE.SIGNIN);
        const atrMeasurement = this.performanceClient.startMeasurement(AcquireTokenPreRedirect, correlationId);
        atrMeasurement.add({
          scenarioId: request.scenarioId
        });
        const configOnRedirectNavigateCb = this.config.auth.onRedirectNavigate;
        this.config.auth.onRedirectNavigate = (url) => {
          const navigate = typeof configOnRedirectNavigateCb === "function" ? configOnRedirectNavigateCb(url) : void 0;
          atrMeasurement.add({
            navigateCallbackResult: navigate !== false
          });
          atrMeasurement.event = atrMeasurement.end({ success: true }, void 0, request.account) || atrMeasurement.event;
          return navigate;
        };
        try {
          enforceResourceParameter(this.config.auth.isMcp, request);
          this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_START, correlationId, InteractionType.Redirect, request);
          let result;
          const platformAuthProvider = this.platformAuthProvider;
          if (this.canUsePlatformBroker(request) && platformAuthProvider) {
            const nativeRequest = this.sanitizeNativeBrokerRequest(request, correlationId);
            const nativeClient = new PlatformAuthInteractionClient(this.config, this.browserStorage, this.browserCrypto, this.logger, this.eventHandler, this.navigationClient, ApiId.acquireTokenRedirect, this.performanceClient, platformAuthProvider, this.getNativeAccountId(request), this.nativeInternalStorage, correlationId, this.tokenBindingKeyManager);
            result = invokeAsync(nativeClient.acquireTokenRedirect.bind(nativeClient), NativeInteractionClientAcquireTokenRedirect, this.logger, this.performanceClient, correlationId)(nativeRequest, atrMeasurement).catch((e) => {
              if (e instanceof NativeAuthError && isFatalNativeAuthError(e)) {
                this.platformAuthProvider = void 0;
                const redirectClient = this.createRedirectClient(correlationId);
                return redirectClient.acquireToken(request);
              } else if (e instanceof InteractionRequiredAuthError) {
                this.logger.verbose("1ipyz4", correlationId);
                const redirectClient = this.createRedirectClient(correlationId);
                return redirectClient.acquireToken(request);
              }
              throw e;
            });
          } else {
            const redirectClient = this.createRedirectClient(correlationId);
            result = redirectClient.acquireToken(request);
          }
          return yield result;
        } catch (e) {
          this.browserStorage.resetRequestCache(correlationId);
          if (atrMeasurement.event.status === 2) {
            this.performanceClient.startMeasurement(AcquireTokenRedirect, correlationId).end({ success: false }, e, request.account);
          } else {
            atrMeasurement.end({ success: false }, e, request.account);
          }
          this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_FAILURE, correlationId, InteractionType.Redirect, null, e);
          throw e;
        }
      });
    }
    // #endregion
    // #region Popup Flow
    /**
     * Use when you want to obtain an access_token for your API via opening a popup window in the user's browser
     *
     * @param request
     *
     * @returns A promise that is fulfilled when this function has completed, or rejected if an error was raised.
     */
    acquireTokenPopup(request) {
      const correlationId = this.getRequestCorrelationId(request);
      const atPopupMeasurement = this.performanceClient.startMeasurement(AcquireTokenPopup, correlationId);
      atPopupMeasurement.add({
        scenarioId: request.scenarioId
      });
      try {
        this.logger.verbose("0ch87b", correlationId);
        preflightCheck2(this.initialized, atPopupMeasurement, this.config, request);
        this.browserStorage.setInteractionInProgress(true, INTERACTION_TYPE.SIGNIN, request.overrideInteractionInProgress, correlationId);
        if (request.overrideInteractionInProgress) {
          cancelPendingPopupPollingResponse(this.logger);
        }
      } catch (e) {
        return Promise.reject(e);
      }
      const loggedInAccounts = this.getAllAccounts();
      this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_START, correlationId, InteractionType.Popup, request);
      let result;
      const pkce = this.getPreGeneratedPkceCodes(correlationId);
      if (this.canUsePlatformBroker(request)) {
        atPopupMeasurement.add({
          isPlatformBrokerRequest: true
        });
        result = this.acquireTokenNative(__spreadProps(__spreadValues({}, request), {
          correlationId
        }), ApiId.acquireTokenPopup).then((response) => {
          var _a;
          atPopupMeasurement.end({
            success: true,
            isNativeBroker: (_a = response.fromPlatformBroker) != null ? _a : false
          }, void 0, response.account);
          return response;
        }).catch((e) => {
          if (e instanceof NativeAuthError && isFatalNativeAuthError(e)) {
            this.platformAuthProvider = void 0;
            const popupClient = this.createPopupClient(correlationId);
            return popupClient.acquireToken(request, pkce);
          } else if (e instanceof InteractionRequiredAuthError) {
            this.logger.verbose("0yy5fw", correlationId);
            const popupClient = this.createPopupClient(correlationId);
            return popupClient.acquireToken(request, pkce);
          }
          throw e;
        });
      } else {
        const popupClient = this.createPopupClient(correlationId);
        result = popupClient.acquireToken(request, pkce);
      }
      return result.then((result2) => {
        var _a;
        const isLoggingIn = loggedInAccounts.length < this.getAllAccounts().length;
        this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_SUCCESS, correlationId, InteractionType.Popup, result2);
        if (isLoggingIn) {
          this.eventHandler.emitEvent(EventType.LOGIN_SUCCESS, correlationId, InteractionType.Popup, result2.account);
        }
        atPopupMeasurement.end({
          success: true,
          isNativeBroker: (_a = result2.fromPlatformBroker) != null ? _a : false,
          accessTokenSize: result2.accessToken.length,
          idTokenSize: result2.idToken.length
        }, void 0, result2.account);
        this.verifySsoCapability(request, InteractionType.Popup);
        return result2;
      }).catch((e) => {
        this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_FAILURE, correlationId, InteractionType.Popup, null, e);
        atPopupMeasurement.end({
          success: false
        }, e, request.account);
        return Promise.reject(e);
      }).finally(() => __async(this, null, function* () {
        this.browserStorage.setInteractionInProgress(false);
        if (!this.config.system.navigatePopups) {
          yield this.preGeneratePkceCodes(correlationId);
        }
      }));
    }
    trackStateChangeWithMeasurement(event) {
      const measurement = this.ssoSilentMeasurement || this.acquireTokenByCodeAsyncMeasurement;
      if (!measurement) {
        return;
      }
      if (event.type === "visibilitychange") {
        this.logger.info(`0yzimq ${measurement.event.name}`, measurement.event.correlationId);
        measurement.increment({
          visibilityChangeCount: 1
        });
      } else if (event.type === "online") {
        this.logger.info(`1caf53 ${measurement.event.name}`, measurement.event.correlationId);
        measurement.increment({
          onlineStatusChangeCount: 1
        });
      } else if (event.type === "offline") {
        this.logger.info(`0fdyk7 ${measurement.event.name}`, measurement.event.correlationId);
        measurement.increment({
          onlineStatusChangeCount: 1
        });
      }
    }
    addStateChangeListeners(listener) {
      document.addEventListener("visibilitychange", listener);
      window.addEventListener("online", listener);
      window.addEventListener("offline", listener);
    }
    removeStateChangeListeners(listener) {
      document.removeEventListener("visibilitychange", listener);
      window.removeEventListener("online", listener);
      window.removeEventListener("offline", listener);
    }
    /**
     * Reads the cached ssoCapable value from localStorage.
     * @returns The cached ssoCapable boolean value, or undefined if not cached or expired.
     */
    getCachedSsoCapable() {
      try {
        const cachedValue = window.localStorage.getItem(SSO_CAPABLE);
        if (cachedValue) {
          const parsed = JSON.parse(cachedValue);
          if (parsed && typeof parsed.ssoCapable === "boolean" && parsed.expiresOn && Date.now() < parsed.expiresOn) {
            return parsed.ssoCapable;
          }
        }
      } catch (e) {
      }
      return void 0;
    }
    /**
     * SSO capability verification in the background.
     * This method makes an iframe request to /authorize to verify SSO capability without calling /token.
     * This method does not block the caller and tracks telemetry for success/failure.
     * This method only executes if verifySSO is set to true in the auth configuration.
     * The result is cached in localStorage with a 24-hour TTL; the SSO verification call
     * is only attempted when the cached value is absent or expired.
     * @param request - The original request used for the authentication flow
     * @param interactionType - The interactionType of the AT operation for logging purposes
     */
    verifySsoCapability(request, interactionType) {
      if (!this.config.auth.verifySSO) {
        return;
      }
      const ssoCacheKey = SSO_CAPABLE;
      const SSO_CAPABLE_TTL_MS = 24 * 60 * 60 * 1e3;
      const cachedSsoCapable = this.getCachedSsoCapable();
      if (cachedSsoCapable !== void 0) {
        this.logger.verbose(`13poou ${interactionType}`, "");
        return;
      }
      const correlationId = createNewGuid();
      const ssoCapableMeasurement = this.performanceClient.startMeasurement(SsoCapable, correlationId);
      ssoCapableMeasurement.add({
        "ext.interactionType": interactionType
      });
      this.logger.verbose(`0pbr0i ${interactionType}`, correlationId);
      setTimeout(() => {
        const ssoVerificationRequest = __spreadProps(__spreadValues({}, request), {
          correlationId
        });
        const silentIframeClient = this.createSilentIframeClient(correlationId);
        silentIframeClient.verifySso(ssoVerificationRequest).then((result) => {
          this.logger.verbose(`1gd1iv ${interactionType} ${result}`, correlationId);
          try {
            const cacheEntry = JSON.stringify({
              ssoCapable: result,
              expiresOn: Date.now() + SSO_CAPABLE_TTL_MS
            });
            window.localStorage.setItem(ssoCacheKey, cacheEntry);
          } catch (e) {
            this.logger.warning(`18lmoj ${interactionType}`, correlationId);
          }
          ssoCapableMeasurement.end({
            fromCache: false,
            success: result
          }, void 0);
        }).catch((error) => {
          this.logger.warning(`05g83w ${interactionType} ${error.message}`, correlationId);
          try {
            window.localStorage.removeItem(ssoCacheKey);
          } catch (e) {
            this.logger.warning(`0nlf9q ${interactionType}`, correlationId);
          }
          ssoCapableMeasurement.end({
            fromCache: false,
            success: false
          }, error);
        });
      }, 0);
    }
    // #endregion
    // #region Silent Flow
    /**
     * This function uses a hidden iframe to fetch an authorization code from the eSTS. There are cases where this may not work:
     * - Any browser using a form of Intelligent Tracking Prevention
     * - If there is not an established session with the service
     *
     * In these cases, the request must be done inside a popup or full frame redirect.
     *
     * For the cases where interaction is required, you cannot send a request with prompt=none.
     *
     * If your refresh token has expired, you can use this function to fetch a new set of tokens silently as long as
     * you session on the server still exists.
     * @param request {@link SsoSilentRequest}
     *
     * @returns A promise that is fulfilled when this function has completed, or rejected if an error was raised.
     */
    ssoSilent(request) {
      return __async(this, null, function* () {
        var _a, _b, _c;
        const correlationId = this.getRequestCorrelationId(request);
        const validRequest = __spreadProps(__spreadValues({}, request), {
          correlationId
        });
        this.ssoSilentMeasurement = this.performanceClient.startMeasurement(SsoSilent, correlationId);
        (_a = this.ssoSilentMeasurement) == null ? void 0 : _a.add({
          scenarioId: request.scenarioId,
          ssoCapable: this.getCachedSsoCapable()
        });
        preflightCheck2(this.initialized, this.ssoSilentMeasurement, this.config, validRequest);
        (_b = this.ssoSilentMeasurement) == null ? void 0 : _b.increment({
          visibilityChangeCount: 0,
          onlineStatusChangeCount: 0
        });
        this.addStateChangeListeners(this.trackStateChangeWithMeasurement);
        const loggedInAccounts = this.getAllAccounts();
        this.logger.verbose("0w1b45", correlationId);
        this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_START, correlationId, InteractionType.Silent, validRequest);
        let result;
        if (this.canUsePlatformBroker(validRequest)) {
          (_c = this.ssoSilentMeasurement) == null ? void 0 : _c.add({
            isPlatformBrokerRequest: true
          });
          result = this.acquireTokenNative(validRequest, ApiId.ssoSilent).catch((e) => {
            if (e instanceof NativeAuthError && isFatalNativeAuthError(e)) {
              this.platformAuthProvider = void 0;
              const silentIframeClient = this.createSilentIframeClient(validRequest.correlationId);
              return silentIframeClient.acquireToken(validRequest);
            }
            throw e;
          });
        } else {
          const silentIframeClient = this.createSilentIframeClient(validRequest.correlationId);
          result = silentIframeClient.acquireToken(validRequest);
        }
        return result.then((response) => {
          var _a2, _b2;
          const isLoggingIn = loggedInAccounts.length < this.getAllAccounts().length;
          this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_SUCCESS, correlationId, InteractionType.Silent, response);
          if (isLoggingIn) {
            this.eventHandler.emitEvent(EventType.LOGIN_SUCCESS, correlationId, InteractionType.Silent, response.account);
          }
          (_b2 = this.ssoSilentMeasurement) == null ? void 0 : _b2.end({
            success: true,
            isNativeBroker: (_a2 = response.fromPlatformBroker) != null ? _a2 : false,
            accessTokenSize: response.accessToken.length,
            idTokenSize: response.idToken.length
          }, void 0, response.account);
          return response;
        }).catch((e) => {
          var _a2;
          this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_FAILURE, correlationId, InteractionType.Silent, null, e);
          (_a2 = this.ssoSilentMeasurement) == null ? void 0 : _a2.end({
            success: false
          }, e, request.account);
          throw e;
        }).finally(() => {
          this.removeStateChangeListeners(this.trackStateChangeWithMeasurement);
        });
      });
    }
    /**
     * This function redeems an authorization code (passed as code) from the eSTS token endpoint.
     * This authorization code should be acquired server-side using a confidential client to acquire a spa_code.
     * This API is not indended for normal authorization code acquisition and redemption.
     *
     * Redemption of this authorization code will not require PKCE, as it was acquired by a confidential client.
     *
     * @param request {@link AuthorizationCodeRequest}
     * @returns A promise that is fulfilled when this function has completed, or rejected if an error was raised.
     */
    acquireTokenByCode(request) {
      return __async(this, null, function* () {
        var _a;
        const correlationId = this.getRequestCorrelationId(request);
        this.logger.trace("0ch6ga", correlationId);
        const atbcMeasurement = this.performanceClient.startMeasurement(AcquireTokenByCode, correlationId);
        preflightCheck2(this.initialized, atbcMeasurement, this.config, request);
        this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_START, correlationId, InteractionType.Silent, request);
        atbcMeasurement.add({ scenarioId: request.scenarioId });
        try {
          if (request.code && request.nativeAccountId) {
            throw createBrowserAuthError(spaCodeAndNativeAccountIdPresent, correlationId);
          } else if (request.code) {
            const hybridAuthCode = request.code;
            let response = this.hybridAuthCodeResponses.get(hybridAuthCode);
            if (!response) {
              this.logger.verbose("06eh73", correlationId);
              response = this.acquireTokenByCodeAsync(__spreadProps(__spreadValues({}, request), {
                correlationId
              })).then((result) => {
                this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_SUCCESS, correlationId, InteractionType.Silent, result);
                this.hybridAuthCodeResponses.delete(hybridAuthCode);
                atbcMeasurement.end({
                  success: true,
                  isNativeBroker: false,
                  accessTokenSize: result.accessToken.length,
                  idTokenSize: result.idToken.length
                }, void 0, result.account);
                return result;
              }).catch((error) => {
                this.hybridAuthCodeResponses.delete(hybridAuthCode);
                this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_FAILURE, correlationId, InteractionType.Silent, null, error);
                atbcMeasurement.end({
                  success: false
                }, error);
                throw error;
              });
              this.hybridAuthCodeResponses.set(hybridAuthCode, response);
            } else {
              this.logger.verbose("0qgp28", correlationId);
              atbcMeasurement.discard();
            }
            return yield response;
          } else if (request.nativeAccountId) {
            if (this.canUsePlatformBroker(request, request.nativeAccountId)) {
              atbcMeasurement.add({
                isPlatformBrokerRequest: true
              });
              const result = yield this.acquireTokenNative(__spreadProps(__spreadValues({}, request), {
                correlationId
              }), ApiId.acquireTokenByCode, request.nativeAccountId).catch((e) => {
                if (e instanceof NativeAuthError && isFatalNativeAuthError(e)) {
                  this.platformAuthProvider = void 0;
                }
                throw e;
              });
              atbcMeasurement.end({
                success: true,
                isNativeBroker: (_a = result.fromPlatformBroker) != null ? _a : false
              }, void 0, result.account);
              return result;
            } else {
              throw createBrowserAuthError(unableToAcquireTokenFromNativePlatform, correlationId);
            }
          } else {
            throw createBrowserAuthError(authCodeOrNativeAccountIdRequired, correlationId);
          }
        } catch (e) {
          this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_FAILURE, correlationId, InteractionType.Silent, null, e);
          atbcMeasurement.end({
            success: false
          }, e);
          throw e;
        }
      });
    }
    /**
     * Creates a SilentAuthCodeClient to redeem an authorization code.
     * @param request
     * @returns Result of the operation to redeem the authorization code
     */
    acquireTokenByCodeAsync(request) {
      return __async(this, null, function* () {
        var _a;
        const correlationId = this.getRequestCorrelationId(request);
        this.logger.trace("10d9hy", correlationId);
        this.acquireTokenByCodeAsyncMeasurement = this.performanceClient.startMeasurement(AcquireTokenByCodeAsync, correlationId);
        (_a = this.acquireTokenByCodeAsyncMeasurement) == null ? void 0 : _a.increment({
          visibilityChangeCount: 0,
          onlineStatusChangeCount: 0
        });
        this.addStateChangeListeners(this.trackStateChangeWithMeasurement);
        const silentAuthCodeClient = this.createSilentAuthCodeClient(correlationId);
        const silentTokenResult = yield silentAuthCodeClient.acquireToken(request).then((response) => {
          var _a2;
          (_a2 = this.acquireTokenByCodeAsyncMeasurement) == null ? void 0 : _a2.end({
            success: true,
            isNativeBroker: false,
            fromCache: response.fromCache
          });
          return response;
        }).catch((tokenRenewalError) => {
          var _a2;
          (_a2 = this.acquireTokenByCodeAsyncMeasurement) == null ? void 0 : _a2.end({
            success: false
          }, tokenRenewalError);
          throw tokenRenewalError;
        }).finally(() => {
          this.removeStateChangeListeners(this.trackStateChangeWithMeasurement);
        });
        return silentTokenResult;
      });
    }
    /**
     * Attempt to acquire an access token from the cache
     * @param silentCacheClient SilentCacheClient
     * @param commonRequest CommonSilentFlowRequest
     * @param silentRequest SilentRequest
     * @returns A promise that, when resolved, returns the access token
     */
    acquireTokenFromCache(commonRequest, cacheLookupPolicy) {
      return __async(this, null, function* () {
        switch (cacheLookupPolicy) {
          case CacheLookupPolicy.Default:
          case CacheLookupPolicy.AccessToken:
          case CacheLookupPolicy.AccessTokenAndRefreshToken:
            const silentCacheClient = this.createSilentCacheClient(commonRequest.correlationId);
            return invokeAsync(silentCacheClient.acquireToken.bind(silentCacheClient), SilentCacheClientAcquireToken, this.logger, this.performanceClient, commonRequest.correlationId)(commonRequest);
          default:
            throw createClientAuthError(ClientAuthErrorCodes_exports.tokenRefreshRequired, commonRequest.correlationId);
        }
      });
    }
    /**
     * Attempt to acquire an access token via a refresh token
     * @param commonRequest CommonSilentFlowRequest
     * @param cacheLookupPolicy CacheLookupPolicy
     * @returns A promise that, when resolved, returns the access token
     */
    acquireTokenByRefreshToken(commonRequest, cacheLookupPolicy) {
      return __async(this, null, function* () {
        switch (cacheLookupPolicy) {
          case CacheLookupPolicy.Default:
          case CacheLookupPolicy.AccessTokenAndRefreshToken:
          case CacheLookupPolicy.RefreshToken:
          case CacheLookupPolicy.RefreshTokenAndNetwork:
            const silentRefreshClient = this.createSilentRefreshClient(commonRequest.correlationId);
            return invokeAsync(silentRefreshClient.acquireToken.bind(silentRefreshClient), SilentRefreshClientAcquireToken, this.logger, this.performanceClient, commonRequest.correlationId)(commonRequest);
          default:
            throw createClientAuthError(ClientAuthErrorCodes_exports.tokenRefreshRequired, commonRequest.correlationId);
        }
      });
    }
    /**
     * Attempt to acquire an access token via an iframe
     * @param request CommonSilentFlowRequest
     * @returns A promise that, when resolved, returns the access token
     */
    acquireTokenBySilentIframe(request) {
      return __async(this, null, function* () {
        const silentIframeClient = this.createSilentIframeClient(request.correlationId);
        return invokeAsync(silentIframeClient.acquireToken.bind(silentIframeClient), SilentIframeClientAcquireToken, this.logger, this.performanceClient, request.correlationId)(request);
      });
    }
    // #endregion
    // #region Logout
    /**
     * Use to log out the current user, and redirect the user to the postLogoutRedirectUri.
     * Default behaviour is to redirect the user to `window.location.href`.
     * @param logoutRequest
     */
    logoutRedirect(logoutRequest) {
      return __async(this, null, function* () {
        const correlationId = this.getRequestCorrelationId(logoutRequest);
        redirectPreflightCheck(this.initialized, this.config);
        this.browserStorage.setInteractionInProgress(true, INTERACTION_TYPE.SIGNOUT);
        try {
          yield this.clearNativeCache(logoutRequest == null ? void 0 : logoutRequest.account, correlationId);
        } catch (error) {
          this.browserStorage.setInteractionInProgress(false);
          throw error;
        }
        const redirectClient = this.createRedirectClient(correlationId);
        return redirectClient.logout(logoutRequest);
      });
    }
    /**
     * Clears local cache for the current user then opens a popup window prompting the user to sign-out of the server
     * @param logoutRequest
     */
    logoutPopup(logoutRequest) {
      try {
        const correlationId = this.getRequestCorrelationId(logoutRequest);
        preflightCheck(this.initialized);
        this.browserStorage.setInteractionInProgress(true, INTERACTION_TYPE.SIGNOUT);
        const popupClient = this.createPopupClient(correlationId);
        const nativeCacheClear = this.clearNativeCache(logoutRequest == null ? void 0 : logoutRequest.account, correlationId);
        const popupLogout = popupClient.logout(logoutRequest);
        return Promise.all([nativeCacheClear, popupLogout]).then(() => void 0).finally(() => {
          this.browserStorage.setInteractionInProgress(false);
        });
      } catch (e) {
        return Promise.reject(e);
      }
    }
    /**
     * Creates a cache interaction client to clear broswer cache.
     * @param logoutRequest
     */
    clearCache(logoutRequest) {
      return __async(this, null, function* () {
        if (!this.isBrowserEnvironment) {
          return;
        }
        const correlationId = this.getRequestCorrelationId(logoutRequest);
        const cacheClient = this.createSilentCacheClient(correlationId);
        const nativeCacheClear = this.clearNativeCache(logoutRequest == null ? void 0 : logoutRequest.account, correlationId);
        const browserCacheClear = cacheClient.logout(logoutRequest);
        yield Promise.all([nativeCacheClear, browserCacheClear]);
      });
    }
    clearNativeCache(account, correlationId) {
      return __async(this, null, function* () {
        const homeAccountId = account == null ? void 0 : account.homeAccountId.toLowerCase();
        const environment = account == null ? void 0 : account.environment.toLowerCase();
        const accessTokenKeys = this.nativeInternalStorage.getTokenKeys().accessToken.filter((key) => {
          if (!account) {
            return true;
          }
          const accessToken = this.nativeInternalStorage.getAccessTokenCredential(key, correlationId);
          if (!accessToken) {
            return false;
          }
          return accessToken.homeAccountId.toLowerCase() === homeAccountId && accessToken.environment.toLowerCase() === environment;
        });
        yield Promise.all(accessTokenKeys.map((key) => this.nativeInternalStorage.removeAccessTokenAndTokenBindingKey(key, correlationId)));
        if (!account) {
          this.nativeInternalStorage.clear(correlationId);
        }
      });
    }
    // #endregion
    // #region Account APIs
    /**
     * Returns all the accounts in the cache that match the optional filter. If no filter is provided, all accounts are returned.
     * @param accountFilter - (Optional) filter to narrow down the accounts returned
     * @returns Array of AccountInfo objects in cache
     */
    getAllAccounts(accountFilter) {
      return getAllAccounts(this.logger, this.browserStorage, this.isBrowserEnvironment, this.getRequestCorrelationId(), accountFilter);
    }
    /**
     * Returns the first account found in the cache that matches the account filter passed in.
     * @param accountFilter
     * @returns The first account found in the cache matching the provided filter or null if no account could be found.
     */
    getAccount(accountFilter) {
      return getAccount(accountFilter, this.logger, this.browserStorage, this.getRequestCorrelationId());
    }
    /**
     * Sets the account to use as the active account. If no account is passed to the acquireToken APIs, then MSAL will use this active account.
     * @param account
     */
    setActiveAccount(account) {
      setActiveAccount(account, this.browserStorage, this.getRequestCorrelationId());
    }
    /**
     * Gets the currently active account
     */
    getActiveAccount() {
      return getActiveAccount(this.browserStorage, this.getRequestCorrelationId());
    }
    // #endregion
    /**
     * Hydrates the cache with the tokens from an AuthenticationResult
     * @param result
     * @param request
     * @returns
     */
    hydrateCache(result, baseRequest) {
      return __async(this, null, function* () {
        this.logger.verbose("16jycr", result.correlationId);
        const request = __spreadProps(__spreadValues({}, baseRequest), {
          claims: ClaimsUtils_exports.mergeClientCapabilities(baseRequest.claims, this.config.auth.clientCapabilities, result.correlationId, baseRequest)
        });
        const accountEntity = AccountEntityUtils_exports.createAccountEntityFromAccountInfo(result.account, result.cloudGraphHostName, result.msGraphHost);
        yield this.browserStorage.setAccount(accountEntity, result.correlationId, AuthToken_exports.isKmsi(result.idTokenClaims), ApiId.hydrateCache);
        if (result.fromPlatformBroker) {
          this.logger.verbose("1i5atf", result.correlationId);
          const idTokenEntity = CacheHelpers_exports.createIdTokenEntity(result.account.homeAccountId, result.account.environment, result.idToken, this.config.auth.clientId, result.tenantId);
          const additionalCacheKeyComponents = CacheHelpers_exports.getAccessTokenCacheKeyComponents(__spreadProps(__spreadValues({}, request), {
            correlationId: result.correlationId
          }));
          const accessTokenEntity = CacheHelpers_exports.createAccessTokenEntity(
            result.account.homeAccountId,
            result.account.environment,
            result.accessToken,
            this.config.auth.clientId,
            result.tenantId,
            result.scopes.join(" "),
            result.expiresOn ? TimeUtils_exports.toSecondsFromDate(result.expiresOn) : 0,
            result.extExpiresOn ? TimeUtils_exports.toSecondsFromDate(result.extExpiresOn) : 0,
            base64Decode,
            request.correlationId || "",
            void 0,
            // refreshOn
            result.tokenType,
            void 0,
            // userAssertionHash
            request.sshKid,
            additionalCacheKeyComponents
          );
          if (request.resource) {
            accessTokenEntity.resource = request.resource;
          }
          const components = additionalCacheKeyComponents;
          const additionalCacheKeyHash = components ? yield this.browserCrypto.hashString(JSON.stringify(components)) : void 0;
          const kmsi = AuthToken_exports.isKmsi(result.idTokenClaims);
          yield this.browserStorage.setIdTokenCredential(idTokenEntity, result.correlationId, kmsi);
          yield this.nativeInternalStorage.setAccessTokenCredential(accessTokenEntity, result.correlationId, kmsi, additionalCacheKeyHash);
        } else {
          return this.browserStorage.hydrateCache(result, request);
        }
      });
    }
    // #region Helpers
    /**
     * Removes internal DPoP key state from application-originated broker requests.
     */
    sanitizeNativeBrokerRequest(request, correlationId) {
      if (!request.dpopJkt) {
        return request;
      }
      this.logger.warning("0rh2us", correlationId);
      return __spreadProps(__spreadValues({}, request), {
        dpopJkt: void 0
      });
    }
    /**
     * Acquire a token from native device (e.g. WAM)
     * @param request
     * @param apiId
     * @param accountId
     * @param cacheLookupPolicy
     */
    acquireTokenNative(request, apiId, accountId, cacheLookupPolicy) {
      return __async(this, null, function* () {
        const correlationId = this.getRequestCorrelationId(request);
        this.logger.trace("0b9y3p", correlationId);
        if (!this.platformAuthProvider) {
          throw createBrowserAuthError(nativeConnectionNotEstablished, correlationId);
        }
        const nativeClient = new PlatformAuthInteractionClient(this.config, this.browserStorage, this.browserCrypto, this.logger, this.eventHandler, this.navigationClient, apiId, this.performanceClient, this.platformAuthProvider, accountId || this.getNativeAccountId(request), this.nativeInternalStorage, correlationId, this.tokenBindingKeyManager);
        const nativeRequest = this.sanitizeNativeBrokerRequest(request, correlationId);
        return invokeAsync(nativeClient.acquireToken.bind(nativeClient), NativeInteractionClientAcquireToken, this.logger, this.performanceClient, correlationId)(nativeRequest, cacheLookupPolicy);
      });
    }
    /**
     * Returns boolean indicating if this request can use the platform broker
     * @param request
     */
    canUsePlatformBroker(request, accountId) {
      const correlationId = this.getRequestCorrelationId(request);
      this.logger.trace("1n9lbl", correlationId);
      const platformAuthAllowed = isPlatformAuthAllowed(this.config, this.logger, correlationId, this.platformAuthProvider, request.authenticationScheme, this.performanceClient);
      if (!platformAuthAllowed) {
        this.logger.trace("0yoy1g", correlationId);
        return false;
      }
      if (request.prompt) {
        switch (request.prompt) {
          case Constants_exports.PromptValue.NONE:
          case Constants_exports.PromptValue.CONSENT:
          case Constants_exports.PromptValue.LOGIN:
            this.logger.trace("0vdv8e", correlationId);
            break;
          default:
            this.logger.trace(`0pdzw6 ${request.prompt}`, correlationId);
            return false;
        }
      }
      if (!accountId && !this.getNativeAccountId(request)) {
        this.logger.trace("16lbtk", correlationId);
        return false;
      }
      return true;
    }
    /**
     * Get the native accountId from the account
     * @param request
     * @returns
     */
    getNativeAccountId(request) {
      const account = request.account || this.getAccount({
        loginHint: request.loginHint,
        sid: request.sid
      }) || (!request.loginHint && !request.sid ? this.getActiveAccount() : null);
      return account && account.nativeAccountId || "";
    }
    /**
     * Returns new instance of the Popup Interaction Client
     * @param correlationId
     */
    createPopupClient(correlationId) {
      var _a;
      return new PopupClient(this.config, this.browserStorage, this.browserCrypto, this.logger, this.eventHandler, this.navigationClient, this.performanceClient, this.nativeInternalStorage, correlationId, this.platformAuthProvider, (_a = this.operatingContext.getResponseHandlers()) == null ? void 0 : _a.waitForPopupResponse, this.tokenBindingKeyManager);
    }
    /**
     * Returns new instance of the Redirect Interaction Client
     * @param correlationId
     */
    createRedirectClient(correlationId) {
      return new RedirectClient(this.config, this.browserStorage, this.browserCrypto, this.logger, this.eventHandler, this.navigationClient, this.performanceClient, this.nativeInternalStorage, correlationId, this.platformAuthProvider, this.tokenBindingKeyManager);
    }
    /**
     * Returns new instance of the Silent Iframe Interaction Client
     * @param correlationId
     */
    createSilentIframeClient(correlationId) {
      var _a;
      return new SilentIframeClient(this.config, this.browserStorage, this.browserCrypto, this.logger, this.eventHandler, this.navigationClient, ApiId.ssoSilent, this.performanceClient, this.nativeInternalStorage, correlationId, this.platformAuthProvider, (_a = this.operatingContext.getResponseHandlers()) == null ? void 0 : _a.waitForIframeResponse, this.tokenBindingKeyManager);
    }
    /**
     * Returns new instance of the Silent Cache Interaction Client
     */
    createSilentCacheClient(correlationId) {
      return new SilentCacheClient(this.config, this.browserStorage, this.browserCrypto, this.logger, this.eventHandler, this.navigationClient, this.performanceClient, correlationId, this.platformAuthProvider, this.tokenBindingKeyManager);
    }
    /**
     * Returns new instance of the Silent Refresh Interaction Client
     */
    createSilentRefreshClient(correlationId) {
      return new SilentRefreshClient(this.config, this.browserStorage, this.browserCrypto, this.logger, this.eventHandler, this.navigationClient, this.performanceClient, correlationId, this.platformAuthProvider, this.tokenBindingKeyManager);
    }
    /**
     * Returns new instance of the Silent AuthCode Interaction Client
     */
    createSilentAuthCodeClient(correlationId) {
      return new SilentAuthCodeClient(this.config, this.browserStorage, this.browserCrypto, this.logger, this.eventHandler, this.navigationClient, ApiId.acquireTokenByCode, this.performanceClient, correlationId, this.platformAuthProvider, this.tokenBindingKeyManager);
    }
    /**
     * Adds event callbacks to array
     * @param callback
     */
    addEventCallback(callback, eventTypes) {
      return this.eventHandler.addEventCallback(callback, eventTypes);
    }
    /**
     * Removes callback with provided id from callback array
     * @param callbackId
     */
    removeEventCallback(callbackId) {
      this.eventHandler.removeEventCallback(callbackId);
    }
    /**
     * Registers a callback to receive performance events.
     *
     * @param {PerformanceCallbackFunction} callback
     * @returns {string}
     */
    addPerformanceCallback(callback) {
      blockNonBrowserEnvironment();
      return this.performanceClient.addPerformanceCallback(callback);
    }
    /**
     * Removes a callback registered with addPerformanceCallback.
     *
     * @param {string} callbackId
     * @returns {boolean}
     */
    removePerformanceCallback(callbackId) {
      return this.performanceClient.removePerformanceCallback(callbackId);
    }
    /**
     * Returns the logger instance
     */
    getLogger() {
      return this.logger;
    }
    /**
     * Stores a resource-server DPoP nonce for the matching HTTPS origin.
     */
    loadDpopNonce(resourceRequestUri, dpopNonce) {
      return __async(this, null, function* () {
        blockNonBrowserEnvironment();
        const correlationId = createNewGuid();
        return invokeAsync(() => __async(this, null, function* () {
          this.browserStorage.setDpopNonce(resourceRequestUri, dpopNonce, correlationId);
        }), StandardControllerLoadDpopNonce, this.logger, this.performanceClient, correlationId)();
      });
    }
    /**
     * Replaces the default logger set in configurations with new Logger with new configurations
     * @param logger Logger instance
     */
    setLogger(logger) {
      this.logger = logger;
    }
    /**
     * Called by wrapper libraries (Angular & React) to set SKU and Version passed down to telemetry, logger, etc.
     * @param sku
     * @param version
     */
    initializeWrapperLibrary(sku, version3) {
      this.browserStorage.setWrapperMetadata(sku, version3);
    }
    /**
     * Sets navigation client
     * @param navigationClient
     */
    setNavigationClient(navigationClient) {
      this.navigationClient = navigationClient;
    }
    /**
     * Returns the configuration object
     */
    getConfiguration() {
      return this.config;
    }
    /**
     * Returns the performance client
     */
    getPerformanceClient() {
      return this.performanceClient;
    }
    /**
     * Returns the browser env indicator
     */
    isBrowserEnv() {
      return this.isBrowserEnvironment;
    }
    /**
     * Generates a correlation id for a request if none is provided.
     *
     * @protected
     * @param {?Partial<BaseAuthRequest>} [request]
     * @returns {string}
     */
    getRequestCorrelationId(request) {
      if (request == null ? void 0 : request.correlationId) {
        return request.correlationId;
      }
      if (this.isBrowserEnvironment) {
        return createNewGuid();
      }
      return "";
    }
    // #endregion
    /**
     * Use when initiating the login process by redirecting the user's browser to the authorization endpoint. This function redirects the page, so
     * any code that follows this function will not execute.
     *
     * IMPORTANT: It is NOT recommended to have code that is dependent on the resolution of the Promise. This function will navigate away from the current
     * browser window. It currently returns a Promise in order to reflect the asynchronous nature of the code running in this function.
     *
     * @param request
     */
    loginRedirect(request) {
      return __async(this, null, function* () {
        const correlationId = this.getRequestCorrelationId(request);
        this.logger.verbose("0lz9hf", correlationId);
        return this.acquireTokenRedirect(__spreadValues({
          correlationId
        }, request || DEFAULT_REQUEST));
      });
    }
    /**
     * Use when initiating the login process via opening a popup window in the user's browser
     *
     * @param request
     *
     * @returns A promise that is fulfilled when this function has completed, or rejected if an error was raised.
     */
    loginPopup(request) {
      const correlationId = this.getRequestCorrelationId(request);
      this.logger.verbose("0qw7v5", correlationId);
      return this.acquireTokenPopup(__spreadValues({
        correlationId
      }, request || DEFAULT_REQUEST));
    }
    /**
     * Silently acquire an access token for a given set of scopes. Returns currently processing promise if parallel requests are made.
     *
     * @param {@link (SilentRequest:type)}
     * @returns {Promise.<AuthenticationResult>} - a promise that is fulfilled when this function has completed, or rejected if an error was raised. Returns the {@link AuthResponse} object
     */
    acquireTokenSilent(request) {
      return __async(this, null, function* () {
        const correlationId = this.getRequestCorrelationId(request);
        const atsMeasurement = this.performanceClient.startMeasurement(AcquireTokenSilent, correlationId);
        atsMeasurement.add({
          cacheLookupPolicy: request.cacheLookupPolicy,
          scenarioId: request.scenarioId,
          ssoCapable: this.getCachedSsoCapable()
        });
        preflightCheck2(this.initialized, atsMeasurement, this.config, request);
        this.logger.verbose("0x1c4s", correlationId);
        const account = request.account || this.getActiveAccount();
        if (!account) {
          throw createBrowserAuthError(noAccountError, correlationId);
        }
        return this.acquireTokenSilentDeduped(request, account, correlationId).then((result) => {
          var _a;
          atsMeasurement.end({
            success: true,
            isNativeBroker: (_a = result.fromPlatformBroker) != null ? _a : false,
            fromCache: result.fromCache,
            accessTokenSize: result.accessToken.length,
            idTokenSize: result.idToken.length
          }, void 0, result.account);
          return __spreadProps(__spreadValues({}, result), {
            state: request.state,
            correlationId
            // Ensures PWB scenarios can correctly match request to response
          });
        }).catch((error) => {
          if (error instanceof AuthError) {
            error.correlationId = correlationId;
          }
          atsMeasurement.end({
            success: false
          }, error, account);
          throw error;
        });
      });
    }
    /**
     * Checks if identical request is already in flight and returns reference to the existing promise or fires off a new one if this is the first
     * @param request
     * @param account
     * @param correlationId
     * @returns
     */
    acquireTokenSilentDeduped(request, account, correlationId) {
      return __async(this, null, function* () {
        const preparedRequest = resolveSilentRequestPreparation({
          request: __spreadProps(__spreadValues({}, request), {
            claims: ClaimsUtils_exports.mergeClientCapabilities(request.claims, this.config.auth.clientCapabilities, correlationId, request)
          }),
          account,
          correlationId,
          config: this.config
        }, this.platformAuthProvider, this.logger, this.performanceClient);
        const requestKey = preparedRequest.key;
        const shouldDeduplicate = requestKey !== void 0;
        const inProgressRequest = shouldDeduplicate ? this.activeSilentTokenRequests.get(requestKey) : void 0;
        if (typeof inProgressRequest === "undefined") {
          this.logger.verbose(shouldDeduplicate ? "0fcjbk" : "acquireTokenSilent called for platform DPoP request, starting an independent operation", correlationId);
          this.performanceClient.addFields({ deduped: false }, correlationId);
          const activeRequest = invokeAsync(this.acquireTokenSilentAsync.bind(this), AcquireTokenSilentAsync, this.logger, this.performanceClient, correlationId)(__spreadProps(__spreadValues({}, preparedRequest.request), {
            correlationId
          }), preparedRequest.account);
          if (requestKey === void 0) {
            return activeRequest;
          }
          this.activeSilentTokenRequests.set(requestKey, activeRequest);
          return activeRequest.finally(() => {
            this.activeSilentTokenRequests.delete(requestKey);
          });
        } else {
          this.logger.verbose("1yq7nb", correlationId);
          this.performanceClient.addFields({ deduped: true }, correlationId);
          const joiningRequest = __spreadProps(__spreadValues({}, preparedRequest.request), {
            correlationId
          });
          const result = yield inProgressRequest;
          if (joiningRequest.authenticationScheme !== Constants_exports.AuthenticationScheme.DPOP) {
            return result;
          }
          if (result.fromPlatformBroker && !ResponseHandler.hasDpopKeyId(result)) {
            return invokeAsync(this.acquireTokenSilentAsync.bind(this), AcquireTokenSilentAsync, this.logger, this.performanceClient, correlationId)(joiningRequest, result.account || preparedRequest.account);
          }
          const dpopProof = yield ResponseHandler.generateDpopResourceProof(this.browserCrypto, result, __spreadProps(__spreadValues({}, joiningRequest), {
            authority: joiningRequest.authority || this.config.auth.authority
          }), this.performanceClient, {
            tokenBindingKeyManager: this.tokenBindingKeyManager,
            dpopNonceProvider: this.browserStorage
          });
          return __spreadProps(__spreadValues({}, result), {
            dpopProof
          });
        }
      });
    }
    /**
     * Silently acquire an access token for a given set of scopes. Will use cached token if available, otherwise will attempt to acquire a new token from the network via refresh token.
     * @param {@link (SilentRequest:type)}
     * @param {@link (AccountInfo:type)}
     * @returns {Promise.<AuthenticationResult>} - a promise that is fulfilled when this function has completed, or rejected if an error was raised. Returns the {@link AuthResponse}
     */
    acquireTokenSilentAsync(request, account) {
      return __async(this, null, function* () {
        const trackStateChange = (event) => this.trackStateChange(request.correlationId, event);
        this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_START, request.correlationId, InteractionType.Silent, request);
        if (request.correlationId) {
          this.performanceClient.incrementFields({ visibilityChangeCount: 0, onlineStatusChangeCount: 0 }, request.correlationId);
        }
        this.addStateChangeListeners(trackStateChange);
        const silentRequest = yield invokeAsync(initializeSilentRequest, InitializeSilentRequest, this.logger, this.performanceClient, request.correlationId)(request, account, this.config, this.performanceClient, this.logger);
        const cacheLookupPolicy = request.cacheLookupPolicy || CacheLookupPolicy.Default;
        const result = this.acquireTokenSilentNoIframe(silentRequest, cacheLookupPolicy).catch((refreshTokenError) => __async(this, null, function* () {
          const shouldTryToResolveSilently = checkIfRefreshTokenErrorCanBeResolvedSilently(refreshTokenError, cacheLookupPolicy);
          if (shouldTryToResolveSilently) {
            const silentRefreshReason = `${refreshTokenError.errorCode}${refreshTokenError.subError ? `|${refreshTokenError.subError}` : ""}`;
            this.performanceClient.addFields({ silentRefreshReason }, request.correlationId);
            if (!this.activeIframeRequest) {
              let _resolve;
              this.activeIframeRequest = [
                new Promise((resolve) => {
                  _resolve = resolve;
                }),
                silentRequest.correlationId
              ];
              this.logger.verbose("0rh08z", silentRequest.correlationId);
              return invokeAsync(this.acquireTokenBySilentIframe.bind(this), AcquireTokenBySilentIframe, this.logger, this.performanceClient, silentRequest.correlationId)(silentRequest).then((iframeResult) => {
                _resolve(true);
                return iframeResult;
              }).catch((e) => {
                _resolve(false);
                throw e;
              }).finally(() => {
                this.activeIframeRequest = void 0;
              });
            } else if (cacheLookupPolicy !== CacheLookupPolicy.Skip) {
              const [activePromise, activeCorrelationId] = this.activeIframeRequest;
              this.logger.verbose(`1w8fso ${activeCorrelationId}`, silentRequest.correlationId);
              const awaitConcurrentIframeMeasure = this.performanceClient.startMeasurement(AwaitConcurrentIframe, silentRequest.correlationId);
              awaitConcurrentIframeMeasure.add({
                awaitIframeCorrelationId: activeCorrelationId
              });
              const activePromiseResult = yield activePromise;
              awaitConcurrentIframeMeasure.end({
                success: activePromiseResult
              });
              if (activePromiseResult) {
                this.logger.verbose(`0ywzzi ${activeCorrelationId}`, silentRequest.correlationId);
                return this.acquireTokenSilentNoIframe(silentRequest, cacheLookupPolicy);
              } else {
                this.logger.info(`17y14q ${activeCorrelationId}`, silentRequest.correlationId);
                throw refreshTokenError;
              }
            } else {
              this.logger.warning("1bd4p8", silentRequest.correlationId);
              return invokeAsync(this.acquireTokenBySilentIframe.bind(this), AcquireTokenBySilentIframe, this.logger, this.performanceClient, silentRequest.correlationId)(silentRequest);
            }
          } else {
            throw refreshTokenError;
          }
        }));
        return result.then((response) => {
          var _a;
          this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_SUCCESS, request.correlationId, InteractionType.Silent, response);
          if (request.correlationId) {
            this.performanceClient.addFields({
              fromCache: response.fromCache,
              isNativeBroker: (_a = response.fromPlatformBroker) != null ? _a : false
            }, request.correlationId);
          }
          return response;
        }).catch((tokenRenewalError) => {
          this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_FAILURE, request.correlationId, InteractionType.Silent, null, tokenRenewalError);
          throw tokenRenewalError;
        }).finally(() => {
          this.removeStateChangeListeners(trackStateChange);
        });
      });
    }
    /**
     * AcquireTokenSilent without the iframe fallback. This is used to enable the correct fallbacks in cases where there's a potential for multiple silent requests to be made in parallel and prevent those requests from making concurrent iframe requests.
     * @param silentRequest
     * @param cacheLookupPolicy
     * @returns
     */
    acquireTokenSilentNoIframe(silentRequest, cacheLookupPolicy) {
      return __async(this, null, function* () {
        if (isPlatformAuthAllowed(this.config, this.logger, silentRequest.correlationId, this.platformAuthProvider, silentRequest.authenticationScheme, this.performanceClient) && silentRequest.account.nativeAccountId) {
          this.logger.verbose("0sczo4", silentRequest.correlationId);
          this.performanceClient.addFields({ isPlatformBrokerRequest: true }, silentRequest.correlationId);
          return this.acquireTokenNative(silentRequest, ApiId.acquireTokenSilent_silentFlow, silentRequest.account.nativeAccountId, cacheLookupPolicy).catch((e) => __async(this, null, function* () {
            if (e instanceof NativeAuthError && isFatalNativeAuthError(e)) {
              this.logger.verbose("07rkmb", silentRequest.correlationId);
              this.platformAuthProvider = void 0;
              throw createClientAuthError(ClientAuthErrorCodes_exports.tokenRefreshRequired, silentRequest.correlationId);
            }
            throw e;
          }));
        } else {
          this.logger.verbose("0ox81t", silentRequest.correlationId);
          if (cacheLookupPolicy === CacheLookupPolicy.AccessToken) {
            this.logger.verbose("0fvwxe", silentRequest.correlationId);
          }
          return invokeAsync(this.acquireTokenFromCache.bind(this), AcquireTokenFromCache, this.logger, this.performanceClient, silentRequest.correlationId)(silentRequest, cacheLookupPolicy).catch((cacheError) => {
            if (cacheLookupPolicy === CacheLookupPolicy.AccessToken) {
              throw cacheError;
            }
            this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_NETWORK_START, silentRequest.correlationId, InteractionType.Silent, silentRequest);
            return invokeAsync(this.acquireTokenByRefreshToken.bind(this), AcquireTokenByRefreshToken, this.logger, this.performanceClient, silentRequest.correlationId)(silentRequest, cacheLookupPolicy);
          });
        }
      });
    }
    /**
     * Pre-generates PKCE codes and stores it in local variable
     * @param correlationId
     */
    preGeneratePkceCodes(correlationId) {
      return __async(this, null, function* () {
        this.logger.verbose("1x6uj6", correlationId);
        this.pkceCode = yield invokeAsync(generatePkceCodes, GeneratePkceCodes, this.logger, this.performanceClient, correlationId)(this.performanceClient, this.logger, correlationId);
        return Promise.resolve();
      });
    }
    /**
     * Provides pre-generated PKCE codes, if any
     * @param correlationId
     */
    getPreGeneratedPkceCodes(correlationId) {
      const res = this.pkceCode ? __spreadValues({}, this.pkceCode) : void 0;
      this.pkceCode = void 0;
      if (res) {
        this.logger.verbose("12js1o", correlationId);
      } else {
        this.logger.verbose("1oe9ci", correlationId);
      }
      this.performanceClient.addFields({ usePreGeneratedPkce: !!res }, correlationId);
      return res;
    }
    logMultipleInstances(performanceEvent, correlationId) {
      const clientId = this.config.auth.clientId;
      if (!window)
        return;
      window.msal = window.msal || {};
      window.msal.clientIds = window.msal.clientIds || [];
      const clientIds = window.msal.clientIds;
      if (clientIds.length > 0) {
        this.logger.verbose("1qtz3l", correlationId);
      }
      window.msal.clientIds.push(clientId);
      collectInstanceStats(clientId, performanceEvent, this.logger, correlationId);
    }
  };
  function checkIfRefreshTokenErrorCanBeResolvedSilently(refreshTokenError, cacheLookupPolicy) {
    const noInteractionRequired = !(refreshTokenError instanceof InteractionRequiredAuthError && // For refresh token errors, bad_token does not always require interaction (silently resolvable)
    refreshTokenError.subError !== InteractionRequiredAuthErrorCodes_exports.badToken);
    const refreshTokenRefreshRequired = refreshTokenError.errorCode === BrowserConstants.INVALID_GRANT_ERROR || refreshTokenError.errorCode === ClientAuthErrorCodes_exports.tokenRefreshRequired;
    const isSilentlyResolvable = noInteractionRequired && refreshTokenRefreshRequired || refreshTokenError.errorCode === InteractionRequiredAuthErrorCodes_exports.noTokensFound || refreshTokenError.errorCode === InteractionRequiredAuthErrorCodes_exports.refreshTokenExpired;
    const tryIframeRenewal = iFrameRenewalPolicies.includes(cacheLookupPolicy);
    return isSilentlyResolvable && tryIframeRenewal;
  }

  // node_modules/@azure/msal-browser/dist/operatingcontext/BaseOperatingContext.mjs
  var BaseOperatingContext = class _BaseOperatingContext {
    static loggerCallback(level, message) {
      switch (level) {
        case LogLevel.Error:
          console.error(message);
          return;
        case LogLevel.Info:
          console.info(message);
          return;
        case LogLevel.Verbose:
          console.debug(message);
          return;
        case LogLevel.Warning:
          console.warn(message);
          return;
        default:
          console.log(message);
          return;
      }
    }
    constructor(config, responseHandlers) {
      var _a;
      this.browserEnvironment = typeof window !== "undefined";
      this.config = buildConfiguration(config, this.browserEnvironment);
      this.responseHandlers = responseHandlers;
      let sessionStorage;
      try {
        sessionStorage = window[BrowserCacheLocation.SessionStorage];
      } catch (e) {
      }
      const logLevelKey = sessionStorage == null ? void 0 : sessionStorage.getItem(LOG_LEVEL_CACHE_KEY);
      const piiLoggingKey = (_a = sessionStorage == null ? void 0 : sessionStorage.getItem(LOG_PII_CACHE_KEY)) == null ? void 0 : _a.toLowerCase();
      const piiLoggingEnabled = piiLoggingKey === "true" ? true : piiLoggingKey === "false" ? false : void 0;
      const loggerOptions = __spreadValues({}, this.config.system.loggerOptions);
      const logLevel = logLevelKey && Object.keys(LogLevel).includes(logLevelKey) ? LogLevel[logLevelKey] : void 0;
      if (logLevel) {
        loggerOptions.loggerCallback = _BaseOperatingContext.loggerCallback;
        loggerOptions.logLevel = logLevel;
      }
      if (piiLoggingEnabled !== void 0) {
        loggerOptions.piiLoggingEnabled = piiLoggingEnabled;
      }
      this.logger = new Logger(loggerOptions, name2, version2);
      this.available = false;
    }
    /**
     * Return the MSAL config
     * @returns BrowserConfiguration
     */
    getConfig() {
      return this.config;
    }
    /**
     * Returns the internal response handlers supplied by PublicClientApplication, if any.
     * @returns AuthResponseHandlers | undefined
     */
    getResponseHandlers() {
      return this.responseHandlers;
    }
    /**
     * Returns the MSAL Logger
     * @returns Logger
     */
    getLogger() {
      return this.logger;
    }
    isAvailable() {
      return this.available;
    }
    isBrowserEnvironment() {
      return this.browserEnvironment;
    }
  };

  // node_modules/@azure/msal-browser/dist/operatingcontext/StandardOperatingContext.mjs
  var StandardOperatingContext = class _StandardOperatingContext extends BaseOperatingContext {
    /**
     * Return the module name.  Intended for use with import() to enable dynamic import
     * of the implementation associated with this operating context
     * @returns
     */
    getModuleName() {
      return _StandardOperatingContext.MODULE_NAME;
    }
    /**
     * Returns the unique identifier for this operating context
     * @returns string
     */
    getId() {
      return _StandardOperatingContext.ID;
    }
    /**
     * Checks whether the operating context is available.
     * Confirms that the code is running a browser rather.  This is required.
     * @returns Promise<boolean> indicating whether this operating context is currently available.
     */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    initialize(correlationId) {
      return __async(this, null, function* () {
        this.available = typeof window !== "undefined";
        return this.available;
      });
    }
  };
  StandardOperatingContext.MODULE_NAME = "";
  StandardOperatingContext.ID = "StandardOperatingContext";

  // node_modules/@azure/msal-browser/dist/naa/BridgeError.mjs
  function isBridgeError(error) {
    return error.status !== void 0;
  }

  // node_modules/@azure/msal-browser/dist/naa/BridgeStatusCode.mjs
  var BridgeStatusCode = {
    UserInteractionRequired: "USER_INTERACTION_REQUIRED",
    UserCancel: "USER_CANCEL",
    NoNetwork: "NO_NETWORK",
    TransientError: "TRANSIENT_ERROR",
    PersistentError: "PERSISTENT_ERROR",
    Disabled: "DISABLED",
    AccountUnavailable: "ACCOUNT_UNAVAILABLE",
    NestedAppAuthUnavailable: "NESTED_APP_AUTH_UNAVAILABLE"
    // NAA is unavailable in the current context, can retry with standard browser based auth
  };

  // node_modules/@azure/msal-browser/dist/webBrokerBridge/WebBrokerBridgeError.mjs
  var WebBrokerBridgeErrorCode = {
    /* Interaction / auth outcomes */
    UserInteractionRequired: "user_interaction_required",
    UserCanceled: "user_canceled",
    /* Environment / connectivity */
    NoNetwork: "no_network",
    AccountUnavailable: "account_unavailable",
    BridgeDisabled: "bridge_disabled",
    BridgeUnavailable: "bridge_unavailable",
    /* Server-side outcomes */
    TransientError: "transient_error",
    PersistentError: "persistent_error",
    /* Broker-channel failures */
    BridgeTimeout: "bridge_timeout",
    BridgeHandshakeFailed: "bridge_handshake_failed",
    BridgeConnectionReset: "bridge_connection_reset",
    BridgeResponseInvalid: "bridge_response_invalid",
    PopupWillRedirect: "popup_will_redirect",
    ShrGenerationError: "shr_generation_error",
    /* Fallback */
    Unknown: "unknown"
  };

  // node_modules/@azure/msal-browser/dist/webBrokerBridge/WebBrokerBridgeErrorMap.mjs
  function toAuthError(err) {
    var _a;
    const correlationId = (_a = err.correlationId) != null ? _a : "";
    switch (err.code) {
      case WebBrokerBridgeErrorCode.UserInteractionRequired:
        return new InteractionRequiredAuthError(err.innerErrorCode || "", correlationId, err.description, err.subError);
      case WebBrokerBridgeErrorCode.TransientError:
      case WebBrokerBridgeErrorCode.PersistentError:
        return new ServerError(err.innerErrorCode || "", correlationId, err.description, err.subError);
      case WebBrokerBridgeErrorCode.UserCanceled:
        return new ClientAuthError(ClientAuthErrorCodes_exports.userCanceled, correlationId);
      case WebBrokerBridgeErrorCode.NoNetwork:
        return new ClientAuthError(ClientAuthErrorCodes_exports.noNetworkConnectivity, correlationId);
      case WebBrokerBridgeErrorCode.AccountUnavailable:
        return new ClientAuthError(ClientAuthErrorCodes_exports.noAccountFound, correlationId);
      case WebBrokerBridgeErrorCode.BridgeDisabled:
        return new ClientAuthError(ClientAuthErrorCodes_exports.nestedAppAuthBridgeDisabled, correlationId);
      case WebBrokerBridgeErrorCode.BridgeUnavailable:
        return new ClientAuthError(err.innerErrorCode || ClientAuthErrorCodes_exports.nestedAppAuthBridgeDisabled, correlationId, err.description);
      /*
       * PWB broker-channel failures. The common code doubles as the
       * concrete errorCode on AuthError so the original error identity
       * can be recovered by round-tripping the string.
       */
      case WebBrokerBridgeErrorCode.BridgeTimeout:
      case WebBrokerBridgeErrorCode.BridgeHandshakeFailed:
      case WebBrokerBridgeErrorCode.BridgeConnectionReset:
      case WebBrokerBridgeErrorCode.BridgeResponseInvalid:
      case WebBrokerBridgeErrorCode.PopupWillRedirect:
      case WebBrokerBridgeErrorCode.ShrGenerationError:
        return new AuthError(err.code, correlationId, err.description, err.subError);
      case WebBrokerBridgeErrorCode.Unknown:
      default:
        return new AuthError(err.innerErrorCode || "unknown_error", correlationId, err.description || "An unknown error occurred", err.subError);
    }
  }

  // node_modules/@azure/msal-browser/dist/naa/mapping/NestedAppAuthAdapter.mjs
  var NestedAppAuthAdapter = class {
    constructor(clientId, clientCapabilities, crypto, logger) {
      this.clientId = clientId;
      this.clientCapabilities = clientCapabilities;
      this.crypto = crypto;
      this.logger = logger;
    }
    toNaaTokenRequest(request) {
      var _a;
      let extraParams;
      if (request.extraQueryParameters === void 0) {
        extraParams = /* @__PURE__ */ new Map();
      } else {
        extraParams = new Map(Object.entries(request.extraQueryParameters));
      }
      const correlationId = request.correlationId || this.crypto.createNewGuid();
      const claims = RequestParameterBuilder_exports.buildMergedClaims(request.claims, this.clientCapabilities);
      const scopes = request.scopes || Constants_exports.OIDC_DEFAULT_SCOPES;
      const attributeTokens = CacheHelpers_exports.serializeAttributeTokens(request.attributeTokens);
      const tokenRequest = {
        platformBrokerId: (_a = request.account) == null ? void 0 : _a.homeAccountId,
        clientId: this.clientId,
        authority: request.authority,
        resource: request.resource,
        scope: scopes.join(" "),
        correlationId,
        claims: !StringUtils.isEmptyObj(claims) ? claims : void 0,
        state: request.state,
        authenticationScheme: request.authenticationScheme || Constants_exports.AuthenticationScheme.BEARER,
        extraParameters: extraParams,
        attributeTokens
      };
      return tokenRequest;
    }
    fromNaaTokenResponse(request, response, reqTimestamp) {
      if (!response.token.id_token || !response.token.access_token) {
        throw createClientAuthError(ClientAuthErrorCodes_exports.nullOrEmptyToken, request.correlationId);
      }
      const expiresOn = TimeUtils_exports.toDateFromSeconds(reqTimestamp + (response.token.expires_in || 0));
      const idTokenClaims = AuthToken_exports.extractTokenClaims(response.token.id_token, this.crypto.base64Decode, request.correlationId);
      const account = this.fromNaaAccountInfo(response.account, response.token.id_token, idTokenClaims);
      const scopes = response.token.scope || request.scope;
      const authenticationResult = {
        authority: response.token.authority || account.environment,
        uniqueId: account.localAccountId,
        tenantId: account.tenantId,
        scopes: scopes.split(" "),
        account,
        idToken: response.token.id_token,
        idTokenClaims,
        accessToken: response.token.access_token,
        fromCache: false,
        expiresOn,
        tokenType: request.authenticationScheme || Constants_exports.AuthenticationScheme.BEARER,
        correlationId: request.correlationId,
        extExpiresOn: expiresOn,
        state: request.state
      };
      return authenticationResult;
    }
    /*
     *  export type AccountInfo = {
     *     homeAccountId: string;
     *     environment: string;
     *     tenantId: string;
     *     username: string;
     *     localAccountId: string;
     *     name?: string;
     *     idToken?: string;
     *     idTokenClaims?: TokenClaims & {
     *         [key: string]:
     *             | string
     *             | number
     *             | string[]
     *             | object
     *             | undefined
     *             | unknown;
     *     };
     *     nativeAccountId?: string;
     *     authorityType?: string;
     * };
     */
    fromNaaAccountInfo(fromAccount, idToken, idTokenClaims) {
      var _a;
      const effectiveIdTokenClaims = idTokenClaims || fromAccount.idTokenClaims;
      const localAccountId = fromAccount.localAccountId || (effectiveIdTokenClaims == null ? void 0 : effectiveIdTokenClaims.oid) || (effectiveIdTokenClaims == null ? void 0 : effectiveIdTokenClaims.sub) || "";
      const tenantId = fromAccount.tenantId || getTenantIdFromIdTokenClaims(effectiveIdTokenClaims) || "";
      const homeAccountId = fromAccount.homeAccountId || `${localAccountId}.${tenantId}`;
      const environment = fromAccount.environment;
      if (!environment) {
        throw createClientAuthError(ClientAuthErrorCodes_exports.invalidCacheEnvironment, "");
      }
      const preferredUsername = (effectiveIdTokenClaims == null ? void 0 : effectiveIdTokenClaims.preferred_username) || (effectiveIdTokenClaims == null ? void 0 : effectiveIdTokenClaims.upn);
      const email = ((_a = effectiveIdTokenClaims == null ? void 0 : effectiveIdTokenClaims.emails) == null ? void 0 : _a[0]) || null;
      const username = fromAccount.username || preferredUsername || email || "";
      const name3 = fromAccount.name || (effectiveIdTokenClaims == null ? void 0 : effectiveIdTokenClaims.name) || "";
      const loginHint = fromAccount.loginHint || (effectiveIdTokenClaims == null ? void 0 : effectiveIdTokenClaims.login_hint);
      const tenantProfiles = /* @__PURE__ */ new Map();
      const tenantProfile = buildTenantProfile(homeAccountId, localAccountId, tenantId, fromAccount.platformBrokerId, effectiveIdTokenClaims);
      tenantProfiles.set(tenantId, tenantProfile);
      const account = {
        homeAccountId,
        environment,
        tenantId,
        username,
        localAccountId,
        name: name3,
        loginHint,
        idToken,
        idTokenClaims: effectiveIdTokenClaims,
        nativeAccountId: fromAccount.platformBrokerId,
        tenantProfiles
      };
      return account;
    }
    /**
     *
     * @param error BridgeError
     * @returns AuthError, ClientAuthError, ClientConfigurationError, ServerError, InteractionRequiredError
     */
    fromBridgeError(error) {
      if (isBridgeError(error)) {
        return toAuthError(bridgeErrorToWebBrokerBridgeError(error));
      }
      return new AuthError("unknown_error", "", "An unknown error occurred");
    }
    /**
     * Returns an AuthenticationResult from the given cache items
     *
     * @param account
     * @param idToken
     * @param accessToken
     * @param reqTimestamp
     * @returns
     */
    toAuthenticationResultFromCache(account, idToken, accessToken, request, correlationId) {
      if (!idToken || !accessToken) {
        throw createClientAuthError(ClientAuthErrorCodes_exports.nullOrEmptyToken, correlationId);
      }
      const idTokenClaims = AuthToken_exports.extractTokenClaims(idToken.secret, this.crypto.base64Decode, correlationId);
      const scopes = accessToken.target || request.scopes.join(" ");
      const authenticationResult = {
        authority: accessToken.environment || account.environment,
        uniqueId: account.localAccountId,
        tenantId: account.tenantId,
        scopes: scopes.split(" "),
        account,
        idToken: idToken.secret,
        idTokenClaims: idTokenClaims || {},
        accessToken: accessToken.secret,
        fromCache: true,
        expiresOn: TimeUtils_exports.toDateFromSeconds(accessToken.expiresOn),
        extExpiresOn: TimeUtils_exports.toDateFromSeconds(accessToken.extendedExpiresOn),
        tokenType: request.authenticationScheme || Constants_exports.AuthenticationScheme.BEARER,
        correlationId,
        state: request.state
      };
      return authenticationResult;
    }
  };
  function bridgeErrorToWebBrokerBridgeError(error) {
    switch (error.status) {
      case BridgeStatusCode.UserCancel:
        return { code: WebBrokerBridgeErrorCode.UserCanceled };
      case BridgeStatusCode.NoNetwork:
        return { code: WebBrokerBridgeErrorCode.NoNetwork };
      case BridgeStatusCode.AccountUnavailable:
        return { code: WebBrokerBridgeErrorCode.AccountUnavailable };
      case BridgeStatusCode.Disabled:
        return { code: WebBrokerBridgeErrorCode.BridgeDisabled };
      case BridgeStatusCode.NestedAppAuthUnavailable:
        return {
          code: WebBrokerBridgeErrorCode.BridgeUnavailable,
          innerErrorCode: error.code,
          description: error.description
        };
      case BridgeStatusCode.TransientError:
        return {
          code: WebBrokerBridgeErrorCode.TransientError,
          innerErrorCode: error.code,
          description: error.description
        };
      case BridgeStatusCode.PersistentError:
        return {
          code: WebBrokerBridgeErrorCode.PersistentError,
          innerErrorCode: error.code,
          description: error.description
        };
      case BridgeStatusCode.UserInteractionRequired:
        return {
          code: WebBrokerBridgeErrorCode.UserInteractionRequired,
          innerErrorCode: error.code,
          description: error.description
        };
      default:
        return {
          code: WebBrokerBridgeErrorCode.Unknown,
          innerErrorCode: error.code,
          description: error.description
        };
    }
  }

  // node_modules/@azure/msal-browser/dist/error/NestedAppAuthError.mjs
  var NestedAppAuthError = class _NestedAppAuthError extends AuthError {
    constructor(errorCode, correlationId, errorMessage) {
      super(errorCode, correlationId, errorMessage);
      Object.setPrototypeOf(this, _NestedAppAuthError.prototype);
      this.name = "NestedAppAuthError";
    }
    static createUnsupportedError(correlationId) {
      return new _NestedAppAuthError(unsupportedMethod, correlationId || "");
    }
  };

  // node_modules/@azure/msal-browser/dist/controllers/NestedAppAuthController.mjs
  var NestedAppAuthController = class _NestedAppAuthController {
    constructor(operatingContext) {
      this.operatingContext = operatingContext;
      const proxy = this.operatingContext.getBridgeProxy();
      if (proxy !== void 0) {
        this.bridgeProxy = proxy;
      } else {
        throw new Error("unexpected: bridgeProxy is undefined");
      }
      this.config = operatingContext.getConfig();
      this.logger = this.operatingContext.getLogger();
      this.performanceClient = this.config.telemetry.client;
      this.browserCrypto = operatingContext.isBrowserEnvironment() ? new CryptoOps(this.logger, this.performanceClient, true) : DEFAULT_CRYPTO_IMPLEMENTATION;
      const tokenBindingKeyManager = operatingContext.isBrowserEnvironment() ? new TokenBindingKeyManager(this.logger, this.performanceClient) : DEFAULT_TOKEN_BINDING_KEY_MANAGER;
      this.eventHandler = new EventHandler(this.logger);
      this.browserStorage = this.operatingContext.isBrowserEnvironment() ? new BrowserCacheManager(this.config.auth.clientId, this.config.cache, this.browserCrypto, this.logger, this.performanceClient, this.eventHandler, buildStaticAuthorityOptions(this.config.auth), tokenBindingKeyManager) : DEFAULT_BROWSER_CACHE_MANAGER(this.config.auth.clientId, this.logger, this.performanceClient, this.eventHandler, void 0, tokenBindingKeyManager);
      this.nestedAppAuthAdapter = new NestedAppAuthAdapter(this.config.auth.clientId, this.config.auth.clientCapabilities, this.browserCrypto, this.logger);
      const accountContext = this.bridgeProxy.getAccountContext();
      this.currentAccountContext = accountContext ? accountContext : null;
    }
    /**
     * Factory function to create a new instance of NestedAppAuthController
     * @param operatingContext
     * @returns Promise<IController>
     */
    static createController(operatingContext) {
      return __async(this, null, function* () {
        const controller = new _NestedAppAuthController(operatingContext);
        return Promise.resolve(controller);
      });
    }
    /**
     * Specific implementation of initialize function for NestedAppAuthController
     * @returns
     */
    initialize(request, isBroker) {
      return __async(this, null, function* () {
        const initCorrelationId = (request == null ? void 0 : request.correlationId) || createNewGuid();
        const initMeasurement = this.performanceClient.startMeasurement(InitializeClientApplication, initCorrelationId);
        initMeasurement.add({
          nestedAppAuthRequest: true,
          bridgeType: "NAA"
        });
        try {
          yield invokeAsync(this.browserStorage.initialize.bind(this.browserStorage), InitializeCache, this.logger, this.performanceClient, initCorrelationId)(initCorrelationId);
        } catch (error) {
          initMeasurement.discard();
          throw error;
        }
        initMeasurement.end({
          success: true
        });
      });
    }
    /**
     * Validate the incoming request and add correlationId if not present
     * @param request
     * @returns
     */
    ensureValidRequest(request) {
      const correlationId = (request == null ? void 0 : request.correlationId) || this.browserCrypto.createNewGuid();
      return __spreadProps(__spreadValues({}, request), {
        correlationId,
        claims: ClaimsUtils_exports.mergeClientCapabilities(request == null ? void 0 : request.claims, this.config.auth.clientCapabilities, correlationId)
      });
    }
    /**
     * Internal implementation of acquireTokenInteractive flow
     * @param request
     * @returns
     */
    acquireTokenInteractive(request) {
      return __async(this, null, function* () {
        const validRequest = this.ensureValidRequest(request);
        const correlationId = validRequest.correlationId || createNewGuid();
        this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_START, correlationId, InteractionType.Popup, validRequest);
        const atPopupMeasurement = this.performanceClient.startMeasurement(AcquireTokenPopup, correlationId);
        atPopupMeasurement.add({
          nestedAppAuthRequest: true,
          bridgeType: "NAA"
        });
        try {
          enforceResourceParameter(this.config.auth.isMcp, validRequest);
          const naaRequest = this.nestedAppAuthAdapter.toNaaTokenRequest(validRequest);
          const reqTimestamp = TimeUtils_exports.nowSeconds();
          const response = yield this.bridgeProxy.getTokenInteractive(naaRequest);
          const result = __spreadValues({}, this.nestedAppAuthAdapter.fromNaaTokenResponse(naaRequest, response, reqTimestamp));
          try {
            yield this.hydrateCache(result, request);
          } catch (error) {
            this.logger.warningPii(`1mwr91 ${error}`, correlationId);
          }
          this.currentAccountContext = {
            homeAccountId: result.account.homeAccountId,
            environment: result.account.environment,
            tenantId: result.account.tenantId
          };
          this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_SUCCESS, correlationId, InteractionType.Popup, result);
          atPopupMeasurement.add({
            accessTokenSize: result.accessToken.length,
            idTokenSize: result.idToken.length
          });
          atPopupMeasurement.end({
            success: true,
            requestId: result.requestId
          }, void 0, result.account);
          return result;
        } catch (e) {
          const error = e instanceof AuthError ? e : this.nestedAppAuthAdapter.fromBridgeError(e);
          this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_FAILURE, correlationId, InteractionType.Popup, null, e);
          atPopupMeasurement.end({
            success: false
          }, e, request.account);
          throw error;
        }
      });
    }
    /**
     * Internal implementation of acquireTokenSilent flow
     * @param request
     * @returns
     */
    acquireTokenSilentInternal(request) {
      return __async(this, null, function* () {
        const validRequest = this.ensureValidRequest(request);
        const correlationId = validRequest.correlationId || createNewGuid();
        this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_START, correlationId, InteractionType.Silent, validRequest);
        const result = yield this.acquireTokenFromCache(validRequest);
        if (result) {
          this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_SUCCESS, correlationId, InteractionType.Silent, result);
          return result;
        }
        const ssoSilentMeasurement = this.performanceClient.startMeasurement(SsoSilent, correlationId);
        ssoSilentMeasurement.increment({
          visibilityChangeCount: 0
        });
        ssoSilentMeasurement.add({
          nestedAppAuthRequest: true,
          bridgeType: "NAA"
        });
        try {
          enforceResourceParameter(this.config.auth.isMcp, validRequest);
          const naaRequest = this.nestedAppAuthAdapter.toNaaTokenRequest(validRequest);
          naaRequest.forceRefresh = validRequest.forceRefresh;
          const reqTimestamp = TimeUtils_exports.nowSeconds();
          const response = yield this.bridgeProxy.getTokenSilent(naaRequest);
          const result2 = this.nestedAppAuthAdapter.fromNaaTokenResponse(naaRequest, response, reqTimestamp);
          try {
            yield this.hydrateCache(result2, request);
          } catch (error) {
            this.logger.warningPii(`1mwr91 ${error}`, correlationId);
          }
          this.currentAccountContext = {
            homeAccountId: result2.account.homeAccountId,
            environment: result2.account.environment,
            tenantId: result2.account.tenantId
          };
          this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_SUCCESS, correlationId, InteractionType.Silent, result2);
          ssoSilentMeasurement == null ? void 0 : ssoSilentMeasurement.add({
            accessTokenSize: result2.accessToken.length,
            idTokenSize: result2.idToken.length
          });
          ssoSilentMeasurement == null ? void 0 : ssoSilentMeasurement.end({
            success: true,
            requestId: result2.requestId
          }, void 0, result2.account);
          return result2;
        } catch (e) {
          const error = e instanceof AuthError ? e : this.nestedAppAuthAdapter.fromBridgeError(e);
          this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_FAILURE, correlationId, InteractionType.Silent, null, e);
          ssoSilentMeasurement == null ? void 0 : ssoSilentMeasurement.end({
            success: false
          }, e, request.account);
          throw error;
        }
      });
    }
    /**
     * acquires tokens from cache
     * @param request
     * @returns
     */
    acquireTokenFromCache(request) {
      return __async(this, null, function* () {
        const correlationId = request.correlationId || createNewGuid();
        const atsMeasurement = this.performanceClient.startMeasurement(AcquireTokenSilent, correlationId);
        atsMeasurement == null ? void 0 : atsMeasurement.add({
          nestedAppAuthRequest: true,
          bridgeType: "NAA"
        });
        if (ClaimsUtils_exports.hasAdditionalClaims(request.claims, request.correlationId)) {
          this.logger.verbose("11t57w", correlationId);
          return null;
        }
        if (request.forceRefresh) {
          this.logger.verbose("1ovnmo", correlationId);
          return null;
        }
        let result = null;
        if (!request.cacheLookupPolicy) {
          request.cacheLookupPolicy = CacheLookupPolicy.Default;
        }
        switch (request.cacheLookupPolicy) {
          case CacheLookupPolicy.Default:
          case CacheLookupPolicy.AccessToken:
          case CacheLookupPolicy.AccessTokenAndRefreshToken:
            result = yield this.acquireTokenFromCacheInternal(request);
            break;
          default:
            return null;
        }
        if (result) {
          this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_SUCCESS, correlationId, InteractionType.Silent, result);
          atsMeasurement.add({
            accessTokenSize: result.accessToken.length,
            idTokenSize: result.idToken.length
          });
          atsMeasurement.end({
            success: true
          }, void 0, result.account);
          return result;
        }
        this.logger.warning("1yb4fi", correlationId);
        this.eventHandler.emitEvent(EventType.ACQUIRE_TOKEN_FAILURE, correlationId, InteractionType.Silent, null);
        atsMeasurement.end({
          success: false
        }, void 0, request.account);
        return null;
      });
    }
    /**
     *
     * @param request
     * @returns
     */
    acquireTokenFromCacheInternal(request) {
      return __async(this, null, function* () {
        var _a;
        const accountContext = this.bridgeProxy.getAccountContext() || this.currentAccountContext;
        const correlationId = request.correlationId || createNewGuid();
        let currentAccount = null;
        if (accountContext) {
          currentAccount = getAccount(accountContext, this.logger, this.browserStorage, correlationId);
        }
        if (!currentAccount) {
          this.logger.verbose("10qnr0", correlationId);
          return Promise.resolve(null);
        }
        this.logger.verbose("1u7hux", correlationId);
        const authRequest = __spreadProps(__spreadValues({}, request), {
          correlationId,
          authority: request.authority || currentAccount.environment,
          scopes: ((_a = request.scopes) == null ? void 0 : _a.length) ? request.scopes : [...Constants_exports.OIDC_DEFAULT_SCOPES]
        });
        const tokenKeys = this.browserStorage.getTokenKeys();
        const cachedAccessToken = this.browserStorage.getAccessToken(currentAccount, authRequest, tokenKeys, currentAccount.tenantId);
        if (!cachedAccessToken) {
          this.logger.verbose("03vm49", correlationId);
          return Promise.resolve(null);
        } else if (TimeUtils_exports.wasClockTurnedBack(cachedAccessToken.cachedAt) || TimeUtils_exports.isTokenExpired(cachedAccessToken.expiresOn, this.config.system.tokenRenewalOffsetSeconds)) {
          this.logger.verbose("18egye", correlationId);
          return Promise.resolve(null);
        } else if (authRequest.resource) {
          const requestedResource = authRequest.resource;
          const cachedResource = cachedAccessToken.resource;
          if (!cachedResource || cachedResource !== requestedResource) {
            this.logger.verbose("0qraxd", correlationId);
            return Promise.resolve(null);
          }
        }
        const cachedIdToken = this.browserStorage.getIdToken(currentAccount, authRequest.correlationId, tokenKeys, currentAccount.tenantId);
        if (!cachedIdToken) {
          this.logger.verbose("0d68kd", correlationId);
          return Promise.resolve(null);
        }
        return this.nestedAppAuthAdapter.toAuthenticationResultFromCache(currentAccount, cachedIdToken, cachedAccessToken, authRequest, authRequest.correlationId);
      });
    }
    /**
     * acquireTokenPopup flow implementation
     * @param request
     * @returns
     */
    acquireTokenPopup(request) {
      return __async(this, null, function* () {
        return this.acquireTokenInteractive(request);
      });
    }
    /**
     * acquireTokenRedirect flow is not supported in nested app auth
     * @param request
     */
    acquireTokenRedirect(request) {
      throw NestedAppAuthError.createUnsupportedError(request == null ? void 0 : request.correlationId);
    }
    /**
     * acquireTokenSilent flow implementation
     * @param silentRequest
     * @returns
     */
    acquireTokenSilent(silentRequest) {
      return __async(this, null, function* () {
        return this.acquireTokenSilentInternal(silentRequest);
      });
    }
    /**
     * Hybrid flow is not currently supported in nested app auth
     * @param request
     */
    acquireTokenByCode(request) {
      throw NestedAppAuthError.createUnsupportedError(request == null ? void 0 : request.correlationId);
    }
    /**
     * Adds event callbacks to array
     * @param callback
     * @param eventTypes
     */
    addEventCallback(callback, eventTypes) {
      return this.eventHandler.addEventCallback(callback, eventTypes);
    }
    /**
     * Removes callback with provided id from callback array
     * @param callbackId
     */
    removeEventCallback(callbackId) {
      this.eventHandler.removeEventCallback(callbackId);
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    addPerformanceCallback(callback) {
      throw NestedAppAuthError.createUnsupportedError();
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    removePerformanceCallback(callbackId) {
      throw NestedAppAuthError.createUnsupportedError();
    }
    // #region Account APIs
    /**
     * Returns all the accounts in the cache that match the optional filter. If no filter is provided, all accounts are returned.
     * @param accountFilter - (Optional) filter to narrow down the accounts returned
     * @returns Array of AccountInfo objects in cache
     */
    getAllAccounts(accountFilter) {
      return getAllAccounts(this.logger, this.browserStorage, this.isBrowserEnv(), createNewGuid(), accountFilter);
    }
    /**
     * Returns the first account found in the cache that matches the account filter passed in.
     * @param accountFilter
     * @returns The first account found in the cache matching the provided filter or null if no account could be found.
     */
    getAccount(accountFilter) {
      return getAccount(accountFilter, this.logger, this.browserStorage, createNewGuid());
    }
    /**
     * Sets the account to use as the active account. If no account is passed to the acquireToken APIs, then MSAL will use this active account.
     * @param account
     */
    setActiveAccount(account) {
      return setActiveAccount(account, this.browserStorage, createNewGuid());
    }
    /**
     * Gets the currently active account
     */
    getActiveAccount() {
      return getActiveAccount(this.browserStorage, createNewGuid());
    }
    // #endregion
    handleRedirectPromise(options) {
      return Promise.resolve(null);
    }
    loginPopup(request) {
      return this.acquireTokenInteractive(request || DEFAULT_REQUEST);
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    loginRedirect(request) {
      throw NestedAppAuthError.createUnsupportedError(request == null ? void 0 : request.correlationId);
    }
    logoutRedirect(logoutRequest) {
      throw NestedAppAuthError.createUnsupportedError(logoutRequest == null ? void 0 : logoutRequest.correlationId);
    }
    logoutPopup(logoutRequest) {
      throw NestedAppAuthError.createUnsupportedError(logoutRequest == null ? void 0 : logoutRequest.correlationId);
    }
    ssoSilent(request) {
      return this.acquireTokenSilentInternal(request);
    }
    /**
     * Returns the logger instance
     */
    getLogger() {
      return this.logger;
    }
    /**
     * Replaces the default logger set in configurations with new Logger with new configurations
     * @param logger Logger instance
     */
    setLogger(logger) {
      this.logger = logger;
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    initializeWrapperLibrary(sku, version3) {
      return;
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    setNavigationClient(navigationClient) {
      this.logger.warning("1k8729", "");
    }
    getConfiguration() {
      return this.config;
    }
    isBrowserEnv() {
      return this.operatingContext.isBrowserEnvironment();
    }
    getBrowserCrypto() {
      return this.browserCrypto;
    }
    getPerformanceClient() {
      throw NestedAppAuthError.createUnsupportedError();
    }
    getRedirectResponse() {
      throw NestedAppAuthError.createUnsupportedError();
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    clearCache(logoutRequest) {
      return __async(this, null, function* () {
        throw NestedAppAuthError.createUnsupportedError(logoutRequest == null ? void 0 : logoutRequest.correlationId);
      });
    }
    /**
     * Rejects DPoP nonce loading until nested app authentication supports
     * forwarding the complete resource proof context.
     */
    loadDpopNonce() {
      return Promise.reject(NestedAppAuthError.createUnsupportedError());
    }
    hydrateCache(result, request) {
      return __async(this, null, function* () {
        this.logger.verbose("16jycr", result.correlationId);
        const accountEntity = AccountEntityUtils_exports.createAccountEntityFromAccountInfo(result.account, result.cloudGraphHostName, result.msGraphHost);
        yield this.browserStorage.setAccount(accountEntity, result.correlationId, AuthToken_exports.isKmsi(result.idTokenClaims), ApiId.hydrateCache);
        return this.browserStorage.hydrateCache(result, this.ensureValidRequest(request));
      });
    }
  };

  // node_modules/@azure/msal-browser/dist/webBrokerBridge/PendingRequestRegistry.mjs
  var PendingRequestRegistry = class {
    constructor() {
      this.pending = /* @__PURE__ */ new Map();
    }
    /**
     * Register a pending request. Returns a promise that resolves when a
     * response with the matching `requestId` arrives, or rejects if the
     * caller invokes `reject` for that id.
     */
    register(requestId) {
      return new Promise((resolve, reject) => {
        this.pending.set(requestId, { resolve, reject });
      });
    }
    /** Resolve a pending request. No-op if `requestId` isn't registered. */
    resolve(requestId, response) {
      const entry = this.pending.get(requestId);
      if (entry === void 0) {
        return;
      }
      this.pending.delete(requestId);
      entry.resolve(response);
    }
    /** Reject a pending request. No-op if `requestId` isn't registered. */
    reject(requestId, reason) {
      const entry = this.pending.get(requestId);
      if (entry === void 0) {
        return;
      }
      this.pending.delete(requestId);
      entry.reject(reason);
    }
    /** True if `requestId` has an in-flight registration. */
    has(requestId) {
      return this.pending.has(requestId);
    }
    /**
     * Register, then invoke `send` synchronously. If `send` throws, the
     * pending entry is cleared and the promise rejects with the thrown
     * error.
     */
    sendAndAwait(message, send) {
      return __async(this, null, function* () {
        const promise = this.register(message.requestId);
        try {
          send(message);
        } catch (err) {
          this.reject(message.requestId, err);
        }
        return promise;
      });
    }
  };

  // node_modules/@azure/msal-browser/dist/naa/BridgeProxy.mjs
  var BridgeProxy = class _BridgeProxy {
    /**
     * initializeNestedAppAuthBridge - Initializes the bridge to the host app
     * @returns a promise that resolves to an InitializeBridgeResponse or rejects with an Error
     * @remarks This method will be called by the create factory method
     * @remarks If the bridge is not available, this method will throw an error
     */
    static initializeNestedAppAuthBridge() {
      return __async(this, null, function* () {
        if (window === void 0) {
          throw new Error("window is undefined");
        }
        if (window.nestedAppAuthBridge === void 0) {
          throw new Error("window.nestedAppAuthBridge is undefined");
        }
        try {
          window.nestedAppAuthBridge.addEventListener("message", (response) => {
            const responsePayload = typeof response === "string" ? response : response.data;
            const responseEnvelope = JSON.parse(responsePayload);
            if (responseEnvelope.success) {
              _BridgeProxy.pendingRegistry.resolve(responseEnvelope.requestId, responseEnvelope);
            } else {
              _BridgeProxy.pendingRegistry.reject(responseEnvelope.requestId, responseEnvelope.error);
            }
          });
          const bridgeResponse = yield _BridgeProxy.sendRequestViaRegistry(_BridgeProxy.buildRequest("GetInitContext"));
          return _BridgeProxy.validateBridgeResultOrThrow(bridgeResponse.initContext);
        } catch (error) {
          window.console.log(error);
          throw error;
        }
      });
    }
    /**
     * getTokenInteractive - Attempts to get a token interactively from the bridge
     * @param request A token request
     * @returns a promise that resolves to an auth result or rejects with a BridgeError
     */
    getTokenInteractive(request) {
      return this.getToken("GetTokenPopup", request);
    }
    /**
     * getTokenSilent Attempts to get a token silently from the bridge
     * @param request A token request
     * @returns a promise that resolves to an auth result or rejects with a BridgeError
     */
    getTokenSilent(request) {
      return this.getToken("GetToken", request);
    }
    getToken(requestType, request) {
      return __async(this, null, function* () {
        const result = yield this.sendRequest(requestType, {
          tokenParams: request
        });
        return {
          token: _BridgeProxy.validateBridgeResultOrThrow(result.token),
          account: _BridgeProxy.validateBridgeResultOrThrow(result.account)
        };
      });
    }
    getHostCapabilities() {
      var _a;
      return (_a = this.capabilities) != null ? _a : null;
    }
    getAccountContext() {
      return this.accountContext ? this.accountContext : null;
    }
    static buildRequest(method, requestParams) {
      return __spreadValues({
        messageType: "NestedAppAuthRequest",
        method,
        requestId: createNewGuid(),
        sendTime: Date.now(),
        clientLibrary: BrowserConstants.MSAL_SKU,
        clientLibraryVersion: version2
      }, requestParams);
    }
    /**
     * A method used to send a request to the bridge
     * @param request A token request
     * @returns a promise that resolves to a response of provided type or rejects with a BridgeError
     */
    sendRequest(method, requestParams) {
      return _BridgeProxy.sendRequestViaRegistry(_BridgeProxy.buildRequest(method, requestParams));
    }
    /**
     * Registers `message.requestId` with the shared pending-request
     * registry, then posts the envelope over the host bridge. Resolves
     * with the matching response envelope; rejects with the raw
     * `BridgeError` payload.
     */
    static sendRequestViaRegistry(message) {
      const correlationKey = {
        requestId: message.requestId,
        type: message.method
      };
      const bridge = window.nestedAppAuthBridge;
      let unsubscribe;
      return _BridgeProxy.pendingRegistry.sendAndAwait(correlationKey, () => {
        var _a;
        unsubscribe = (_a = bridge.subscribeConnectionState) == null ? void 0 : _a.call(bridge, ({ state, error }) => {
          if (state === "disconnected" || state === "disposed") {
            _BridgeProxy.pendingRegistry.reject(message.requestId, error != null ? error : new Error(`NAA bridge is ${state}.`));
          }
        });
        bridge.postMessage(JSON.stringify(message));
      }).finally(() => {
        unsubscribe == null ? void 0 : unsubscribe();
      });
    }
    static validateBridgeResultOrThrow(input) {
      if (input === void 0) {
        const bridgeError = {
          status: BridgeStatusCode.NestedAppAuthUnavailable
        };
        throw bridgeError;
      }
      return input;
    }
    /**
     * Private constructor for BridgeProxy
     * @param sdkName The name of the SDK being used to make requests on behalf of the app
     * @param sdkVersion The version of the SDK being used to make requests on behalf of the app
     * @param capabilities The capabilities of the bridge / SDK / platform broker
     */
    constructor(sdkName, sdkVersion, accountContext, capabilities) {
      this.sdkName = sdkName;
      this.sdkVersion = sdkVersion;
      this.accountContext = accountContext;
      this.capabilities = capabilities;
    }
    /**
     * Factory method for creating an implementation of IBridgeProxy
     * @returns A promise that resolves to a BridgeProxy implementation
     */
    static create() {
      return __async(this, null, function* () {
        const response = yield _BridgeProxy.initializeNestedAppAuthBridge();
        return new _BridgeProxy(response.sdkName, response.sdkVersion, response.accountContext, response.capabilities);
      });
    }
  };
  BridgeProxy.pendingRegistry = new PendingRequestRegistry();

  // node_modules/@azure/msal-browser/dist/operatingcontext/NestedAppOperatingContext.mjs
  var NestedAppOperatingContext = class _NestedAppOperatingContext extends BaseOperatingContext {
    constructor() {
      super(...arguments);
      this.bridgeProxy = void 0;
      this.accountContext = null;
    }
    /**
     * Return the module name.  Intended for use with import() to enable dynamic import
     * of the implementation associated with this operating context
     * @returns
     */
    getModuleName() {
      return _NestedAppOperatingContext.MODULE_NAME;
    }
    /**
     * Returns the unique identifier for this operating context
     * @returns string
     */
    getId() {
      return _NestedAppOperatingContext.ID;
    }
    /**
     * Returns the current BridgeProxy
     * @returns IBridgeProxy | undefined
     */
    getBridgeProxy() {
      return this.bridgeProxy;
    }
    /**
     * Checks whether the operating context is available.
     * Confirms that the code is running a browser rather.  This is required.
     * @param correlationId
     * @returns Promise<boolean> indicating whether this operating context is currently available.
     */
    initialize(correlationId) {
      return __async(this, null, function* () {
        const cid = correlationId || "";
        try {
          if (typeof window !== "undefined") {
            if (typeof window.__initializeNestedAppAuth === "function") {
              yield window.__initializeNestedAppAuth();
            }
            const bridgeProxy = yield BridgeProxy.create();
            this.accountContext = bridgeProxy.getAccountContext();
            this.bridgeProxy = bridgeProxy;
            this.available = bridgeProxy !== void 0;
          }
        } catch (ex) {
          this.logger.infoPii(`1mdxyj ${ex}`, cid);
        }
        this.logger.info(`12jy9a ${this.available}`, cid);
        return this.available;
      });
    }
  };
  NestedAppOperatingContext.MODULE_NAME = "";
  NestedAppOperatingContext.ID = "NestedAppOperatingContext";

  // node_modules/@azure/msal-browser/dist/utils/IframeMonitor.mjs
  var IFRAME_POLL_INTERVAL_MS = 50;
  var DEFAULT_IFRAME_TIMEOUT_MS2 = 1e4;
  function monitorIframeForHash(iframe, timeout, logger, correlationId, responseMode) {
    return __async(this, null, function* () {
      return new Promise((resolve, reject) => {
        if (timeout < DEFAULT_IFRAME_TIMEOUT_MS2) {
          logger.warning(`137tec ${timeout} ${DEFAULT_IFRAME_TIMEOUT_MS2}`, correlationId);
        }
        const timeoutId = window.setTimeout(() => {
          window.clearInterval(intervalId);
          reject(new AuthError(timedOut, correlationId, void 0, "monitor_window_timeout"));
        }, timeout);
        const intervalId = window.setInterval(() => {
          const contentWindow = iframe.contentWindow;
          if (!contentWindow) {
            return;
          }
          let href = "";
          try {
            href = contentWindow.location.href;
          } catch (e) {
          }
          if (!href || href === "about:blank") {
            return;
          }
          const responseString = responseMode === Constants_exports.ResponseMode.QUERY ? contentWindow.location.search : contentWindow.location.hash;
          window.clearTimeout(timeoutId);
          window.clearInterval(intervalId);
          resolve(responseString);
        }, IFRAME_POLL_INTERVAL_MS);
      }).finally(() => {
        try {
          if (iframe.contentWindow) {
            clearAuthResponseFromUrl(iframe.contentWindow);
          }
        } catch (e) {
        }
      });
    });
  }

  // node_modules/@azure/msal-browser/dist/app/PublicClientApplication.mjs
  var PublicClientApplication = class {
    /**
     * @constructor
     * Constructor for the PublicClientApplication used to instantiate the PublicClientApplication object
     *
     * Important attributes in the Configuration object for auth are:
     * - clientID: the application ID of your application. You can obtain one by registering your application with our Application registration portal : https://portal.azure.com/#blade/Microsoft_AAD_IAM/ActiveDirectoryMenuBlade/RegisteredAppsPreview
     * - authority: the authority URL for your application.
     * - redirect_uri: the uri of your application registered in the portal.
     *
     * In Azure AD, authority is a URL indicating the Azure active directory that MSAL uses to obtain tokens.
     * It is of the form https://login.microsoftonline.com/{Enter_the_Tenant_Info_Here}
     * If your application supports Accounts in one organizational directory, replace "Enter_the_Tenant_Info_Here" value with the Tenant Id or Tenant name (for example, contoso.microsoft.com).
     * If your application supports Accounts in any organizational directory, replace "Enter_the_Tenant_Info_Here" value with organizations.
     * If your application supports Accounts in any organizational directory and personal Microsoft accounts, replace "Enter_the_Tenant_Info_Here" value with common.
     * To restrict support to Personal Microsoft accounts only, replace "Enter_the_Tenant_Info_Here" value with consumers.
     *
     * In Azure B2C, authority is of the form https://{instance}/tfp/{tenant}/{policyName}/
     * Full B2C functionality will be available in this library in future versions.
     *
     * @param configuration Object for the MSAL PublicClientApplication instance
     * @param IController Optional parameter to explictly set the controller. (Will be removed when we remove public constructor)
     */
    constructor(configuration, controller) {
      this.controller = controller || new StandardController(new StandardOperatingContext(configuration, {
        waitForPopupResponse: this.waitForPopupResponse.bind(this),
        waitForIframeResponse: this.waitForIframeResponse.bind(this)
      }));
    }
    /**
     * Waits for the auth response from a popup window opened by MSAL.
     *
     * The default implementation delegates to MSAL's `BroadcastChannel`-based bridge,
     * or to the v4-style same-origin location poller when
     * `system.enableLegacyPolling` is set. Subclasses must return the raw response
     * string (hash/query/fragment), or reject with an `AuthError` on failure.
     *
     * @internal
     * @param request The in-flight authorization or end-session request.
     * @param popupWindow The popup window opened by MSAL.
     * @param popupWindowParent The parent window that opened the popup.
     */
    waitForPopupResponse(request, popupWindow, popupWindowParent) {
      return __async(this, null, function* () {
        const controller = this.controller;
        const config = controller.getConfiguration();
        if (config.system.enableLegacyPolling) {
          return waitForPopupPollingResponse(config, controller.getLogger(), controller.getPerformanceClient(), request, popupWindow, popupWindowParent);
        }
        return waitForBridgeResponse(config.system.popupBridgeTimeout, controller.getLogger(), request, controller.getPerformanceClient());
      });
    }
    /**
     * Waits for the auth response from a hidden iframe used by MSAL silent flows.
     *
     * The default implementation delegates to MSAL's `BroadcastChannel`-based bridge,
     * or to the v4-style location poller when `system.enableLegacyPolling` is set.
     * Subclasses must return the raw response string (hash/query/fragment), or reject
     * with an `AuthError` on failure.
     *
     * @internal
     * @param iframe The hidden iframe MSAL attached to the document.
     * @param request The in-flight authorization request.
     */
    waitForIframeResponse(iframe, request) {
      return __async(this, null, function* () {
        const controller = this.controller;
        const config = controller.getConfiguration();
        if (config.system.enableLegacyPolling) {
          return waitForIframePollingResponse(config, controller.getLogger(), controller.getPerformanceClient(), iframe, request);
        }
        return waitForBridgeResponse(config.system.iframeBridgeTimeout, controller.getLogger(), request, controller.getPerformanceClient(), config.experimental);
      });
    }
    /**
     * Initializer function to perform async startup tasks such as connecting to WAM extension
     * @param request {?InitializeApplicationRequest}
     */
    initialize(request) {
      return __async(this, null, function* () {
        return this.controller.initialize(request);
      });
    }
    /**
     * Use when you want to obtain an access_token for your API via opening a popup window in the user's browser
     *
     * @param request
     *
     * @returns A promise that is fulfilled when this function has completed, or rejected if an error was raised.
     */
    acquireTokenPopup(request) {
      return __async(this, null, function* () {
        return this.controller.acquireTokenPopup(request);
      });
    }
    /**
     * Use when you want to obtain an access_token for your API by redirecting the user's browser window to the authorization endpoint. This function redirects
     * the page, so any code that follows this function will not execute.
     *
     * IMPORTANT: It is NOT recommended to have code that is dependent on the resolution of the Promise. This function will navigate away from the current
     * browser window. It currently returns a Promise in order to reflect the asynchronous nature of the code running in this function.
     *
     * @param request
     */
    acquireTokenRedirect(request) {
      return this.controller.acquireTokenRedirect(request);
    }
    /**
     * Silently acquire an access token for a given set of scopes. Returns currently processing promise if parallel requests are made.
     *
     * @param {@link (SilentRequest:type)}
     * @returns {Promise.<AuthenticationResult>} - a promise that is fulfilled when this function has completed, or rejected if an error was raised. Returns the {@link AuthenticationResult} object
     */
    acquireTokenSilent(silentRequest) {
      return this.controller.acquireTokenSilent(silentRequest);
    }
    /**
     * This function redeems an authorization code (passed as code) from the eSTS token endpoint.
     * This authorization code should be acquired server-side using a confidential client to acquire a spa_code.
     * This API is not indended for normal authorization code acquisition and redemption.
     *
     * Redemption of this authorization code will not require PKCE, as it was acquired by a confidential client.
     *
     * @param request {@link AuthorizationCodeRequest}
     * @returns A promise that is fulfilled when this function has completed, or rejected if an error was raised.
     */
    acquireTokenByCode(request) {
      return this.controller.acquireTokenByCode(request);
    }
    /**
     * Adds event callbacks to array
     * @param callback
     * @param eventTypes
     */
    addEventCallback(callback, eventTypes) {
      return this.controller.addEventCallback(callback, eventTypes);
    }
    /**
     * Removes callback with provided id from callback array
     * @param callbackId
     */
    removeEventCallback(callbackId) {
      return this.controller.removeEventCallback(callbackId);
    }
    /**
     * Registers a callback to receive performance events.
     *
     * @param {PerformanceCallbackFunction} callback
     * @returns {string}
     */
    addPerformanceCallback(callback) {
      return this.controller.addPerformanceCallback(callback);
    }
    /**
     * Removes a callback registered with addPerformanceCallback.
     *
     * @param {string} callbackId
     * @returns {boolean}
     */
    removePerformanceCallback(callbackId) {
      return this.controller.removePerformanceCallback(callbackId);
    }
    /**
     * Returns the first account found in the cache that matches the account filter passed in.
     * @param accountFilter
     * @returns The first account found in the cache matching the provided filter or null if no account could be found.
     */
    getAccount(accountFilter) {
      return this.controller.getAccount(accountFilter);
    }
    /**
     * Returns all the accounts in the cache that match the optional filter. If no filter is provided, all accounts are returned.
     * @param accountFilter - (Optional) filter to narrow down the accounts returned
     * @returns Array of AccountInfo objects in cache
     */
    getAllAccounts(accountFilter) {
      return this.controller.getAllAccounts(accountFilter);
    }
    /**
     * Event handler function which allows users to fire events after the PublicClientApplication object
     * has loaded during redirect flows. This should be invoked on all page loads involved in redirect
     * auth flows.
     * @param hash Hash to process. Defaults to the current value of window.location.hash. Only needs to be provided explicitly if the response to be handled is not contained in the current value.
     * @param options Object containing optional configuration for redirect promise handling.
     * @returns Token response or null. If the return value is null, then no auth redirect was detected.
     */
    handleRedirectPromise(options) {
      return this.controller.handleRedirectPromise(options);
    }
    /**
     * Use when initiating the login process via opening a popup window in the user's browser
     *
     * @param request
     *
     * @returns A promise that is fulfilled when this function has completed, or rejected if an error was raised.
     */
    loginPopup(request) {
      return this.controller.loginPopup(request);
    }
    /**
     * Use when initiating the login process by redirecting the user's browser to the authorization endpoint. This function redirects the page, so
     * any code that follows this function will not execute.
     *
     * IMPORTANT: It is NOT recommended to have code that is dependent on the resolution of the Promise. This function will navigate away from the current
     * browser window. It currently returns a Promise in order to reflect the asynchronous nature of the code running in this function.
     *
     * @param request
     */
    loginRedirect(request) {
      return this.controller.loginRedirect(request);
    }
    /**
     * Use to log out the current user, and redirect the user to the postLogoutRedirectUri.
     * Default behaviour is to redirect the user to `window.location.href`.
     * @param logoutRequest
     */
    logoutRedirect(logoutRequest) {
      return this.controller.logoutRedirect(logoutRequest);
    }
    /**
     * Clears local cache for the current user then opens a popup window prompting the user to sign-out of the server
     * @param logoutRequest
     */
    logoutPopup(logoutRequest) {
      return this.controller.logoutPopup(logoutRequest);
    }
    /**
     * This function uses a hidden iframe to fetch an authorization code from the eSTS. There are cases where this may not work:
     * - Any browser using a form of Intelligent Tracking Prevention
     * - If there is not an established session with the service
     *
     * In these cases, the request must be done inside a popup or full frame redirect.
     *
     * For the cases where interaction is required, you cannot send a request with prompt=none.
     *
     * If your refresh token has expired, you can use this function to fetch a new set of tokens silently as long as
     * you session on the server still exists.
     * @param request {@link SsoSilentRequest}
     *
     * @returns A promise that is fulfilled when this function has completed, or rejected if an error was raised.
     */
    ssoSilent(request) {
      return this.controller.ssoSilent(request);
    }
    /**
     * Returns the logger instance
     */
    getLogger() {
      return this.controller.getLogger();
    }
    /**
     * Replaces the default logger set in configurations with new Logger with new configurations
     * @param logger Logger instance
     */
    setLogger(logger) {
      this.controller.setLogger(logger);
    }
    /**
     * Sets the account to use as the active account. If no account is passed to the acquireToken APIs, then MSAL will use this active account.
     * @param account
     */
    setActiveAccount(account) {
      this.controller.setActiveAccount(account);
    }
    /**
     * Gets the currently active account
     */
    getActiveAccount() {
      return this.controller.getActiveAccount();
    }
    /**
     * Stores an opaque resource-server DPoP nonce for the matching HTTPS origin.
     */
    loadDpopNonce(resourceRequestUri, dpopNonce) {
      return this.controller.loadDpopNonce(resourceRequestUri, dpopNonce);
    }
    /**
     * Called by wrapper libraries (Angular & React) to set SKU and Version passed down to telemetry, logger, etc.
     * @param sku
     * @param version
     */
    initializeWrapperLibrary(sku, version3) {
      return this.controller.initializeWrapperLibrary(sku, version3);
    }
    /**
     * Sets navigation client
     * @param navigationClient
     */
    setNavigationClient(navigationClient) {
      this.controller.setNavigationClient(navigationClient);
    }
    /**
     * Returns the configuration object
     * @internal
     */
    getConfiguration() {
      return this.controller.getConfiguration();
    }
    /**
     * Hydrates cache with the tokens and account in the AuthenticationResult object
     * @param result
     * @param request - The request object that was used to obtain the AuthenticationResult
     * @returns
     */
    hydrateCache(result, request) {
      return __async(this, null, function* () {
        return this.controller.hydrateCache(result, request);
      });
    }
    /**
     * Clears tokens and account from the browser cache.
     * @param logoutRequest
     */
    clearCache(logoutRequest) {
      return this.controller.clearCache(logoutRequest);
    }
  };
  function createNestablePublicClientApplication(configuration, correlationId, pcaFactory, standardPcaFactory) {
    return __async(this, null, function* () {
      const nestedAppAuth = new NestedAppOperatingContext(configuration);
      yield nestedAppAuth.initialize(correlationId);
      if (nestedAppAuth.isAvailable()) {
        const cid = correlationId || createNewGuid();
        const controller = new NestedAppAuthController(nestedAppAuth);
        const nestablePCA = pcaFactory ? pcaFactory(configuration, controller) : new PublicClientApplication(configuration, controller);
        yield nestablePCA.initialize({ correlationId: cid });
        return nestablePCA;
      }
      if (standardPcaFactory) {
        const standardPCA = standardPcaFactory(configuration);
        yield standardPCA.initialize(correlationId ? { correlationId } : void 0);
        return standardPCA;
      }
      return createStandardPublicClientApplication(configuration);
    });
  }
  function createStandardPublicClientApplication(configuration) {
    return __async(this, null, function* () {
      const pca = new PublicClientApplication(configuration);
      yield pca.initialize();
      return pca;
    });
  }
  function waitForPopupPollingResponse(config, logger, performanceClient, request, popupWindow, popupWindowParent) {
    return __async(this, null, function* () {
      var _a;
      const responseMode = ((_a = config.auth.OIDCOptions) == null ? void 0 : _a.responseMode) === Constants_exports.ResponseMode.QUERY ? Constants_exports.ResponseMode.QUERY : Constants_exports.ResponseMode.FRAGMENT;
      performanceClient.addFields({ usesLegacyPolling: true }, request.correlationId);
      const unloadHandler = () => {
        try {
          if (popupWindow && !popupWindow.closed) {
            popupWindow.close();
          }
        } catch (e) {
        }
      };
      popupWindowParent.addEventListener("beforeunload", unloadHandler);
      return monitorPopupForHash(popupWindow, popupWindowParent, responseMode, logger, unloadHandler, request.correlationId);
    });
  }
  function waitForIframePollingResponse(config, logger, performanceClient, iframe, request) {
    return __async(this, null, function* () {
      var _a;
      const responseMode = ((_a = config.auth.OIDCOptions) == null ? void 0 : _a.responseMode) === Constants_exports.ResponseMode.QUERY ? Constants_exports.ResponseMode.QUERY : Constants_exports.ResponseMode.FRAGMENT;
      const iframePollTimeout = config.system.iframeBridgeTimeout;
      performanceClient.addFields({ usesLegacyPolling: true, iframePollTimeout }, request.correlationId);
      return monitorIframeForHash(iframe, iframePollTimeout, logger, request.correlationId, responseMode);
    });
  }

  // node_modules/@azure/msal-browser/dist/index.mjs
  var AuthenticationScheme2 = Constants_exports.AuthenticationScheme;
  var ResponseMode2 = Constants_exports.ResponseMode;
  var PromptValue2 = Constants_exports.PromptValue;
  var JsonWebTokenTypes2 = Constants_exports.JsonWebTokenTypes;
  var OIDC_DEFAULT_SCOPES2 = Constants_exports.OIDC_DEFAULT_SCOPES;

  // outlook-addin/src/config.js
  var runtimeConfig = globalThis.CORNERSTONE_SIGNATURES_CONFIG || {};
  var CLIENT_ID2 = String(runtimeConfig.clientId || "");
  var TENANT_ID = String(runtimeConfig.tenantId || "");
  var SIGNATURE_API_SCOPE = `api://${CLIENT_ID2}/Signature.Read`;
  function assertConfigured() {
    if (!CLIENT_ID2 || !TENANT_ID) {
      throw new Error("Microsoft Entra application IDs have not been configured.");
    }
  }

  // outlook-addin/src/graph-profile.js
  var GRAPH_TOKEN_SCOPES = ["User.Read", "openid", "profile"];
  var msalInstance;
  function getMsalInstance() {
    return __async(this, null, function* () {
      assertConfigured();
      if (!msalInstance) {
        msalInstance = yield createNestablePublicClientApplication({
          auth: {
            clientId: CLIENT_ID2,
            authority: `https://login.microsoftonline.com/${TENANT_ID}`
          },
          cache: { cacheLocation: "localStorage" }
        });
      }
      return msalInstance;
    });
  }
  function getAccessToken() {
    return __async(this, arguments, function* ({ interactive = false, scopes = GRAPH_TOKEN_SCOPES } = {}) {
      const instance = yield getMsalInstance();
      const tokenRequest = { scopes };
      try {
        const result = yield instance.acquireTokenSilent(tokenRequest);
        return result.accessToken;
      } catch (error) {
        if (interactive && isInteractionRequired(error)) {
          const result = yield instance.acquireTokenPopup(tokenRequest);
          return result.accessToken;
        }
        throw error;
      }
    });
  }
  function getSignatureApiAccessToken({ interactive = false } = {}) {
    return getAccessToken({ interactive, scopes: [SIGNATURE_API_SCOPE] });
  }
  function isInteractionRequired(error) {
    return error instanceof InteractionRequiredAuthError || (error == null ? void 0 : error.name) === "InteractionRequiredAuthError" || (error == null ? void 0 : error.errorCode) === "interaction_required" || (error == null ? void 0 : error.errorCode) === "login_required" || (error == null ? void 0 : error.errorCode) === "consent_required";
  }

  // outlook-addin/src/managed-signature.js
  var MANAGED_SIGNATURE_URL = "/api/outlook/signature";
  var ManagedSignatureError = class extends Error {
    constructor(message, { status = 0, code = "" } = {}) {
      super(message);
      this.name = "ManagedSignatureError";
      this.status = status;
      this.code = code;
    }
  };
  function readResponseBody(response) {
    return __async(this, null, function* () {
      const contentType = response.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) return null;
      try {
        return yield response.json();
      } catch (e) {
        return null;
      }
    });
  }
  function getManagedSignature() {
    return __async(this, arguments, function* ({ interactive = false, senderEmail = "" } = {}) {
      var _a, _b, _c, _d, _e, _f;
      const accessToken = yield getSignatureApiAccessToken({ interactive });
      const query = new URLSearchParams();
      if (senderEmail) query.set("sender", senderEmail);
      try {
        const mailboxDiagnostics = (_b = (_a = Office.context) == null ? void 0 : _a.mailbox) == null ? void 0 : _b.diagnostics;
        const contextDiagnostics = (_c = Office.context) == null ? void 0 : _c.diagnostics;
        if (mailboxDiagnostics == null ? void 0 : mailboxDiagnostics.hostName) query.set("clientHost", mailboxDiagnostics.hostName);
        if (mailboxDiagnostics == null ? void 0 : mailboxDiagnostics.hostVersion) query.set("clientVersion", mailboxDiagnostics.hostVersion);
        if (contextDiagnostics == null ? void 0 : contextDiagnostics.platform) query.set("clientPlatform", contextDiagnostics.platform);
        if (contextDiagnostics == null ? void 0 : contextDiagnostics.version) query.set("officeVersion", contextDiagnostics.version);
      } catch (e) {
      }
      const encodedQuery = query.toString();
      const suffix = encodedQuery ? `?${encodedQuery}` : "";
      const response = yield fetch(`${MANAGED_SIGNATURE_URL}${suffix}`, {
        method: "GET",
        cache: "no-store",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${accessToken}`
        }
      });
      if (response.status === 204) return null;
      const body = yield readResponseBody(response);
      if (!response.ok) {
        const code = (body == null ? void 0 : body.code) || ((_d = body == null ? void 0 : body.error) == null ? void 0 : _d.code) || "";
        const message = (body == null ? void 0 : body.message) || ((_e = body == null ? void 0 : body.error) == null ? void 0 : _e.message) || `Managed signature request failed with HTTP ${response.status}.`;
        throw new ManagedSignatureError(message, { status: response.status, code });
      }
      const html = body == null ? void 0 : body.html;
      if (typeof html !== "string" || !html.trim()) {
        throw new ManagedSignatureError("The managed signature response did not include HTML.", {
          status: response.status,
          code: "invalid_response"
        });
      }
      return {
        html,
        templateName: body.templateName || "",
        version: (_f = body.version) != null ? _f : "",
        user: body.user || null,
        sender: body.sender || null,
        signatureIdentityMode: body.signatureIdentityMode || "signed_in"
      };
    });
  }

  // outlook-addin/src/runtime-entry.js
  Office.onReady();
  function report(stage, detail = "") {
    try {
      const query = new URLSearchParams({ diagnostic: stage });
      if (detail) query.set("detail", String(detail).slice(0, 160));
      fetch(`/api/outlook/signature?${query}`, { method: "GET", cache: "no-store", keepalive: true }).catch(() => {
      });
    } catch (e) {
    }
  }
  report("runtime_loaded");
  function finish(event) {
    try {
      event.completed();
    } catch (error) {
      console.error("Could not complete the Outlook launch event.", error);
    }
  }
  function notify(key, message, callback) {
    const notifications = Office.context.mailbox.item.notificationMessages;
    if (!notifications) {
      callback();
      return;
    }
    notifications.addAsync(key, {
      type: Office.MailboxEnums.ItemNotificationMessageType.InformationalMessage,
      message,
      icon: "none",
      persistent: false
    }, callback);
  }
  function readSenderEmail() {
    return new Promise((resolve, reject) => {
      const from = Office.context.mailbox.item.from;
      if (!(from == null ? void 0 : from.getAsync)) {
        resolve("");
        return;
      }
      from.getAsync((result) => {
        var _a;
        if (result.status === Office.AsyncResultStatus.Failed) {
          reject(result.error);
          return;
        }
        resolve(String(((_a = result.value) == null ? void 0 : _a.emailAddress) || "").trim().toLowerCase());
      });
    });
  }
  function wait(milliseconds) {
    return new Promise((resolve) => setTimeout(resolve, milliseconds));
  }
  function isMobileOutlook() {
    return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || "");
  }
  function getSenderEmail() {
    return __async(this, arguments, function* ({ settleAfterChange = false } = {}) {
      const initial = yield readSenderEmail();
      if (!settleAfterChange || !isMobileOutlook()) return initial;
      let senderEmail = initial;
      report("sender_probe", `0:${senderEmail || "empty"}`);
      for (const delay2 of [300, 600, 1100]) {
        yield wait(delay2);
        const nextSenderEmail = yield readSenderEmail();
        report("sender_probe", `${delay2}:${nextSenderEmail || "empty"}`);
        senderEmail = nextSenderEmail;
        if (nextSenderEmail !== initial) break;
      }
      return senderEmail;
    });
  }
  function setSignature(html, event) {
    Office.context.mailbox.item.body.setSignatureAsync(
      html,
      { coercionType: Office.CoercionType.Html },
      (result) => {
        var _a, _b;
        if (result.status === Office.AsyncResultStatus.Failed) {
          report("runtime_failed", `setSignatureAsync:${((_a = result.error) == null ? void 0 : _a.code) || ((_b = result.error) == null ? void 0 : _b.message) || "unknown"}`);
          console.error("Could not set the managed signature.", result.error);
          notify("cornerstone-signature-error", "Cornerstone Signatures could not add your signature.", () => finish(event));
          return;
        }
        report("signature_set");
        finish(event);
      }
    );
  }
  function applySignatureForCurrentSender(_0) {
    return __async(this, arguments, function* (event, { clearWhenUnavailable = false } = {}) {
      report("event_received", clearWhenUnavailable ? "from_changed" : "new_compose");
      try {
        const senderEmail = yield getSenderEmail({ settleAfterChange: clearWhenUnavailable });
        report("sender_read", senderEmail || "empty");
        const managedSignature = yield getManagedSignature({ senderEmail });
        if (!managedSignature) {
          if (clearWhenUnavailable) setSignature("", event);
          else finish(event);
          return;
        }
        setSignature(managedSignature.html, event);
      } catch (error) {
        report("runtime_failed", `${(error == null ? void 0 : error.name) || "Error"}:${(error == null ? void 0 : error.errorCode) || (error == null ? void 0 : error.code) || (error == null ? void 0 : error.message) || "unknown"}`);
        console.error("Managed signature insertion failed.", error);
        if (isInteractionRequired(error)) {
          notify(
            "cornerstone-signature-connect",
            "Open Signature settings once to connect your Microsoft 365 account.",
            () => finish(event)
          );
          return;
        }
        const message = error instanceof ManagedSignatureError && error.status === 403 ? "Your managed signature is currently unavailable. Contact IT if this continues." : "Cornerstone Signatures could not retrieve your managed signature. Try again or contact IT.";
        notify(
          "cornerstone-signature-error",
          message,
          () => finish(event)
        );
      }
    });
  }
  function applyCornerstoneSignature(event) {
    return applySignatureForCurrentSender(event);
  }
  function refreshCornerstoneSignature(event) {
    return applySignatureForCurrentSender(event, { clearWhenUnavailable: true });
  }
  Office.actions.associate("applyCornerstoneSignature", applyCornerstoneSignature);
  Office.actions.associate("refreshCornerstoneSignature", refreshCornerstoneSignature);
})();
/*! Bundled license information:

@azure/msal-common/dist-browser/constants/AADServerParamKeys.mjs:
@azure/msal-common/dist-browser/utils/Constants.mjs:
@azure/msal-common/dist-browser/error/AuthError.mjs:
@azure/msal-common/dist-browser/error/ClientAuthError.mjs:
@azure/msal-common/dist-browser/error/ClientAuthErrorCodes.mjs:
@azure/msal-common/dist-browser/account/ClientInfo.mjs:
@azure/msal-common/dist-browser/account/AuthToken.mjs:
@azure/msal-common/dist-browser/account/AccountInfo.mjs:
@azure/msal-common/dist-browser/authority/AuthorityType.mjs:
@azure/msal-common/dist-browser/account/TokenClaims.mjs:
@azure/msal-common/dist-browser/authority/ProtocolMode.mjs:
@azure/msal-common/dist-browser/cache/utils/AccountEntityUtils.mjs:
@azure/msal-common/dist-browser/error/AuthErrorCodes.mjs:
@azure/msal-common/dist-browser/error/ClientConfigurationError.mjs:
@azure/msal-common/dist-browser/network/ResponseHeaders.mjs:
@azure/msal-common/dist-browser/error/ClientConfigurationErrorCodes.mjs:
@azure/msal-common/dist-browser/authority/OpenIdConfigResponse.mjs:
@azure/msal-common/dist-browser/utils/StringUtils.mjs:
@azure/msal-common/dist-browser/url/UrlString.mjs:
@azure/msal-common/dist-browser/authority/AuthorityMetadata.mjs:
@azure/msal-common/dist-browser/authority/AuthorityOptions.mjs:
@azure/msal-common/dist-browser/authority/CloudInstanceDiscoveryResponse.mjs:
@azure/msal-common/dist-browser/authority/CloudInstanceDiscoveryErrorResponse.mjs:
@azure/msal-common/dist-browser/telemetry/performance/PerformanceEvents.mjs:
@azure/msal-common/dist-browser/utils/FunctionWrappers.mjs:
@azure/msal-common/dist-browser/authority/RegionDiscovery.mjs:
@azure/msal-common/dist-browser/request/ClaimsUtils.mjs:
@azure/msal-common/dist-browser/utils/TimeUtils.mjs:
@azure/msal-common/dist-browser/cache/utils/CacheHelpers.mjs:
@azure/msal-common/dist-browser/authority/Authority.mjs:
@azure/msal-common/dist-browser/authority/AuthorityFactory.mjs:
@azure/msal-common/dist-browser/request/ScopeSet.mjs:
@azure/msal-common/dist-browser/request/RequestParameterBuilder.mjs:
@azure/msal-common/dist-browser/utils/UrlUtils.mjs:
@azure/msal-common/dist-browser/crypto/ICrypto.mjs:
@azure/msal-common/dist-browser/crypto/ITokenBindingKeyManager.mjs:
@azure/msal-common/dist-browser/logger/Logger.mjs:
@azure/msal-common/dist-browser/packageMetadata.mjs:
@azure/msal-common/dist-browser/error/CacheErrorCodes.mjs:
@azure/msal-common/dist-browser/error/CacheError.mjs:
@azure/msal-common/dist-browser/cache/CacheManager.mjs:
@azure/msal-common/dist-browser/telemetry/performance/PerformanceEvent.mjs:
@azure/msal-common/dist-browser/telemetry/performance/StubPerformanceClient.mjs:
@azure/msal-common/dist-browser/config/ClientConfiguration.mjs:
@azure/msal-common/dist-browser/cache/persistence/TokenCacheContext.mjs:
@azure/msal-common/dist-browser/error/JoseHeaderError.mjs:
@azure/msal-common/dist-browser/utils/ObjectUtils.mjs:
@azure/msal-common/dist-browser/error/JoseHeaderErrorCodes.mjs:
@azure/msal-common/dist-browser/crypto/JoseHeader.mjs:
@azure/msal-common/dist-browser/crypto/PopTokenGenerator.mjs:
@azure/msal-common/dist-browser/crypto/DpopNonceUtils.mjs:
@azure/msal-common/dist-browser/crypto/DpopProofGenerator.mjs:
@azure/msal-common/dist-browser/error/InteractionRequiredAuthErrorCodes.mjs:
@azure/msal-common/dist-browser/error/InteractionRequiredAuthError.mjs:
@azure/msal-common/dist-browser/error/ServerError.mjs:
@azure/msal-common/dist-browser/utils/ProtocolUtils.mjs:
@azure/msal-common/dist-browser/response/ResponseHandler.mjs:
@azure/msal-common/dist-browser/account/CcsCredential.mjs:
@azure/msal-common/dist-browser/utils/ClientAssertionUtils.mjs:
@azure/msal-common/dist-browser/network/RequestThumbprint.mjs:
@azure/msal-common/dist-browser/network/ThrottlingUtils.mjs:
@azure/msal-common/dist-browser/error/NetworkError.mjs:
@azure/msal-common/dist-browser/protocol/Token.mjs:
@azure/msal-common/dist-browser/client/AuthorizationCodeClient.mjs:
@azure/msal-common/dist-browser/protocol/Authorize.mjs:
@azure/msal-common/dist-browser/client/RefreshTokenClient.mjs:
@azure/msal-common/dist-browser/telemetry/server/ServerTelemetryManager.mjs:
@azure/msal-common/dist-browser/client/SilentFlowClient.mjs:
@azure/msal-common/dist-browser/network/INetworkModule.mjs:
@azure/msal-common/dist-browser/request/BaseAuthRequest.mjs:
@azure/msal-common/dist-browser/index-browser.mjs:
  (*! @azure/msal-common v16.18.1 2026-12-18 *)

@azure/msal-browser/dist/telemetry/BrowserPerformanceEvents.mjs:
@azure/msal-browser/dist/error/BrowserAuthError.mjs:
@azure/msal-browser/dist/error/BrowserAuthErrorCodes.mjs:
@azure/msal-browser/dist/encode/Base64Decode.mjs:
@azure/msal-browser/dist/utils/BrowserConstants.mjs:
@azure/msal-browser/dist/encode/Base64Encode.mjs:
@azure/msal-browser/dist/crypto/BrowserCrypto.mjs:
@azure/msal-browser/dist/error/BrowserConfigurationAuthError.mjs:
@azure/msal-browser/dist/error/BrowserConfigurationAuthErrorCodes.mjs:
@azure/msal-browser/dist/utils/BrowserUtils.mjs:
@azure/msal-browser/dist/cache/DatabaseStorage.mjs:
@azure/msal-browser/dist/cache/MemoryStorage.mjs:
@azure/msal-browser/dist/cache/AsyncMemoryStorage.mjs:
@azure/msal-browser/dist/crypto/TokenBindingKeyManager.mjs:
@azure/msal-browser/dist/crypto/CryptoOps.mjs:
@azure/msal-browser/dist/telemetry/BrowserRootPerformanceEvents.mjs:
@azure/msal-browser/dist/cache/CacheKeys.mjs:
@azure/msal-browser/dist/cache/CookieStorage.mjs:
@azure/msal-browser/dist/cache/CacheHelpers.mjs:
@azure/msal-browser/dist/cache/EncryptedData.mjs:
@azure/msal-browser/dist/cache/LocalStorage.mjs:
@azure/msal-browser/dist/cache/SessionStorage.mjs:
@azure/msal-browser/dist/event/EventType.mjs:
@azure/msal-browser/dist/packageMetadata.mjs:
@azure/msal-browser/dist/utils/Helpers.mjs:
@azure/msal-browser/dist/cache/BrowserCacheManager.mjs:
@azure/msal-browser/dist/cache/AccountManager.mjs:
@azure/msal-browser/dist/utils/PopupMonitor.mjs:
@azure/msal-browser/dist/event/EventHandler.mjs:
@azure/msal-browser/dist/interaction_client/BaseInteractionClient.mjs:
@azure/msal-browser/dist/request/RequestHelpers.mjs:
@azure/msal-browser/dist/utils/PopupOriginCheck.mjs:
@azure/msal-browser/dist/interaction_client/StandardInteractionClient.mjs:
@azure/msal-browser/dist/utils/BrowserDetection.mjs:
@azure/msal-browser/dist/popup_relay/constants.mjs:
@azure/msal-browser/dist/popup_relay/relayClient.mjs:
@azure/msal-browser/dist/utils/BrowserProtocolUtils.mjs:
@azure/msal-browser/dist/response/ResponseHandler.mjs:
@azure/msal-browser/dist/interaction_handler/InteractionHandler.mjs:
@azure/msal-browser/dist/broker/nativeBroker/PlatformAuthRequest.mjs:
@azure/msal-browser/dist/error/NativeAuthErrorCodes.mjs:
@azure/msal-browser/dist/broker/nativeBroker/NativeStatusCodes.mjs:
@azure/msal-browser/dist/error/NativeAuthError.mjs:
@azure/msal-browser/dist/interaction_client/SilentCacheClient.mjs:
@azure/msal-browser/dist/interaction_client/PlatformAuthInteractionClient.mjs:
@azure/msal-browser/dist/protocol/Authorize.mjs:
@azure/msal-browser/dist/crypto/PkceGenerator.mjs:
@azure/msal-browser/dist/navigation/NavigationClient.mjs:
@azure/msal-browser/dist/network/FetchClient.mjs:
@azure/msal-browser/dist/config/Configuration.mjs:
@azure/msal-browser/dist/broker/nativeBroker/PlatformAuthExtensionHandler.mjs:
@azure/msal-browser/dist/broker/nativeBroker/PlatformAuthDOMHandler.mjs:
@azure/msal-browser/dist/broker/nativeBroker/PlatformAuthProvider.mjs:
@azure/msal-browser/dist/interaction_client/PopupClient.mjs:
@azure/msal-browser/dist/interaction_client/RedirectClient.mjs:
@azure/msal-browser/dist/interaction_handler/SilentHandler.mjs:
@azure/msal-browser/dist/interaction_client/SilentIframeClient.mjs:
@azure/msal-browser/dist/interaction_client/SilentRefreshClient.mjs:
@azure/msal-browser/dist/interaction_client/HybridSpaAuthorizationCodeClient.mjs:
@azure/msal-browser/dist/interaction_client/SilentAuthCodeClient.mjs:
@azure/msal-browser/dist/utils/MsalFrameStatsUtils.mjs:
@azure/msal-browser/dist/request/SilentRequestHelpers.mjs:
@azure/msal-browser/dist/controllers/StandardController.mjs:
@azure/msal-browser/dist/operatingcontext/BaseOperatingContext.mjs:
@azure/msal-browser/dist/operatingcontext/StandardOperatingContext.mjs:
@azure/msal-browser/dist/naa/BridgeError.mjs:
@azure/msal-browser/dist/naa/BridgeStatusCode.mjs:
@azure/msal-browser/dist/webBrokerBridge/WebBrokerBridgeError.mjs:
@azure/msal-browser/dist/webBrokerBridge/WebBrokerBridgeErrorMap.mjs:
@azure/msal-browser/dist/naa/mapping/NestedAppAuthAdapter.mjs:
@azure/msal-browser/dist/error/NestedAppAuthError.mjs:
@azure/msal-browser/dist/controllers/NestedAppAuthController.mjs:
@azure/msal-browser/dist/webBrokerBridge/PendingRequestRegistry.mjs:
@azure/msal-browser/dist/naa/BridgeProxy.mjs:
@azure/msal-browser/dist/operatingcontext/NestedAppOperatingContext.mjs:
@azure/msal-browser/dist/utils/IframeMonitor.mjs:
@azure/msal-browser/dist/app/PublicClientApplication.mjs:
@azure/msal-browser/dist/index.mjs:
  (*! @azure/msal-browser v5.32.0 2026-12-18 *)
*/
