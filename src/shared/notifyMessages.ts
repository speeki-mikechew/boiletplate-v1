export const SUCCESS_MESSAGES = {};

export const ERROR_MESSAGES = {
    MAX_ALL_FILES_SIZES_UPLOAD: (fileSize: number) =>
        `The total size of the files you are trying to upload exceeds the maximum size of the request (${fileSize} MB).`,
    MAX_FILE_UPLOAD_SIZE: (fileSize: number, fileName: string) =>
        `The ${fileName} file you are trying to upload exceeds the maximum size for one file (${fileSize} Mb).`,
};

export const INFO_MESSAGES = {};
