// Members already use this LINE link. It is built in because the settings API is closed while suspended.
export const SUPPORT_URL_FALLBACK = "https://line.me/ti/p/r3hnfjwMa8";

export const supportUrl = (value) => {
	try {
		return new URL(value.trim()).protocol === "https:" ? value.trim() : SUPPORT_URL_FALLBACK;
	} catch {
		return SUPPORT_URL_FALLBACK;
	}
};
