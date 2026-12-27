import ImageKit from '@imagekit/nodejs';
import { config } from '../config/config.js';

const client = new ImageKit({
  privateKey: config.IMAGEKIT_PRIVATEKEY, // This is the default and can be omitted
});

export async function uploadImg({buffer,fileName,folder = "libax"}){
 const result =   await client.files.upload({
  file: await ImageKit.toFile(buffer),
  fileName,
  folder
})
return result
}