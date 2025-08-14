import {
    CognitoIdentityProviderClient,
    AdminGetUserCommand
} from "@aws-sdk/client-cognito-identity-provider";

const client = new CognitoIdentityProviderClient({ region: "ap-south-1" });

async function getUserAttributes(username) {
    const res = await client.send(
        new AdminGetUserCommand({
            UserPoolId: "ap-south-1_hjWMgpsJI",
            Username: username
        })
    );

    console.log(res.UserAttributes);
}

getUserAttributes("ashishsinghnegi381@gmail.com");
