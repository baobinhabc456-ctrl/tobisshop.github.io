(function () {
  'use strict';
  function init(root) {
    var tabs = root.querySelector('[data-tobi-tabs]');
    if (!tabs || root.classList.contains('th-enhanced')) return;
    var buttons = Array.from(tabs.querySelectorAll('[data-tobi-tab]'));
    var panels = Array.from(root.querySelectorAll('[data-tobi-panel]'));
    function activate(button, focus) {
      buttons.forEach(function (item) {
        var selected = item === button;
        item.setAttribute('aria-selected', String(selected));
        item.tabIndex = selected ? 0 : -1;
      });
      panels.forEach(function (panel) {
        panel.hidden = panel.dataset.tobiPanel !== button.dataset.tobiTab;
      });
      if (focus) button.focus();
    }
    tabs.setAttribute('role', 'tablist');
    buttons.forEach(function (button, index) {
      var panel = panels.find(function (item) { return item.dataset.tobiPanel === button.dataset.tobiTab; });
      if (!panel) return;
      button.setAttribute('role', 'tab');
      button.setAttribute('aria-controls', panel.id);
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', button.id);
      button.addEventListener('click', function () { activate(button, false); });
      button.addEventListener('keydown', function (event) {
        var next;
        if (event.key === 'ArrowRight') next = (index + 1) % buttons.length;
        if (event.key === 'ArrowLeft') next = (index - 1 + buttons.length) % buttons.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = buttons.length - 1;
        if (typeof next === 'number') {
          event.preventDefault();
          activate(buttons[next], true);
        }
      });
    });
    root.classList.add('th-enhanced');
    tabs.hidden = false;
    activate(buttons[0], false);
  }
  function boot() { document.querySelectorAll('[data-tobi-home]').forEach(init); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
