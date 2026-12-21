// Developer: Benedict O.
const assert = require("node:assert/strict");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const ts = require("typescript");
const metadataLoader = require("next/dist/build/webpack/loaders/next-metadata-route-loader").default;

const METADATA_FILES = ["robots.ts", "sitemap.ts", "opengraph-image.tsx"];
const PROJECT_FOLDERS = ["Blog", 'Ben\'s "Blog"'];

// Returns real Next.js loader output using the minimal webpack context needed for metadata routes.
async function generateMetadataRoute(resourcePath) {
  return metadataLoader.call({
    // Returns dynamic metadata options so the production route generator is exercised.
    getOptions() {
      return { filePath: resourcePath, isDynamicRouteExtension: "1" };
    },
    // Accepts dependency registration; this test exercises generation without a webpack compilation.
    addDependency() {},
    // Returns an export-free module descriptor because these routes need only their default handler.
    loadModule(_resourcePath, callback) {
      callback(null, "", null, { dependencies: [] });
    }
  });
}

// Cover all affected route kinds and a normal path so quote handling cannot break ordinary projects.
for (const folder of PROJECT_FOLDERS) {
  for (const filename of METADATA_FILES) {
    // Verifies that the generated metadata module parses for the selected route and folder name.
    test(`${filename} generates valid JavaScript inside ${folder}`, async function verifyMetadataSyntax() {
      const resourcePath = path.join(os.tmpdir(), "metadata-route-tests", folder, "app", filename);
      const source = await generateMetadataRoute(resourcePath);
      const parsed = ts.createSourceFile("metadata-route.js", source, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
      // Parse the complete generated module so malformed path interpolation fails before bundling.
      const diagnostics = parsed.parseDiagnostics.map(formatDiagnostic);
      assert.deepEqual(diagnostics, [], diagnostics.join("\n"));
      assert.ok(source.includes(JSON.stringify(resourcePath)), "The generated import must retain the original path");
    });
  }
}

// Returns a readable parser error while preserving the diagnostic's useful details.
function formatDiagnostic(diagnostic) {
  return ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n");
}
