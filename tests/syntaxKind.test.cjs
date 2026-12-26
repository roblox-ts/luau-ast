const assert = require("node:assert/strict");
const test = require("node:test");
const { SyntaxKind } = require("..").default;

test("SyntaxKind category boundaries match the enum layout", () => {
	const kinds = Object.values(SyntaxKind).filter(value => typeof value === "number");

	assert.equal(SyntaxKind.FirstIndexableExpression, 0);
	assert.equal(SyntaxKind.FirstExpression, 0);
	assert.equal(SyntaxKind.LastIndexableExpression + 1, SyntaxKind.None);
	assert.equal(SyntaxKind.LastExpression + 1, SyntaxKind.FirstStatement);
	assert.equal(SyntaxKind.LastStatement + 1, SyntaxKind.FirstField);
	assert.equal(SyntaxKind.LastField, Math.max(...kinds));
});
