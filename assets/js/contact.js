// Sends a message to the songbook's database, where only jam leaders can read it.
(function () {
  function $(id) { return document.getElementById(id); }
  var form = $('contact'), button = $('c-send'), status = $('c-status');
  form.hidden = false;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var item = {
      type: 'contact', title: 'Message from the website',
      name: $('c-name').value.trim(), email: $('c-email').value.trim(),
      message: $('c-message').value.trim(), at: { '.sv': 'timestamp' }
    };
    if (!item.name || !item.email || !item.message) { status.textContent = 'Please fill in all three boxes.'; return; }
    button.disabled = true;
    status.textContent = 'Sending…';
    var x = new XMLHttpRequest();
    x.open('POST', 'https://stretford-uke-songbook-default-rtdb.europe-west1.firebasedatabase.app/feedback.json');
    x.timeout = 10000;
    x.onreadystatechange = function () {
      if (x.readyState !== 4) return;
      button.disabled = false;
      if (x.status !== 200) { status.textContent = 'Not sent. Please try again, or message us on Facebook.'; return; }
      form.hidden = true;
      $('c-sent').hidden = false;
    };
    x.send(JSON.stringify(item));
  });
})();
