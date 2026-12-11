export interface AppInfo {
  name: string
  version: string
  electron: string
  chrome: string
  node: string
  platform: string
}

export interface DesktopApi {
  getAppInfo: () => Promise<AppInfo>
}

export const desktopChannels = {
  getAppInfo: 'app:get-info'
} as const
