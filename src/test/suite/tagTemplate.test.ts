import * as assert from "assert";
import { renderTemplate, selectTemplate } from "../../tagTemplate";

suite("Tag templates", () => {
    const date = new Date(2025, 1, 3);
    const templates = { TODO: "#tag: #enteredText", ISSUE: "issues/#enteredText" };
    const noPicker = () => assert.fail("Unexpected template picker");

    test("uses the original setting without prompting", async () => {
        const result = await selectTemplate({}, "#day/#month/#year #enteredText", noPicker);
        assert.ok(result);
        assert.strictEqual(renderTemplate(result.template, result.name, "test", date), "03/02/2025 test");
    });

    test("uses one named template without prompting", async () => {
        const result = await selectTemplate({ TODO: templates.TODO }, "fallback", noPicker);
        assert.ok(result);
        assert.strictEqual(renderTemplate(result.template, result.name, "check", date), "TODO: check");
    });

    test("picks by name and allows cancellation", async () => {
        const result = await selectTemplate(templates, "", async names => {
            assert.deepStrictEqual(names, ["TODO", "ISSUE"]);
            return names[1];
        });
        assert.deepStrictEqual(result, { name: "ISSUE", template: templates.ISSUE });
        assert.strictEqual(await selectTemplate(templates, "", async () => undefined), undefined);
    });

    test("replaces repeated names and preserves literal values", () => {
        assert.strictEqual(
            renderTemplate("#tag #tag #enteredText #tagged", "X$&", "#tag $&", date),
            "X$& X$& #tag $& #tagged"
        );
    });
});
