import { API } from "@excalidraw/excalidraw/tests/helpers/api";
import { restoreRemoteElements } from "../data";

describe("restoreRemoteElements", () => {
  it("drops room iframes while keeping drawing elements and URL embeds in order", () => {
    const rectangle = API.createElement({ type: "rectangle" });
    const iframe = API.createElement({ type: "iframe" });
    const embed = API.createElement({ type: "embeddable" });

    const restored = restoreRemoteElements([rectangle, iframe, embed]);

    expect(restored.map((element) => element.id)).toEqual([
      rectangle.id,
      embed.id,
    ]);
  });

  it("restores an empty scene when the room contains only iframes", () => {
    const iframe = API.createElement({ type: "iframe" });

    expect(restoreRemoteElements([iframe])).toEqual([]);
  });
});
