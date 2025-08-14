import { S3Client, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const getPresignedDownloadUrl = async ({ bucket, key, region }) => {
    const client = new S3Client({ region });

    const command = new GetObjectCommand({
        Bucket: bucket,
        Key: key,
    });

    const url = await getSignedUrl(client, command, { expiresIn: 3600 }); // expires in 1 hour
    return url;
};

(async () => {
    const url = await getPresignedDownloadUrl({
        bucket: "kovon-public-dev",
        key: "proofOfIdentity/pan/frontsideDoc/docType",
        region: "ap-south-1",
    });

    console.log("Download URL:", url);
})();
