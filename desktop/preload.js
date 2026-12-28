// Cầu nối an toàn giữa trang HTML và tiến trình chính (lưu dữ liệu ra tệp trên máy).
const { contextBridge, ipcRenderer } = require('electron');

let gen = 0;   // lượt dữ liệu trang này đã đọc; gửi kèm mỗi lệnh ghi

contextBridge.exposeInMainWorld('snkDesktop', {
  isDesktop: true,
  loadAll: () => { const r = ipcRenderer.sendSync('snk:loadAll'); gen = r.gen; return r.data; },        // đọc toàn bộ dữ liệu đã lưu (đồng bộ, trước khi ứng dụng chạy)
  set: (k, v) => ipcRenderer.send('snk:set', gen, k, v),
  remove: (k) => ipcRenderer.send('snk:remove', gen, k),
  clear: () => ipcRenderer.send('snk:clear', gen),
  sync: (obj) => ipcRenderer.send('snk:sync', gen, obj),          // đối chiếu toàn bộ localStorage
  img: {                                                       // ảnh đại diện, ảnh căn cước (tệp DuLieu\\Anh)
    keys: () => ipcRenderer.invoke('snk:imgKeys'),
    get: (key) => ipcRenderer.invoke('snk:imgGet', key),
    set: (key, v) => ipcRenderer.invoke('snk:imgSet', key, v),
    del: (key) => ipcRenderer.invoke('snk:imgDel', key)
  },
  snap: () => ipcRenderer.invoke('snk:snap'),                   // giữ một bản trước khi thay toàn bộ sổ
  restore: () => ipcRenderer.invoke('snk:restore'),            // lấy lại bản máy tự lưu hằng ngày
  pdf: (html, ngang, ten) => ipcRenderer.invoke('snk:pdf', html, ngang, ten),
  info: () => ipcRenderer.sendSync('snk:info')
});
