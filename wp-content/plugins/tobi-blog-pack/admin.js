(function () {
  'use strict';
  const button = document.getElementById('tbp-import');
  const status = document.getElementById('tbp-status');
  const progress = document.getElementById('tbp-progress');
  const results = document.getElementById('tbp-results');
  if (!button || typeof tobiBlogPack === 'undefined') return;
  button.addEventListener('click', async function () {
    button.disabled = true;
    progress.hidden = false;
    progress.value = 0;
    results.replaceChildren();
    let added = 0;
    let skipped = 0;
    try {
      for (let i = 0; i < tobiBlogPack.count; i++) {
        status.textContent = 'Đang xử lý bài ' + (i + 1) + '/' + tobiBlogPack.count + '…';
        const body = new FormData();
        body.set('action', 'tobi_blog_import_one');
        body.set('nonce', tobiBlogPack.nonce);
        body.set('offset', String(i));
        const response = await fetch(tobiBlogPack.url, {method: 'POST', credentials: 'same-origin', body});
        let payload;
        try { payload = await response.json(); }
        catch (error) { throw new Error('Máy chủ chưa trả kết quả. Bấm nhập lại để tiếp tục; nếu lỗi lặp lại, hãy kiểm tra giới hạn hosting.'); }
        if (!response.ok || !payload.success) {
          throw new Error(payload.data && payload.data.message ? payload.data.message : 'Chưa nhập được bài. Anh có thể thử lại.');
        }
        const item = payload.data;
        if (item.status === 'skipped') skipped++; else added++;
        const li = document.createElement('li');
        const link = document.createElement('a');
        link.href = item.edit_url;
        link.textContent = item.title;
        li.append(link, document.createTextNode(' — ' + item.message));
        results.append(li);
        progress.value = i + 1;
      }
      status.textContent = 'Hoàn tất: ' + added + ' bài đã nhập hoặc tiếp tục, ' + skipped + ' bài đã có được giữ nguyên. Anh có thể mở danh sách bài viết để duyệt và đăng.';
      button.textContent = 'Kiểm tra / nhập lại';
    } catch (error) {
      status.textContent = 'Tạm dừng: ' + error.message;
      button.textContent = 'Thử nhập / tiếp tục';
    } finally {
      button.disabled = false;
    }
  });
})();
