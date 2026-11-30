// 기기 안에만 저장해요. 토스 앱 안에서는 앱인토스 Storage를, 그 밖(개발용 브라우저)에서는 localStorage를 써요.
import { Storage } from '@apps-in-toss/web-framework'

const memory = new Map<string, string>()

function fallbackGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return memory.get(key) ?? null
  }
}

function fallbackSet(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    memory.set(key, value)
  }
}

export async function loadText(key: string): Promise<string | null> {
  try {
    return await Storage.getItem(key)
  } catch {
    return fallbackGet(key)
  }
}

export async function saveText(key: string, value: string): Promise<void> {
  try {
    await Storage.setItem(key, value)
  } catch {
    fallbackSet(key, value)
  }
}
