import { format } from "@aranlucas/oxforge/format";

// release-please writes these two files in its own format.
export default format({ ignorePatterns: ["CHANGELOG.md", ".release-please-manifest.json"] });
