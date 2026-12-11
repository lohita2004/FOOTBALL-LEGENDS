
const { S3Client } = require("@aws-sdk/client-s3");
require("dotenv").config();

const s3 = new S3Client({
  region: process.env.ap-south-1,
  credentials: {
    accessKeyId: process.env.AKIAVSQ3UIH4FGXA5FRK,
    secretAccessKey: process.env.Ps73l8b7Taib16SawRBmh7ZsKY/I4x1bWIRkdkWw,
  },
});

module.exports = s3;
