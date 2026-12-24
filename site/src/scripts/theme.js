// Before the page is drawn: the visitor's own theme (components/light-bulb.astro saves it), or else the device's. `js`
// tells the styles that scripts work, so that nothing waits for them where they do not. A file of its own in <head>, not
// a module, since it must run first.
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var saved = localStorage.getItem('theme');
  var dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.classList.toggle('dark', dark);
})();
