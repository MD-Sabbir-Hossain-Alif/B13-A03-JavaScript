//* Problem - 2 Solution:
//  TODO: OTP Validation for Zapshift

function validOtp(otp) {
    if (typeof otp === "string") {
        if (otp.length === 8 && otp.startsWith("ph-")) {
            return true;
        }
        return false;
    }
    return "Invalid";
}
