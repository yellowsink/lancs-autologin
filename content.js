import { TOTP } from "totp-generator";

const USERNAME = "USERNAME HERE",
	PASSWORD = "PASSWORD HERE",
	TOTP_SECRET = "TOTP SECRET HERE";

async function waitFor(selector) {
	let result;

	while (!(result = document.querySelector(selector)))
		await new Promise(res => setTimeout(res, 100));

	return result;
}

async function doAutoFill() {
	const inputBox = await waitFor(".inputfield > input");

	// this is #xsubmit for username, #submit for password so idk whats up w that
	const submit = await waitFor("input[type=submit]");

	switch (inputBox.id) {
		case "username":
			inputBox.value = USERNAME;
			break;

		case "password":
			inputBox.value = PASSWORD;
			break;

		case "otp":
			inputBox.value = TOTP.generate(TOTP_SECRET).otp;
			break;

		default:
			alert("found an input box on WebLogin but did not recognise the id: " + JSON.stringify(inputBox.id));
			return;
	}

	submit.click();
}

doAutoFill();
