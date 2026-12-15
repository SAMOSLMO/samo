/* All visitors use the same release instant: Dec 25, 2026, 00:00 KST. */
(function () {
  'use strict';
  var releaseAt = Date.parse('2026-12-25T00:00:00+09:00');
  var downloadUrl = 'https://github.com/SAMOSLMO/samo/releases/latest/download/SAMO.zip';
  var buttons = document.querySelectorAll('[data-download]');
  var countdowns = document.querySelectorAll('[data-countdown]');
  var statuses = document.querySelectorAll('[data-release-status]');
  var opened = false;
  function pad(value) { return String(value).padStart(2, '0'); }
  function update() {
    var remaining = Math.max(0, Math.ceil((releaseAt - Date.now()) / 1000));
    if (remaining === 0) {
      if (!opened) {
        opened = true;
        countdowns.forEach(function (el) { el.hidden = true; });
        document.querySelectorAll('[data-release-date]').forEach(function (el) { el.hidden = true; });
        var heading = document.querySelector('[data-release-heading]');
        if (heading) heading.textContent = '그러면 지금 당장 공략을 하러 떠나볼까요?';
        buttons.forEach(function (button, index) {
          button.href = downloadUrl;
          button.removeAttribute('aria-disabled');
          button.removeAttribute('tabindex');
          button.querySelector('[data-download-label]').textContent = index === 0 ? 'DOWNLOAD' : 'SAMO.zip 다운로드';
        });
        statuses.forEach(function (el) { el.textContent = '지금 다운로드할 수 있어요.'; });
      }
      return;
    }
    var values = {
      days: Math.floor(remaining / 86400),
      hours: Math.floor(remaining / 3600) % 24,
      minutes: Math.floor(remaining / 60) % 60,
      seconds: remaining % 60
    };
    countdowns.forEach(function (el) {
      Object.keys(values).forEach(function (key) {
        el.querySelector('[data-' + key + ']').textContent = pad(values[key]);
      });
    });
    statuses.forEach(function (el) { el.textContent = '공개 시간이 되면 다운로드할 수 있어요.'; });
  }
  buttons.forEach(function (button) {
    button.addEventListener('click', function (event) {
      if (Date.now() < releaseAt) event.preventDefault();
      else update();
    });
  });
  update();
  setInterval(update, 1000);
  document.addEventListener('visibilitychange', update);
  window.addEventListener('pageshow', update);
})();

