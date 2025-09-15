let logoutTimerId = null;
let warningTimerId = null;

/**
 * delay – час життя access токена (мс)
 * warningOffset – за скільки до закінчення показати попередження (мс)
 */
export const startLogoutTimer = (
  dispatch,
  { onLogout, onWarning },
  delay = 30 * 60_000,
  warningOffset = 3 * 60_000
) => {
  clearLogoutTimer();

  logoutTimerId = setTimeout(() => {
    dispatch(onLogout());
  }, delay);

  warningTimerId = setTimeout(() => {
    if (typeof onWarning === "function") dispatch(onWarning());
  }, delay - warningOffset);
};

export const clearLogoutTimer = () => {
  if (logoutTimerId) clearTimeout(logoutTimerId);
  if (warningTimerId) clearTimeout(warningTimerId);
  logoutTimerId = null;
  warningTimerId = null;
};
