const HOST = "fitgencore.com";
const KEY = "c1dff9ccf6d53fdf26095d20657c4c59";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const URL_LIST = [
  `https://${HOST}/`,
  `https://${HOST}/features`,
  `https://${HOST}/app-coming-soon`,
  `https://${HOST}/about`,
  `https://${HOST}/pricing`,
  `https://${HOST}/contact`,
  `https://${HOST}/privacy-policy`,
  `https://${HOST}/terms-of-service`,
];

async function pingIndexNow() {
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: URL_LIST,
  };

  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`IndexNow failed (${response.status}): ${text}`);
  }

  console.log(
    `IndexNow accepted (${response.status}) for ${URL_LIST.length} URLs on ${HOST}.`,
  );
}

pingIndexNow().catch((err) => {
  console.error(err.message);
  process.exitCode = 1;
});
