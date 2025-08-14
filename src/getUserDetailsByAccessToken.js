import {
    CognitoIdentityProviderClient,
    GetUserCommand
} from "@aws-sdk/client-cognito-identity-provider";

const client = new CognitoIdentityProviderClient({ region: "ap-south-1" });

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


await getCurrentUser("eyJraWQiOiJmekFOWncrQVlSOHh6V2U2MjRwWnRNWnNpenZGelNIUVAwdEVZc3dlOFhBPSIsImFsZyI6IlJTMjU2In0.eyJzdWIiOiI3MTUzZmRmYS0yMGIxLTcwMmMtNzVlOC03NDgxNWYzMDc5NzIiLCJpc3MiOiJodHRwczpcL1wvY29nbml0by1pZHAuYXAtc291dGgtMS5hbWF6b25hd3MuY29tXC9hcC1zb3V0aC0xX2hqV01ncHNKSSIsImNsaWVudF9pZCI6IjU5OWV2NXE1Y25sY3YxZGNyaXZodjZrNGk1Iiwib3JpZ2luX2p0aSI6IjdkM2ZmMzcxLWU0ZjMtNGNhMC05MDBiLTVjOThiYWRjZDBjNyIsImV2ZW50X2lkIjoiMGY0ZThkODktMTIwZC00OGU1LWJiODMtZjIwOTdiNDNjYjVmIiwidG9rZW5fdXNlIjoiYWNjZXNzIiwic2NvcGUiOiJhd3MuY29nbml0by5zaWduaW4udXNlci5hZG1pbiIsImF1dGhfdGltZSI6MTc1NTE2ODE4OCwiZXhwIjoxNzU1MTcxNzg4LCJpYXQiOjE3NTUxNjgxODgsImp0aSI6IjM5M2M3MmUwLTQwZmEtNGI2MC05ZjZjLWM0NGIzODUwNjM3OSIsInVzZXJuYW1lIjoiNzE1M2ZkZmEtMjBiMS03MDJjLTc1ZTgtNzQ4MTVmMzA3OTcyIn0.rsUSmgqif69JI8K3HD6oWajcX2wT4hQ5FI87CfYfLeVeieapksosrLIGFUmibB3h56_huuKolpCbUY1f8QI6KPgxSx9E0iegHjSC4iSsVKmx1U011wR-yctJfcdqldbRnZez7cmtU9wDdrONKPU-U7T6Yvyk_kdYMTvVRYyZFPRbf_62pBOaXjPqoZ8dxFkBGiDyH6CJh4zXeynzuA7rLVQsCY8-ITDiYnKbRHavkzThsrc8aRuBEI-6HlaJxnv7UzoTkIBPsGd_7wAbiikQoiFBh_UurlYmFmay_z1KVpP301sttyngmyHBCHI0JjYNXd-ypLhR0SNSmJQJ_RwSMA");