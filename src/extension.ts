/*---------------------------------------------------------------------------------------------
*  Copyright (c) Alessandro Fragnani. All rights reserved.
*  Licensed under the MIT License. See License.md in the project root for license information.
*--------------------------------------------------------------------------------------------*/

import * as vscode from "vscode";
import { renderTemplate, selectTemplate } from "./tagTemplate";

// this method is called when your extension is activated
// your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {

    // register commands
    vscode.commands.registerCommand("tagged-comment.tag", () => tag(false));
    vscode.commands.registerCommand("tagged-comment.reTag", () => reTag(false));
    vscode.commands.registerCommand("tagged-comment.tagAbove", () => tag(true));
    vscode.commands.registerCommand("tagged-comment.reTagAbove", () => reTag(true));

    function reTag(lineAbove: boolean) {
        const lastTagged = context.globalState.get("lastTagged", "");
        insertTextInEditor(lastTagged, lineAbove);
    }

    async function tag(lineAbove: boolean) {
        const config = vscode.workspace.getConfiguration("tagged");
        const selected = await selectTemplate(
            config.get<Record<string, string>>("tagStrings", {}),
            config.get("tagString", "// #day/#month/#year - TAG: #enteredText"),
            names => vscode.window.showQuickPick(names, { placeHolder: vscode.l10n.t("Select a tag template") })
        );
        if (!selected) {
            return;
        }

        const lastEnteredText = context.globalState.get("lastEnteredText", "");

        // configure the InputBox				
        const ibo = <vscode.InputBoxOptions> {
            prompt: vscode.l10n.t("Add a TAG"),
            placeHolder: vscode.l10n.t("Type a TAG to be added"),
            value: lastEnteredText
        };

        const text = await vscode.window.showInputBox(ibo);
        if (text === undefined) {
            return;
        }

        const comment = renderTemplate(selected.template, selected.name, text, new Date());
        context.globalState.update("lastEnteredText", text);
        context.globalState.update("lastTagged", comment);
        insertTextInEditor(comment, lineAbove);
    }

    function getIndentText(line: string): string {
        const pos: number = line.search(/\S/);
        return line.substring(0, pos);
    }

    function insertTextInEditor(text: string, lineAbove: boolean) {
        if (!vscode.window.activeTextEditor) { 
            return;
        }
        
        let startCharacter: number;

        const selection = vscode.window.activeTextEditor.selection;
        const startLine = selection.start.line;

        if (!lineAbove) {
            startCharacter = selection.start.character;
        } else {
            const lineText: string = vscode.window.activeTextEditor.document.lineAt(selection.start.line).text;
            text = getIndentText(lineText).concat(text).concat("\r");
            startCharacter = 0;
        }

        const editor = vscode.window.activeTextEditor;
        editor.edit((editBuilder) => {
            const pos = new vscode.Position(startLine, startCharacter);
            editBuilder.insert(pos, text);
        }).then(() => {
            // console.log('Edit applied!');
        }, () => {
            // console.log('Edit rejected!');
            // console.error(err);
        });
    }
}