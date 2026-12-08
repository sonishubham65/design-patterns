interface iFileUpload {
  uploadPath(): string;
  upload(path: string, file: any): string;
}
class AWSFileUpload implements iFileUpload {
  uploadPath(): string {
    return "upload-path";
  }
  upload(path: string, file: any): string {
    return "upload-success";
  }
}
class GCPFileUpload implements iFileUpload {
  uploadPath(): string {
    return "upload-path";
  }
  upload(path: string, file: any): string {
    return "upload-success";
  }
}
class AzureFileUpload implements iFileUpload {
  uploadPath(): string {
    return "upload-path";
  }
  upload(path: string, file: any): string {
    return "upload-success";
  }
}

class FileUpload {
  fileUpload: iFileUpload;
  constructor(fileUpload: iFileUpload) {
    this.fileUpload = fileUpload;
  }
  upload(file: any) {
    const path = this.fileUpload.uploadPath();
    return this.fileUpload.upload(path, file);
  }
}

const aws = new AWSFileUpload();
const fileUpload = new FileUpload(aws);
console.log(fileUpload.upload("file"));
