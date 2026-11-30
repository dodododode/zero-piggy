// 기기 안에만 저장해요. 토스 앱 안에서는 앱인토스 Storage를, 그 밖(개발용 브라우저)에서는 localStorage를 써요.
import { Storage } from '@apps-in-toss/web-framework'

export async function loadText(key: string): Promise<string | null> {
  try {
    return await Storage.getItem(key)
  } catch {
    return window.localStorage.getItem(key)
  }
}

export async function saveText(key: string, value: string): Promise<void> {
  try {
    await Storage.setItem(key, value)
  } catch {
    window.localStorage.setItem(key, value)
  }
}
