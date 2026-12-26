import { renderToString } from "react-dom/server";
import { App, descriptionForPath, titleForPath } from "./App";

export function render(url: string) {
  return {
    html: renderToString(<App url={url} />),
    title: titleForPath(url),
    description: descriptionForPath(url),
  };
}
