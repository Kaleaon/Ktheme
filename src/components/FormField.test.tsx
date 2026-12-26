import React from "react";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import {
  FormField,
  FormInput,
  FormSwitch,
  useFormFieldContext,
} from "./FormField";

function CustomControl() {
  const ctx = useFormFieldContext();
  return (
    <input
      id={ctx?.id}
      aria-describedby={ctx?.ariaDescribedBy}
      aria-invalid={ctx?.ariaInvalid}
      placeholder="Custom Control Input"
    />
  );
}

describe("FormField & Controls Accessibility", () => {
  it("connects label to input via htmlFor and generated ID", () => {
    render(
      <FormField label="Username">
        <FormInput placeholder="Enter username" />
      </FormField>,
    );

    const label = screen.getByText("Username");
    const input = screen.getByPlaceholderText("Enter username");

    expect(label.getAttribute("for")).toBeTruthy();
    expect(input.id).toBe(label.getAttribute("for"));
  });

  it("automatically binds label htmlFor to child standard input id", () => {
    render(
      <FormField label="Theme Name">
        <input placeholder="Enter theme name" />
      </FormField>,
    );

    const label = screen.getByText("Theme Name");
    const input = screen.getByPlaceholderText("Enter theme name");

    expect(label.tagName.toLowerCase()).toBe("label");
    expect(label.getAttribute("for")).toBeTruthy();
    expect(input.id).toBe(label.getAttribute("for"));
  });

  it("supports visually hidden labels via hideLabel prop", () => {
    render(
      <FormField label="Import theme JSON file" hideLabel>
        <input type="file" aria-label="Upload file" />
      </FormField>,
    );

    const label = screen.getByText("Import theme JSON file");
    expect(label).toHaveClass("sr-only");
    expect(label.getAttribute("for")).toBeTruthy();
  });

  it("links description/helper text via aria-describedby", () => {
    render(
      <FormField label="Password" description="Must be at least 8 characters">
        <FormInput type="password" />
      </FormField>,
    );

    const input = screen.getByLabelText("Password");
    const desc = screen.getByText("Must be at least 8 characters");

    expect(desc.id).toBeTruthy();
    expect(input.getAttribute("aria-describedby")).toBe(desc.id);
  });

  it("links helperText via aria-describedby", () => {
    render(
      <FormField label="Tags" helperText="Comma separated values">
        <input placeholder="Tags input" />
      </FormField>,
    );

    const input = screen.getByPlaceholderText("Tags input");
    const helper = screen.getByText("Comma separated values");

    expect(helper.id).toBeTruthy();
    expect(input.getAttribute("aria-describedby")).toBe(helper.id);
  });

  it("handles error states with aria-invalid and aria-errormessage", () => {
    render(
      <FormField label="Email" error="Invalid email address">
        <FormInput type="email" />
      </FormField>,
    );

    const input = screen.getByLabelText("Email");
    const errorMsg = screen.getByText("Invalid email address");

    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(errorMsg.id).toBeTruthy();
    expect(input.getAttribute("aria-errormessage")).toBe(errorMsg.id);
    expect(input.getAttribute("aria-describedby")).toContain(errorMsg.id);
  });

  it("links error text via aria-describedby and sets aria-invalid for standard inputs", () => {
    render(
      <FormField label="Font Size" error="Font size must be a positive number">
        <input placeholder="Font size" />
      </FormField>,
    );

    const input = screen.getByPlaceholderText("Font size");
    const errorMsg = screen.getByText("Font size must be a positive number");

    expect(errorMsg.id).toBeTruthy();
    expect(errorMsg.getAttribute("role")).toBe("alert");
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.getAttribute("aria-errormessage")).toBe(errorMsg.id);
    expect(input.getAttribute("aria-describedby")).toBe(errorMsg.id);
  });

  it("applies fullWidth class when fullWidth prop is true", () => {
    const { container } = render(
      <FormField label="Description" fullWidth>
        <textarea placeholder="Description" />
      </FormField>,
    );

    const fieldWrapper = container.firstChild as HTMLElement;
    expect(fieldWrapper).toHaveClass("form-field");
    expect(fieldWrapper).toHaveClass("full-width");
  });

  it("respects explicit id prop when provided", () => {
    render(
      <FormField id="custom-field-id" label="Custom ID Field">
        <input placeholder="Explicit ID input" />
      </FormField>,
    );

    const label = screen.getByText("Custom ID Field");
    const input = screen.getByPlaceholderText("Explicit ID input");

    expect(label.getAttribute("for")).toBe("custom-field-id");
    expect(input.id).toBe("custom-field-id");
  });

  it("provides context for custom child components via useFormFieldContext", () => {
    render(
      <FormField label="Context Field" helperText="Context helper">
        <CustomControl />
      </FormField>,
    );

    const label = screen.getByText("Context Field");
    const input = screen.getByPlaceholderText("Custom Control Input");
    const helper = screen.getByText("Context helper");

    expect(input.id).toBe(label.getAttribute("for"));
    expect(input.getAttribute("aria-describedby")).toBe(helper.id);
  });

  it("works with select and textarea elements", () => {
    render(
      <>
        <FormField label="Font Family">
          <select data-testid="select-input">
            <option value="Inter">Inter</option>
          </select>
        </FormField>
        <FormField label="Bio">
          <textarea data-testid="textarea-input" />
        </FormField>
      </>,
    );

    const selectLabel = screen.getByText("Font Family");
    const select = screen.getByTestId("select-input");
    expect(select.id).toBe(selectLabel.getAttribute("for"));

    const textareaLabel = screen.getByText("Bio");
    const textarea = screen.getByTestId("textarea-input");
    expect(textarea.id).toBe(textareaLabel.getAttribute("for"));
  });

  it('renders FormSwitch with role="switch" and aria-checked', () => {
    render(
      <FormField label="Enable Dark Mode">
        <FormSwitch checked={true} />
      </FormField>,
    );

    const switchEl = screen.getByRole("switch");
    expect(switchEl.getAttribute("aria-checked")).toBe("true");
  });

  it("propagates aria-required prop to child inputs when required is true", () => {
    render(
      <FormField label="Full Name" required>
        <FormInput placeholder="Enter full name" />
      </FormField>,
    );

    const input = screen.getByPlaceholderText("Enter full name");
    expect(input.getAttribute("aria-required")).toBe("true");
  });

  it("does not set aria-required when required is false or omitted", () => {
    render(
      <FormField label="Optional Bio">
        <FormInput placeholder="Enter bio" />
      </FormField>,
    );

    const input = screen.getByPlaceholderText("Enter bio");
    expect(input.getAttribute("aria-required")).toBeNull();
  });

  it("propagates aria-required to raw input element children in FormField wrapper", () => {
    render(
      <FormField label="Required Text" required>
        <input placeholder="Raw input" />
      </FormField>,
    );

    const input = screen.getByPlaceholderText("Raw input");
    expect(input.getAttribute("aria-required")).toBe("true");
  });

  it("preserves child explicit aria-required override", () => {
    render(
      <FormField label="Overridden Field" required>
        <input placeholder="Explicit false" aria-required={false} />
      </FormField>,
    );

    const input = screen.getByPlaceholderText("Explicit false");
    expect(input.getAttribute("aria-required")).toBe("false");
  });

  it("does not suppress FormInput focus outline with inline outline: none or outline: 0", () => {
    render(
      <FormField label="Accent Color">
        <FormInput placeholder="#818cf8" style={{ width: "200px" }} />
      </FormField>,
    );

    const input = screen.getByPlaceholderText("#818cf8") as HTMLInputElement;
    const inlineStyle = input.getAttribute("style") ?? "";

    expect(input.style.outline).not.toMatch(/^(none|0(px)?)$/i);
    expect(input.style.outlineStyle).not.toBe("none");
    expect(inlineStyle).not.toMatch(/\boutline\s*:\s*(none|0(?:px)?)\b/i);
    expect(input.style.width).toBe("200px");
  });
});
