import fs from "node:fs";
import path from "node:path";
import startFunc from "json-traversal-core";
import { generate } from "astring";

function targetPath(outputRoot, key, parentPath) {
    const parentParts = parentPath === "" ? [] : parentPath.split(".");
    return path.join(outputRoot, ...parentParts, key);
}

function insertContent({ tree, outputRoot, templatePath }) {
    startFunc(tree, (key, value, parentPath) => {
        if (typeof value === "string") {
            console.log(" : ", value);

            const definitionPath = path.resolve(templatePath, value);
            if (!fs.existsSync(definitionPath)) {
                throw new Error(`AST definition not found: ${definitionPath}`);
            };

            const ast = JSON.parse(fs.readFileSync(definitionPath, "utf8"));

            const javascript = generate(ast, {
                indent: '\t', // Use tabs for indentation
                lineEnd: '\n'
            });

            const filePath = targetPath(outputRoot, key, parentPath);

            fs.mkdirSync(path.dirname(filePath), { recursive: true });
            fs.writeFileSync(filePath, javascript, "utf8");
        }
    });

    return { outputRoot };
};

export default insertContent;