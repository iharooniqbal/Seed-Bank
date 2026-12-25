document.addEventListener('DOMContentLoaded', () => {
  SB.router.register('dashboard', el => SB.modules.dashboard.render(el));
  SB.router.register('items', el => SB.modules.items.render(el));
  SB.router.register('logs', el => SB.modules.logs.render(el));
  SB.router.register('settings', el => SB.modules.settings.render(el));
  SB.app.init();
});
