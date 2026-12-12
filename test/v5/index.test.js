import test from "node:test";
import fs from "node:fs";
import path from "node:path";

import builderInput from "json-api-builder-input";
import createFolders from "json-api-builder-create-folders";
import createFiles from "json-api-builder-create-files";
import insertContent from "../../src/index.js";

test("V3 creates the folder tree from json-api-builder-input V1", () => {
    const tree = builderInput.content.treeJson;
    const templatePath = path.join(builderInput.sourceOfTruthRoot, "templates");

    const outputRoot = path.resolve("test/v5/output");
    fs.mkdirSync(outputRoot, { recursive: true });

    try {
        createFolders({ tree, outputRoot });
        createFiles({ tree, outputRoot });
        const result = insertContent({ tree, outputRoot, templatePath });

    } finally {
        // fs.rmSync(outputRoot, { recursive: true, force: true });
    }
});
