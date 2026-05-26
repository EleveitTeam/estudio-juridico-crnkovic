export const BASE_DOMAIN = "https://www.estudiojuridicocrnkovic.com.ar";
export const SITE_HOST = "www.estudiojuridicocrnkovic.com.ar";

export const absoluteUrl = (path = "/") =>
  new URL(path, `${BASE_DOMAIN}/`).toString();
