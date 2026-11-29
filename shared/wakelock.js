/* Keep the screen on while a child is playing (Momo and Brain Island). When the screen dims and locks mid-game, young children
   often tap the lock screen's emergency-call button while trying to get back in. keepAwake(true) asks the browser for a screen
   wake lock (Screen Wake Lock API: Chrome/Edge, Safari 16.4+); keepAwake(false) lets the screen sleep normally again.
   The browser drops the lock when the page is hidden, so it is asked for again when the page comes back.
   Devices without the API just behave as before. */
(function () {
  let want = false, lock = null, asking = false;
  async function get() {
    if (!want || lock || asking || document.visibilityState !== 'visible' || !('wakeLock' in navigator)) return;
    asking = true;
    try { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); if (!want) drop(); }
    catch (e) { lock = null; } finally { asking = false; }
  }
  function drop() { const l = lock; lock = null; if (l) l.release().catch(() => {}); }
  window.keepAwake = function (on) { want = !!on; if (want) get(); else drop(); };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') get(); });
})();
