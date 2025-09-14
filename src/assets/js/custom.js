$(function () {
  $('[data-toggle="tooltip"]').tooltip()
})




$('.toggle-nav-left').on('click', function() {
  $(this).toggleClass('active-bg');
  $('#vd-menu-left').animate({width: 'toggle'}, 200);
});


$('.toggle-nav-right').on('click', function() {
  $(this).toggleClass('active');
  $('#vd-nav-right').animate({width: 'toggle'}, 200);
});
