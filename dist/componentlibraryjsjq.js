(function () {
  'use strict';

  (function ($) {
    $.fn.myCarousel = function (options) {
      const settings = $.extend(
        {
          interval: 3000,
        },
        options
      );

      return this.each(function () {
        const $carousel = $(this);
        let index = 0;
        const $items = $carousel.find(".carousel-item");

        function showSlide(i) {
          $items.hide().eq(i).show();
        }

        showSlide(index);
        setInterval(() => {
          index = (index + 1) % $items.length;
          showSlide(index);
        }, settings.interval);
      });
    };
  })(jQuery);

})();
