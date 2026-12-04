# zepp-activity-tracker

A Zepp OS Mini Program (device app only) that times daily activities
(Work, Study, Eat, Exercise, Sleep) and shows total hours per activity.
Target: Amazfit Bip 6 (square 390x450). See `CLAUDE.md` for the full spec.

## Run in the simulator

    npm i -g @zeppos/zeus-cli
    npm install
    zeus dev        # pick "bip-6" when asked, then open the Zepp OS simulator

## Install on a watch

    zeus preview    # scan the QR code with the Zepp app (Developer Mode on)

`app.appId` in `app.json` is a placeholder. Replace it with the ID from the
Zepp Open Platform before publishing.
