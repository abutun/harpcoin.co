/*==================================================================================
    Custom JS (Any custom js code you want to apply should be defined here).
====================================================================================*/


// Keep the legacy disclosure state and native keyboard button synchronized.
(function ($) {
  var button = $('#menu-button');
  var list = button.next('ul').attr('id', 'harp-navigation');
  button.attr('aria-controls', 'harp-navigation');
  function sync() { button.attr('aria-expanded', list.hasClass('open') ? 'true' : 'false'); }
  button.on('click', sync);
  $(window).on('resize', sync);
  $(document).on('keydown', function (event) {
    if (event.key === 'Escape' && list.hasClass('open') && button.is(':visible')) {
      button.trigger('click').focus();
    }
  });
  $(document).on('click', function (event) {
    if (button.is(':visible') && list.hasClass('open') && !$(event.target).closest('.header-menu').length) button.trigger('click');
  });
  sync();
})(jQuery);
