[![](https://vsmarketplacebadges.dev/version-short/alefragnani.tagged-comment.svg)](https://marketplace.visualstudio.com/items?itemName=alefragnani.tagged-comment)
[![](https://vsmarketplacebadges.dev/downloads-short/alefragnani.tagged-comment.svg)](https://marketplace.visualstudio.com/items?itemName=alefragnani.tagged-comment)
[![](https://vsmarketplacebadges.dev/rating-short/alefragnani.tagged-comment.svg)](https://marketplace.visualstudio.com/items?itemName=alefragnani.tagged-comment)
[![](https://img.shields.io/github/actions/workflow/status/alefragnani/vscode-tagged-comment/main.yml?branch=master)](https://github.com/alefragnani/vscode-tagged-comment/actions?query=workflow%3ACI)

<p align="center">
  <br />
  <a title="Learn more about Tagged Comment" href="http://github.com/alefragnani/vscode-tagged-comment"><img src="https://raw.githubusercontent.com/alefragnani/vscode-tagged-comment/master/images/vscode-tagged-comment-logo-readme.png" alt="Tagged Comment Logo" width="70%" /></a>
</p>

# What's New in Tagged Comment 2.10

* Published to **Open VSX**
* Adds **Translation/Localization** support
* Adds **Web** support

# Support

**Tagged Comment** is an open source extension created for **Visual Studio Code**. While being free and open source, if you find it useful, please consider supporting it.

<table align="center" width="60%" border="0">
  <tr>
    <td>
      <a title="Paypal" href="https://www.paypal.com/cgi-bin/webscr?cmd=_donations&business=EP57F3B6FXKTU&lc=US&item_name=Alessandro%20Fragnani&item_number=vscode%20extensions&currency_code=USD&bn=PP%2dDonationsBF%3abtn_donate_SM%2egif%3aNonHosted"><img src="https://www.paypalobjects.com/en_US/i/btn/btn_donate_SM.gif"/></a>
    </td>
    <td>
      <a title="GitHub Sponsors" href="https://github.com/sponsors/alefragnani"><img src="https://raw.githubusercontent.com/alefragnani/oss-resources/master/images/button-become-a-sponsor-rounded-small.png"/></a>
    </td>
    <td>
      <a title="Patreon" href="https://www.patreon.com/alefragnani"><img src="https://raw.githubusercontent.com/alefragnani/oss-resources/master/images/button-become-a-patron-rounded-small.png"/></a>
    </td>
  </tr>
</table>

# Tagged Comment

It helps you to personalized comments on your code. Set define a template for your comments. You can combine _fixed values_ and _variables_ for richer content. You can even _re-tag_ a comment, adding the previously used tag.

# Features

## Available commands

* `Tagged: Add a Tagged Comment`
* `Tagged: Add a Tagged Comment Line Above`
* `Tagged: Re-Add the Previously Tagged Comment`
* `Tagged: Re-Add the Previously Tagged Comment Line Above`

### Add your tag

![Add Tag](docs/images/tagged-comment-add-tag.png)

### Comment added

![Comment Added](docs/images/tagged-comment-comment-added.png)

## Available variables

The following variables are available:

- `#enteredText` (the tag that you typed)
- `#day`
- `#month`
- `#year`

### Named templates

Set `tagged.tagStrings` in your settings to choose between templates by name.
Use `#tag` in a named template to insert its name.

```json
{
    "tagged.tagStrings": {
        "TODO": "// #tag: #enteredText (#year-#month-#day)",
        "ISSUE": "// #tag: https://github.com/owner/repo/issues/#enteredText"
    }
}
```

For example, choose **ISSUE** and enter `42` to insert
`// ISSUE: https://github.com/owner/repo/issues/42`.
Both Add commands use a single named template automatically. With no named
templates, they keep using `tagged.tagString`. Both Re-Add commands reuse
the last complete comment without asking you to pick again.

### Examples

#### Default

The default template just adds the current date:

```
// #day/#month/#year - TAG: #enteredText
```

#### With an issue tracker ID

```
// #day/#month/#year - ISSUE: #enteredText
```

# License

[MIT](LICENSE.md) &copy; Alessandro Fragnani