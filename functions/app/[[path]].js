// Opens the Brimwise web app for any address under /app, such as /app/pay or
// /app/add-expense?say=..., which are pages of the app rather than files. The app's own files
// (scripts, icon) are served directly; _routes.json lists them.
export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  url.pathname = '/app/';
  url.search = '';
  return env.ASSETS.fetch(new Request(url, { method: 'GET', headers: request.headers }));
}
