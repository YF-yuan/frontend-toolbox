import { contextBridge, ipcRenderer } from 'electron'
import { desktopChannels, type DesktopApi } from '../shared/desktop-api'

// #region 受限桌面接口
const desktopApi: DesktopApi = {
  getAppInfo: () => ipcRenderer.invoke(desktopChannels.getAppInfo)
}

contextBridge.exposeInMainWorld('desktop', desktopApi)
// #endregion
