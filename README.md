# X: Following Only

A tiny Chrome extension that removes the **For you** tab from X's home timeline and switches the timeline back to **Following** if X selects it.

It has no server, stores no data, and only runs on `x.com` and `twitter.com`.

## Install

1. Download the extension:
   - Click **Code → Download ZIP** on this repository, then unzip it; or
   - Clone it with `git clone https://github.com/jackbridger/twitter-for-you-remover.git`.
2. Open `chrome://extensions` in Chrome.
3. Turn on **Developer mode** in the top-right corner.
4. Click **Load unpacked**.
5. Select the unzipped or cloned `twitter-for-you-remover` folder—the one containing `manifest.json`.
6. Reload any open X tabs.

The same unpacked-extension steps also work in Chromium-based browsers such as Brave and Microsoft Edge (use `brave://extensions` or `edge://extensions`).

Chrome will keep the extension enabled between restarts. Keep the extension folder in place after loading it; moving or deleting it will prevent Chrome from loading the extension.

## Use

Open [x.com/home](https://x.com/home). The extension hides the **For you** tab and selects **Following** if X attempts to show **For you**.

There are no settings and no account access is required beyond already being signed in to X.

## Update

Download the latest version (or run `git pull` in a cloned copy), then open `chrome://extensions` and click the reload button on the extension card.

## Disable or remove

Open `chrome://extensions` and disable or remove **X: Following Only**.

## Troubleshooting

If the tab is still visible:

1. Confirm the extension is enabled on `chrome://extensions`.
2. Reload the X tab.
3. Remove the extension and load the folder again, making sure you selected the folder containing `manifest.json`.

X occasionally changes its page markup. If the tab reappears after an X update, the selectors in `content.js` may need a small update.
