This directory contains the source for [react-flame-graph.now.sh](https://react-flame-graph.now.sh).
The website is built with [Vite](https://vite.dev). Two small local plugins in `vite/` strip Flow types and compile JSX in `src/*.js`, and render the example snippets in `src/code/` as pre-highlighted CodeMirror HTML.

## Local development

To run this site locally, first make sure you have NPM linked `react-flame-graph`:

```sh
cd /local/path/to/react-flame-graph
npm link
cd ./website
npm link react-flame-graph
```

Then run the NPM "start" command in the project root to watch for changes to `react-flame-graph`:

```sh
 cd /local/path/to/react-flame-graph
 npm run start
```

Lastly, run the NPM "start" command from this directory to run the local webserver:

```sh
cd /local/path/to/react-flame-graph/website
npm run start
```

## Deployment

To deploy this website to Now, use the NPM "deploy" command from this directory:

```sh
cd /local/path/to/react-flame-graph/website
npm run deploy
```
