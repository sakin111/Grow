import { beforeEach, describe, expect, it, vi } from 'vitest'
import { userApi } from '@/lib/apiService'
import { uploadImageToCloudinary } from '@/lib/uploadToCloudinary'
import { updateCurrentUserProfile } from '@/lib/updateCurrentUserProfile'

vi.mock('@/lib/apiService', () => ({
  userApi: {
    updateCurrentUser: vi.fn(),
  },
}))

vi.mock('@/lib/uploadToCloudinary', () => ({
  uploadImageToCloudinary: vi.fn(),
}))

describe('updateCurrentUserProfile', () => {
  beforeEach(() => {
    vi.mocked(userApi.updateCurrentUser).mockReset()
    vi.mocked(uploadImageToCloudinary).mockReset()
  })

  it('uploads the image and sends its URL in the profile update', async () => {
    const file = new File(['image'], 'avatar.png', { type: 'image/png' })
    const config = { timeout: 60_000 }
    vi.mocked(uploadImageToCloudinary).mockResolvedValue('https://images.example/avatar.png')
    vi.mocked(userApi.updateCurrentUser).mockResolvedValue({ data: {} } as never)

    await updateCurrentUserProfile({ name: 'Taylor' }, file, config)

    expect(uploadImageToCloudinary).toHaveBeenCalledWith(file)
    expect(userApi.updateCurrentUser).toHaveBeenCalledWith(
      { name: 'Taylor', picture: 'https://images.example/avatar.png' },
      config,
    )
  })

  it('updates profile fields without uploading when no image is selected', async () => {
    vi.mocked(userApi.updateCurrentUser).mockResolvedValue({ data: {} } as never)

    await updateCurrentUserProfile({ name: 'Taylor' })

    expect(uploadImageToCloudinary).not.toHaveBeenCalled()
    expect(userApi.updateCurrentUser).toHaveBeenCalledWith({ name: 'Taylor' }, undefined)
  })
})
