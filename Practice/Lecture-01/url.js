// Lecture 01 - Try It Yourself: Dissect a URL
// run it, then change the URL and run it again

const output = document.querySelector("#output");

function dissect(address) {
  const url = new URL(address);
  const lines = [
    `URL: ${address}`,
    `protocol: ${url.protocol}`,
    `host: ${url.host}`,
    `path: ${url.pathname}`,
    `query lang = ${url.searchParams.get("lang")}`,
    `fragment: ${url.hash}`,
    "",
  ];
  lines.forEach((line) => console.log(line));
  output.textContent += lines.join("\n") + "\n";
}

// the URL from the slide
dissect("https://example.com:8080/docs/intro.html?lang=en&page=2#setup");

// my own URL (no port written, so https uses 443 by default)
dissect("https://omarahmedgooda-arch.github.io/web-programming/Assignment-2/index.html?lang=ar#schedule");
