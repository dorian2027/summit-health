// Error alerts (Sentry). Does nothing until NEXT_PUBLIC_SENTRY_DSN is set in Vercel.
// Loads separately so it never slows the page, and sends no form data or addresses' query strings.
const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

if (dsn) {
  const early: unknown[] = [];
  const keep = (e: ErrorEvent) => early.push(e.error);
  window.addEventListener("error", keep);

  import("@sentry/browser")
    .then((Sentry) => {
      const clean = (url?: string) => url?.split("?")[0];
      Sentry.init({
        dsn,
        environment: location.hostname.endsWith("summit-health.co.uk") ? "production" : "preview",
        allowUrls: [location.origin], // this site's code only, not GoHighlevel or browser extensions
        // Sentry collects these by default; a health site shouldn't
        dataCollection: { userInfo: false, cookies: false, httpHeaders: false, httpBodies: [], urlQueryParams: false },
        beforeBreadcrumb: (b) => (b.category === "ui.click" || b.category === "ui.input" ? null : b),
        beforeSend(event) {
          if (event.request) {
            event.request.url = clean(event.request.url);
            delete event.request.query_string;
            if (event.request.headers) delete event.request.headers.Referer;
          }
          event.breadcrumbs?.forEach((b) => {
            for (const key of ["url", "from", "to"]) if (b.data?.[key]) b.data[key] = clean(String(b.data[key]));
          });
          return event;
        },
      });
      early.forEach((error) => Sentry.captureException(error));
    })
    .catch(() => {})
    .finally(() => window.removeEventListener("error", keep));
}
