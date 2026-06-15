// MOCK generated api (public demo — no backend). api.x.y → a ref carrying "x.y".
const makeRef = (path) =>
  new Proxy(() => {}, {
    get(_t, prop) {
      if (prop === "__name") return path;
      if (typeof prop === "symbol") return undefined;
      return makeRef(path ? `${path}.${String(prop)}` : String(prop));
    },
  });
export const api = makeRef("");
export const internal = makeRef("");
