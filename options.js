async function saveOptions(e) {
	e.preventDefault();

	await browser.storage.sync.set({
		uname: document.querySelector("#uname").value,
		pass: document.querySelector("#pass").value,
		totp: document.querySelector("#totp").value,
	});
}

async function restoreOptions() {
	let res = await browser.storage.sync.get(["uname", "pass", "totp"]);

	document.querySelector("#uname").value = res.uname;
	document.querySelector("#pass").value = res.pass;
	document.querySelector("#totp").value = res.totp;
}

document.addEventListener("DOMContentLoaded", restoreOptions);
document.querySelector("form").addEventListener("submit", saveOptions);
