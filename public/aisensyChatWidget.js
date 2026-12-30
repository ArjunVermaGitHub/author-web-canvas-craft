// Temporary switch for the AiSensy auto-open WhatsApp chat prompt.
// The tracking snippet in index.html stays on. Set ENABLED to true to show the prompt again.
(function () {
  var ENABLED = false;
  window.AISENSY_CHAT_WIDGET_ENABLED = ENABLED;
  if (ENABLED) return;

  var IDS = ['aisensy-wa-widget', 'df-script', 'df-btn-cont', 'df-style'];

  function scrub() {
    for (var i = 0; i < IDS.length; i++) {
      var node = document.getElementById(IDS[i]);
      if (node) node.remove();
    }
    var extras = document.querySelectorAll('.df-btn, .df-content-window, .df-btn-cont');
    for (var j = 0; j < extras.length; j++) extras[j].remove();
  }

  if (typeof MutationObserver === 'function') {
    new MutationObserver(scrub).observe(document.documentElement, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scrub);
  scrub();
})();
