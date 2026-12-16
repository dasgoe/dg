/* DAS GOE — verbergt voorbije data en zet de eerstvolgende datum in de aankondigingsbalk. */
(function () {
  var now = new Date();
  var today = now.getFullYear() + '-' +
    String(now.getMonth() + 1).padStart(2, '0') + '-' +
    String(now.getDate()).padStart(2, '0');
  var all = [];
  document.querySelectorAll('.chips').forEach(function (ul) {
    ul.querySelectorAll('li[data-date]').forEach(function (li) {
      if (li.dataset.date < today) li.remove(); else all.push(li);
    });
    if (!ul.querySelector('li')) {
      var p = document.createElement('p');
      p.className = 'chips-empty';
      p.textContent = 'Bientôt de nouvelles dates.';
      ul.replaceWith(p);
    }
  });
  var announce = document.getElementById('announce');
  if (!announce) return;
  if (!all.length) { announce.remove(); return; }
  all.sort(function (a, b) { return a.dataset.date < b.dataset.date ? -1 : 1; });
  var first = all[0];
  var target = announce.querySelector('a');
  var text = document.getElementById('announce-text');
  var link = first.querySelector('a');
  if (target && link) target.href = link.href;
  if (text) text.textContent = first.dataset.short;
})();
