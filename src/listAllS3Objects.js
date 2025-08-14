import {
    S3Client,
    S3ServiceException,
    // This command supersedes the ListObjectsCommand and is the recommended way to list objects.
    paginateListObjectsV2,
} from "@aws-sdk/client-s3";

/**
 * Log all of the object keys in a bucket.
 * @param {{ bucketName: string, pageSize: string }}
 */
export const main = async ({ bucketName, pageSize = 100, userId }: { bucketName: string, pageSize?: string, userId: string; }) => {
    const client = new S3Client({});
    /** @type {string[][]} */
    const objects = [];
    try {
        const paginator = paginateListObjectsV2(
            { client, /* Max items per page */ pageSize: Number.parseInt(pageSize) },
            { Bucket: bucketName, Prefix: `users_${userId}` },
        );

        for await (const page of paginator) {
            objects.push(page.Contents.map((o) => o.Key));
        }
        // console.log("objects type  : ", typeof objects);

        objects.forEach((objectList, pageNum) => {
            console.log(
                `Page ${pageNum + 1}\n------\n${objectList.map((o) => `• ${o}`).join("\n")}\n`,
            );
        });
        // console.log("length of response : ", objects.length);
    } catch (caught) {
        if (
            caught instanceof S3ServiceException &&
            caught.name === "NoSuchBucket"
        ) {
            console.error(
                `Error from S3 while listing objects for "${bucketName}". The bucket doesn't exist.`,
            );
        } else if (caught instanceof S3ServiceException) {
            console.error(
                `Error from S3 while listing objects for "${bucketName}".  ${caught.name}: ${caught.message}`,
            );
        } else {
            throw caught;
        }
    }
};


main({ bucketName: "kovon-public-dev", pageSize: "100" });
