# Lucas Berruezo — portfolio

A static, person-first portfolio for Lucas Berruezo with his portrait, an original abstract neural network animation between the About and Background sections, and three interactive simulations on the same page.

## Run locally

Serve this folder with any static HTTP server, then open its local URL. For example, with Node.js:

```sh
npx serve .
```

The site can also be published from the repository root on GitHub Pages. No build step is required.

## Interactive work

- `simulations/langgraph-flow.html` — lightweight monochrome network with straight branching lines and moving green signals. Restart randomizes each layer to 2–6 nodes and rebuilds the connections; capped at 20 frames per second and 700,000 canvas pixels.
- `simulations/orbital-sandbox.html`
- `simulations/watermill-continuity.html`
- `simulations/axiom-fractal.html`

The homepage shows Lucas's background before the selected work. Orbital Field uses a native-size iframe that loads immediately and redraws its canvas when its viewport changes or returns to view. Its inline preview uses 900 particles; the standalone simulation uses the original 4,800. The watermill preview uses a 1,000-particle limit and the fractal preview starts in fast mode. All three previews use reduced pixel density and frame rates; the standalone versions retain their full quality. The previews remain mounted and run together after loading. Each Enlarge button expands the existing iframe without reloading it. The page frame-rate indicator provides a quick way to observe performance while they run.

## Content

Professional details are based on the supplied CV and public [LinkedIn profile](https://www.linkedin.com/in/lucas-berruezo/). An excluded role and unfinished placeholder CV entry are omitted. The portrait is the image supplied with this project. The image generation section highlights ComfyUI and Python expertise and rotates eight slides: four earlier selections plus four originals located on the supplied [Portfolio AI board](https://app.milanote.com/1TEmj31XVAaF83/portfolio-ai?p=kXieJl9roSj). The four include the campaign poster, football portrait montage, animated playground GIF, and a paired interior comparison. Automatic rotation picks randomly; the Next button moves one slide forward. Local copies live in `assets/showcase` so the site does not depend on Milanote's image URLs.

The current role and organization are MCSA and AI LangGraph R&D. The engine experience shown is Unreal Engine 5 and Godot. The language buttons switch the portfolio copy between English, Brazilian Portuguese and Spanish; the standalone simulations retain their original English interfaces.
