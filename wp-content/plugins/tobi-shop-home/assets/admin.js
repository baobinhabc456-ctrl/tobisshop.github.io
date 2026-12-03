(function ($) {
  'use strict';
  $(function () {
    var picker;
    $('#th-choose-banner').on('click', function () {
      if (!window.wp || !wp.media) return;
      if (!picker) {
        picker = wp.media({title: 'Chọn banner TOBI’s SHOP', button: {text: 'Dùng ảnh này'}, library: {type: 'image'}, multiple: false});
        picker.on('select', function () {
          var attachment = picker.state().get('selection').first().toJSON();
          $('#th-banner-id').val(attachment.id);
          $('#th-banner-preview').empty().append($('<img>', {src: attachment.url, alt: attachment.alt || 'Banner TOBI', css: {width: '100%', height: 'auto'}}));
        });
      }
      picker.open();
    });
    $('#th-reset-banner').on('click', function () {
      $('#th-banner-id').val('0');
      $('#th-banner-preview').empty().append($('<p>').text('Sẽ dùng banner mặc định sau khi anh bấm Lưu Trang chủ TOBI.'));
    });
  });
})(jQuery);
