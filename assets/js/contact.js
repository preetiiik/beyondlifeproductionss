(function () {
  'use strict';
  var form = document.getElementById('contact-form');
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    var data = new FormData(form);
    var body = [
      'First name: ' + data.get('firstName'),
      'Last name: ' + data.get('lastName'),
      'Phone: ' + data.get('phone'),
      'Email: ' + data.get('email'),
      'Estimated guest count: ' + data.get('guests'),
      'Event date: ' + data.get('date'),
      'Venue: ' + data.get('venue'),
      'Event details: ' + data.get('details')
    ].join('\n');
    window.location.href = 'mailto:hello@beyondlifeproductions.com?subject=' + encodeURIComponent('Event enquiry') + '&body=' + encodeURIComponent(body);
  });
})();
