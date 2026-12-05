// Cầu nối an toàn giữa trang HTML và tiến trình chính (lưu dữ liệu ra tệp trên máy).
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('snkDesktop', {
  isDesktop: true,
  loadAll: () => ipcRenderer.sendSync('snk:loadAll'),        // đọc toàn bộ dữ liệu đã lưu (đồng bộ, trước khi ứng dụng chạy)
  set: (k, v) => ipcRenderer.send('snk:set', k, v),
  remove: (k) => ipcRenderer.send('snk:remove', k),
  clear: () => ipcRenderer.send('snk:clear'),
  sync: (obj) => ipcRenderer.send('snk:sync', obj),          // đối chiếu toàn bộ localStorage
  info: () => ipcRenderer.sendSync('snk:info')
});
