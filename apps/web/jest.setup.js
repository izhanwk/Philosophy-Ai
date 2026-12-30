import "@testing-library/jest-dom";

jest.mock("next/image", () => ({
  __esModule: true,
  default: (props) => {
    const { fill, priority, ...rest } = props;
    return jest.requireActual("react").createElement("img", {
      ...rest,
      alt: rest.alt ?? "",
      "data-fill": fill ? "true" : undefined,
      "data-priority": priority ? "true" : undefined,
    });
  },
}));
