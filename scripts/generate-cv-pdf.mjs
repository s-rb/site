// Renders the CV page of the built Jekyll site into a PDF with Chromium.
//
// Usage: node scripts/generate-cv-pdf.mjs <site-dir> <output.pdf>
//
// The Jekyll build must already exist in <site-dir>. The script serves it over
// a local HTTP server, so relative asset paths and the print stylesheet behave
// exactly like in a browser, and prints the /cv page as A4.
import {createServer} from "node:http";
import {readFile, stat} from "node:fs/promises";
import {extname, join, normalize, resolve, sep} from "node:path";
import {chromium} from "playwright";

const SITE_DIR = resolve(process.argv[2] || "_site");
const OUTPUT = resolve(process.argv[3] || "assets/files/cv.pdf");
const PORT = Number(process.env.PDF_PORT || 4173);

const MIME = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".ico": "image/x-icon",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".pdf": "application/pdf",
    ".xml": "application/xml",
    ".json": "application/json",
};

// The CV page is published as /cv by the permalink config, and as /cv.html by
// Jekyll's default. Try both so the script does not depend on that detail.
async function findCvPath() {
    for (const candidate of ["cv.html", "cv/index.html"]) {
        const full = join(SITE_DIR, candidate);
        try {
            await stat(full);
            return "/" + candidate;
        } catch {
            // try the next one
        }
    }
    throw new Error(`CV page not found in ${SITE_DIR} (looked for cv.html and cv/index.html)`);
}

function createStaticServer(root) {
    return createServer(async (request, response) => {
        try {
            const url = new URL(request.url, "http://localhost");
            let pathname = decodeURIComponent(url.pathname);
            if (pathname.endsWith("/")) pathname += "index.html";

            const full = normalize(join(root, pathname));
            // Never serve anything outside the build directory.
            if (!full.startsWith(root + sep) && full !== root) {
                response.writeHead(403).end("Forbidden");
                return;
            }

            const body = await readFile(full);
            response.writeHead(200, {
                "Content-Type": MIME[extname(full).toLowerCase()] || "application/octet-stream",
                "Cache-Control": "no-store",
            });
            response.end(body);
        } catch {
            response.writeHead(404, {"Content-Type": "text/plain; charset=utf-8"});
            response.end("Not found");
        }
    });
}

async function main() {
    const cvPath = await findCvPath();
    const server = createStaticServer(SITE_DIR);

    await new Promise((ok, fail) => {
        server.once("error", fail);
        server.listen(PORT, "127.0.0.1", ok);
    });

    const browser = await chromium.launch();
    try {
        const page = await browser.newPage();
        const url = `http://127.0.0.1:${PORT}${cvPath}`;
        console.log(`Rendering ${url}`);

        await page.goto(url, {waitUntil: "networkidle"});
        // The print stylesheet hides navigation and expands links, so wait for
        // fonts before measuring the final layout.
        await page.emulateMedia({media: "print"});
        await page.evaluate(() => document.fonts && document.fonts.ready);

        await page.pdf({
            path: OUTPUT,
            format: "A4",
            printBackground: true,
            preferCSSPageSize: true,
            displayHeaderFooter: false,
        });

        console.log(`CV PDF written to ${OUTPUT}`);
    } finally {
        await browser.close();
        await new Promise((ok) => server.close(ok));
    }
}

main().catch((error) => {
    console.error("CV PDF generation failed:", error);
    process.exit(1);
});
