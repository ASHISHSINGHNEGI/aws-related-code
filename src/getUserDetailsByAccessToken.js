import {
    CognitoIdentityProviderClient,
    GetUserCommand
} from "@aws-sdk/client-cognito-identity-provider";
const region = process.env.REGION;
if (!region) {
    throw new Error("Region not accessible");

}

const client = new CognitoIdentityProviderClient({ region });

async function getCurrentUser(accessToken) {
    const res = await client.send(
        new GetUserCommand({
            AccessToken: accessToken
        })
    );
    const userRoleDetails = res.UserAttributes.find((item) => item.Name === "custom:role");
    const userRole = userRoleDetails.Value;
    console.log(`welcome ${userRole}`);
}

const accessToken = process.env.ACCESS_TOKEN;
if (!accessToken) {
    throw new Error("Access token not accessible");
}

try {

    await getCurrentUser(accessToken);
} catch (error) {
    console.log(error);
}