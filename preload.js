const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('aiSignalBot', {
  appName: 'AI SIGNAL BOT',
  version: '1.0.0'
});
