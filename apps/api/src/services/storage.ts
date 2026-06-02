export async function storeUpload(file: Express.Multer.File) {
  return {
    url: `memory://${file.originalname}`,
    provider: "development"
  };
}
