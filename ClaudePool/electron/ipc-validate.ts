export function validatePort(port: unknown): number {
  if (typeof port !== 'number' || !Number.isInteger(port) || port < 1024 || port > 65535) {
    throw new Error('Invalid payload: port')
  }
  return port
}

export function validateId(id: unknown): string {
  if (typeof id !== 'string' || !/^[A-Za-z0-9_-]{1,128}$/.test(id)) {
    throw new Error('Invalid payload: id')
  }
  return id
}

export function validateText(text: unknown): string {
  if (typeof text !== 'string') {
    throw new Error('Invalid payload: text')
  }
  const trimmed = text.trim()
  if (trimmed.length === 0 || trimmed.length > 20000) {
    throw new Error('Invalid payload: text length')
  }
  return text
}

export function validateProfileId(profileId: unknown): string {
  if (typeof profileId !== 'string' || !/^[A-Za-z0-9_-]{1,40}$/.test(profileId)) {
    throw new Error('Invalid payload: profileId')
  }
  return profileId
}

export function validateState(state: unknown): any {
  if (!state || typeof state !== 'object') {
    throw new Error('Invalid payload: state')
  }
  const serialized = JSON.stringify(state)
  if (serialized.length > 5 * 1024 * 1024) {
    throw new Error('Invalid payload: state size exceeds 5MB')
  }
  return state
}
