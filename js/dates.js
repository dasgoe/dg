/* DAS GOE — verbergt voorbije data en zet de eerstvolgende datum in de aankondigingsbalk. */
(function () {
  var list = document.getElementById('date-list');
  if (!list) return;
  var now = new Date();
  var today = now.getFullYear() + '-' +
    String(now.getMonth() + 1).padStart(2, '0') + '-' +
    String(now.getDate()).padStart(2, '0');
  list.querySelectorAll('li[data-date]').forEach(function (li) {
    if (li.dataset.date < today) li.remove();
  });
  var first = list.querySelector('li[data-date]');
  var announce = document.getElementById('announce');
  if (!first) {
    list.remove();
    if (announce) announce.remove();
    return;
  }
  if (announce) {
    var target = announce.querySelector('a');
    var text = document.getElementById('announce-text');
    var link = first.querySelector('a');
    if (target && link) target.href = link.href;
    if (text) text.textContent = first.dataset.short;
  }
})();
