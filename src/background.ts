import OBR from "@owlbear-rodeo/sdk";

const ID = "io.github.cbaconnier.owlbear-toggle-name";
const METADATA_HIDDEN_FLAG = `${ID}/is-hidden`;
const METADATA_SAVED_NAME = `${ID}/saved-name`;

OBR.onReady(() => {
  OBR.contextMenu.create({
    id: `${ID}/context-menu`,
    icons: [
      {
        icon: "/owlbear-toggle-name/eye.svg",
        label: "Hide Name",
        filter: {
          roles: ["GM"],
          every: [
            {
              key: ["metadata", METADATA_HIDDEN_FLAG],
              value: true,
              operator: "!=",
            },
          ],
          some: [
            { key: "layer", value: "CHARACTER", coordinator: "||" },
            { key: "layer", value: "MOUNT", coordinator: "||" },
            { key: "layer", value: "PROP", coordinator: "||" },
            { key: "layer", value: "ATTACHMENT", coordinator: "||" },
          ],
        },
      },
      {
        icon: "/owlbear-toggle-name/eye-off.svg",
        label: "Show Name",
        filter: {
          roles: ["GM"],
          every: [{ key: ["metadata", METADATA_HIDDEN_FLAG], value: true }],
          some: [
            { key: "layer", value: "CHARACTER", coordinator: "||" },
            { key: "layer", value: "MOUNT", coordinator: "||" },
            { key: "layer", value: "PROP", coordinator: "||" },
            { key: "layer", value: "ATTACHMENT", coordinator: "||" },
          ],
        },
      },
    ],
    onClick(context) {
      const isHidden = context.items.every(
        (item) => item.metadata[METADATA_HIDDEN_FLAG] === true,
      );
      OBR.scene.items.updateItems(context.items, (items) => {
        for (const item of items) {
          const textItem = item as any;
          if (isHidden) {
            // Restore the saved name
            textItem.text.plainText = item.metadata[
              METADATA_SAVED_NAME
            ] as string;
            delete item.metadata[METADATA_HIDDEN_FLAG];
            delete item.metadata[METADATA_SAVED_NAME];
          } else {
            // Save and hide the name
            item.metadata[METADATA_SAVED_NAME] = textItem.text.plainText;
            item.metadata[METADATA_HIDDEN_FLAG] = true;
            textItem.text.plainText = "???";
          }
        }
      });
    },
  });
});
