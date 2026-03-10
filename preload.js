const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('unzipper', {
  selectDir: (which) => ipcRenderer.invoke('select-dir', which),
  startUnzip: (sourceDir, destDir) => ipcRenderer.invoke('start-unzip', sourceDir, destDir),
  closeProgress: () => ipcRenderer.invoke('close-progress'),
  onProgress: (cb) => {
    ipcRenderer.on('unzip-progress', (_, data) => cb(data));
  },
  onComplete: (cb) => {
    ipcRenderer.on('unzip-complete', (_, data) => cb(data));
  },
  onError: (cb) => {
    ipcRenderer.on('unzip-error', (_, message) => cb(message));
  },
});
