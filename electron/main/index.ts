import { app, BrowserWindow, dialog, ipcMain } from 'electron'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { join, dirname } from 'node:path'
import { desktopChannels, type AppInfo } from '../shared/desktop-api'

// #region 窗口与页面边界
const currentDirectory = dirname(fileURLToPath(import.meta.url))
const rendererFile = join(currentDirectory, '../renderer/index.html')
const rendererUrl = process.env.ELECTRON_RENDERER_URL ?? pathToFileURL(rendererFile).href

function isAppUrl(url: string): boolean {
  const target = new URL(url)
  const expected = new URL(rendererUrl)
  target.hash = ''
  expected.hash = ''
  return target.href === expected.href
}

async function createWindow(): Promise<void> {
  const window = new BrowserWindow({
    title: '前端工具箱',
    width: 1440,
    height: 960,
    minWidth: 960,
    minHeight: 640,
    show: false,
    autoHideMenuBar: true,
    titleBarStyle: 'hidden',
    titleBarOverlay: {
      color: '#FFFFFF',
      symbolColor: '#69758A',
      height: 44
    },
    backgroundColor: '#F6F8FB',
    webPreferences: {
      preload: join(currentDirectory, '../preload/index.cjs'),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webviewTag: false
    }
  })

  window.once('ready-to-show', () => window.show())
  window.webContents.setWindowOpenHandler(() => ({ action: 'deny' }))
  window.webContents.on('will-navigate', (event, url) => {
    if (!isAppUrl(url)) event.preventDefault()
  })
  window.webContents.on('will-attach-webview', event => event.preventDefault())
  window.webContents.session.setPermissionRequestHandler((_contents, _permission, callback) => {
    callback(false)
  })
  window.webContents.session.setPermissionCheckHandler(() => false)

  if (process.env.ELECTRON_RENDERER_URL) {
    await window.loadURL(rendererUrl)
  } else {
    await window.loadFile(rendererFile)
  }
}
// #endregion

// #region 应用信息接口
function registerAppIpc(): void {
  ipcMain.handle(desktopChannels.getAppInfo, (event): AppInfo => {
    if (
      event.senderFrame !== event.sender.mainFrame ||
      !event.senderFrame ||
      !isAppUrl(event.senderFrame.url)
    ) {
      throw new Error('不允许的 IPC 调用来源')
    }

    return {
      name: '前端工具箱',
      version: app.getVersion(),
      electron: process.versions.electron,
      chrome: process.versions.chrome,
      node: process.versions.node,
      platform: process.platform
    }
  })
}
// #endregion

// #region 应用生命周期
function handleStartupError(error: unknown): void {
  dialog.showErrorBox('应用启动失败', error instanceof Error ? error.message : String(error))
  app.quit()
}

app
  .whenReady()
  .then(async () => {
    app.setAppUserModelId('com.frontendtoolbox.desktop')
    registerAppIpc()
    await createWindow()
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        void createWindow().catch(handleStartupError)
      }
    })
  })
  .catch(handleStartupError)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
// #endregion
