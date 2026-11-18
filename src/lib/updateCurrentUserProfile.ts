import type { AxiosRequestConfig } from 'axios'
import { userApi } from '@/lib/apiService'
import { uploadImageToCloudinary } from '@/lib/uploadToCloudinary'

interface UpdateCurrentUserProfilePayload {
  name?: string
}

interface UpdateCurrentUserProfileRequest extends UpdateCurrentUserProfilePayload {
  picture?: string
}

export async function updateCurrentUserProfile(
  payload: UpdateCurrentUserProfilePayload,
  pictureFile?: File,
  config?: AxiosRequestConfig,
) {
  const request: UpdateCurrentUserProfileRequest = { ...payload }

  if (pictureFile) {
    request.picture = await uploadImageToCloudinary(pictureFile)
  }

  return userApi.updateCurrentUser(request, config)
}
