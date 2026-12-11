import { act, render } from "@testing-library/react";
import { ThemeProvider, useTheme } from "./ThemeContext";
import { flushCssVariables } from "../../../packages/react/src/batchStyleMutation";

function TestHarness({
  onReady,
}: {
  onReady: (dispatch: ReturnType<typeof useTheme>["dispatch"]) => void;
}) {
  const { dispatch } = useTheme();
  onReady(dispatch);
  return null;
}

describe("ThemeProvider CSS variable batching", () => {
  let rafQueue: FrameRequestCallback[] = [];
  let nextRafId = 1;
  let origRaf: typeof window.requestAnimationFrame;
  let origCancelRaf: typeof window.cancelAnimationFrame;

  beforeEach(() => {
    rafQueue = [];
    nextRafId = 1;
    origRaf = window.requestAnimationFrame;
    origCancelRaf = window.cancelAnimationFrame;
    window.requestAnimationFrame = jest.fn((cb: FrameRequestCallback) => {
      rafQueue.push(cb);
      return nextRafId++;
    });
    window.cancelAnimationFrame = jest.fn();
    flushCssVariables();
  });

  afterEach(() => {
    flushCssVariables();
    window.requestAnimationFrame = origRaf;
    window.cancelAnimationFrame = origCancelRaf;
    jest.restoreAllMocks();
  });

  it("coalesces rapid color updates into a single rAF flush with at most 57 setProperty writes", () => {
    const setPropertySpy = jest.spyOn(
      document.documentElement.style,
      "setProperty",
    );
    let dispatch!: ReturnType<typeof useTheme>["dispatch"];

    render(
      <ThemeProvider>
        <TestHarness
          onReady={(d) => {
            dispatch = d;
          }}
        />
      </ThemeProvider>,
    );

    // Flush initial mount effect
    act(() => {
      while (rafQueue.length > 0) {
        const cb = rafQueue.shift();
        cb?.(16);
      }
    });
    setPropertySpy.mockClear();
    (window.requestAnimationFrame as jest.Mock).mockClear();

    // Simulate 5 rapid slider color updates within one animation frame
    act(() => {
      dispatch({
        type: "UPDATE_COLOR",
        payload: { key: "primary", value: "#111111" },
      });
    });
    act(() => {
      dispatch({
        type: "UPDATE_COLOR",
        payload: { key: "primary", value: "#222222" },
      });
    });
    act(() => {
      dispatch({
        type: "UPDATE_COLOR",
        payload: { key: "primary", value: "#333333" },
      });
    });
    act(() => {
      dispatch({
        type: "UPDATE_COLOR",
        payload: { key: "secondary", value: "#444444" },
      });
    });
    act(() => {
      dispatch({
        type: "UPDATE_COLOR",
        payload: { key: "primary", value: "#555555" },
      });
    });

    // Zero synchronous DOM writes before rAF fires
    expect(setPropertySpy).not.toHaveBeenCalled();
    expect(window.requestAnimationFrame).toHaveBeenCalledTimes(1);

    // Fire the single animation frame
    act(() => {
      const cb = rafQueue.shift();
      cb?.(32);
    });

    expect(setPropertySpy.mock.calls.length).toBeLessThanOrEqual(57);
    expect(
      document.documentElement.style.getPropertyValue("--ktheme-primary"),
    ).toBe("#555555");
    expect(
      document.documentElement.style.getPropertyValue("--md-sys-color-primary"),
    ).toBe("#555555");
    expect(
      document.documentElement.style.getPropertyValue("--c-secondary"),
    ).toBe("#444444");
  });

  it("does not schedule CSS variable writes for metadata or effects updates", () => {
    const setPropertySpy = jest.spyOn(
      document.documentElement.style,
      "setProperty",
    );
    let dispatch!: ReturnType<typeof useTheme>["dispatch"];

    render(
      <ThemeProvider>
        <TestHarness
          onReady={(d) => {
            dispatch = d;
          }}
        />
      </ThemeProvider>,
    );

    act(() => {
      while (rafQueue.length > 0) {
        const cb = rafQueue.shift();
        cb?.(16);
      }
    });
    setPropertySpy.mockClear();
    (window.requestAnimationFrame as jest.Mock).mockClear();

    act(() => {
      dispatch({
        type: "UPDATE_METADATA",
        payload: { name: "Renamed Theme" },
      });
      dispatch({
        type: "UPDATE_EFFECTS",
        payload: { blur: { enabled: true, radius: 12 } },
      });
    });

    expect(window.requestAnimationFrame).not.toHaveBeenCalled();
    expect(setPropertySpy).not.toHaveBeenCalled();
  });
});
