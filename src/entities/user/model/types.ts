export type UserRole = 'User' | 'Admin'

export type User = {
  name: string
  username: string
  telegramId: string
  role: UserRole
}
