// export interface IRegisterDeviceBody {
//   uuid: string;
//   platform: string;
//   ip: string;
//   name?: string;
//   versionName?: string;
//   systemVersion?: string;
//   buildNumber?: string;
//   setting?: {
//     geolocation: boolean;
//     darkMode: boolean;
//     time24: boolean;
//     language: string;
//   };
// }

// todo get this from one-app-api
export interface OutputPublicRegisterCreate {
  accessToken: string; // containes uuid and follwing as empty array
  refreshToken: string; // contains uuid and expires after 7 days
}

export interface ISignupPayload {
  name: string;
  email: string;
  password: string;
}
