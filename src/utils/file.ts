import fs from 'fs';
import path from 'path';

export const saveFile = (file, directory) => {
  const filePath = path.join(directory, file.name);
  return new Promise((resolve, reject) => {
    fs.writeFile(filePath, file.data, (err) => {
      if (err) {
        return reject(err);
      }
      resolve(filePath);
    });
  });
};

export const deleteFile = (filePath) => {
  return new Promise((resolve, reject) => {
    fs.unlink(filePath, (err) => {
      if (err) {
        return reject(err);
      }
      resolve();
    });
  });
};