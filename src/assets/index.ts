export const publicAsset = (relativePath: string) =>
  relativePath.startsWith('/') ? relativePath : `/${relativePath}`;

export const assets = {
  logoMark: publicAsset('logo-mark.svg')
};
