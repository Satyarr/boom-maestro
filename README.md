# Boom Maestro

Conduct a fireworks show over a lantern-lit lake. Hit each spark on the beat, and every hit goes up as a firework.

**[Play Boom Maestro](https://satyarr.github.io/boom-maestro/)**

![Boom Maestro](static/cover.jpg)

## How to play

- **Left hand** meets orange, **right hand** meets blue, **both** meet gold, right as the ring closes.
- **Follow** the trails with your hand. **Raise both hands** when the finale meter is full.
- **Earn** stars to unlock five songs, and stars and goals to add up to twelve kinds of firework to your show.

No camera? F or Left for orange, J or Right for blue, Space for gold, Up for the finale. On a phone, tap the rings.

## Three ways to use a camera

1. **Laptop, or a TV with a webcam:** choose *Use this screen’s camera*.
2. **Any TV with a web browser:** choose *Use a phone as the camera*, scan the code with your phone and prop the phone up by the TV.
3. **On a phone:** prop it up, step back and play on its own screen.

Menus work by hand too. Point at a button and hold, or raise both hands to start.

## Privacy

The camera picture is processed on the device that films it and is never sent or saved. When a phone is the camera, only the positions of your joints go to the big screen, directly between the two devices. PeerJS’s public server introduces them to each other.

## Run it yourself

```
npm install
npm start
```

Then open http://localhost:5173. The site is built into `docs/`, which GitHub Pages serves. Cameras only work on `localhost` or over HTTPS.

Built with three.js, MediaPipe Pose Landmarker and PeerJS. All scenery, characters, sounds and music are generated in code. Third-party licences are in [docs/licenses.txt](docs/licenses.txt).
