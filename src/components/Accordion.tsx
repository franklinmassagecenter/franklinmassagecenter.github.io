import { useId, useState, type KeyboardEvent, type ReactNode } from "react";

export interface AccordionItem {
  key: string;
  header: ReactNode;
  content: ReactNode;
}

interface AccordionProps {
  id?: string;
  items: AccordionItem[];
  /** Index of the panel open on first render, or null for none. */
  defaultActive?: number | null;
  /** Whether clicking the open panel's header closes it. */
  collapsible?: boolean;
}

/**
 * Replaces the jQuery UI accordion widget. It emits the same markup and class names jQuery UI 1.10
 * produced, so the existing jQuery UI theme CSS styles it unchanged.
 */
export function Accordion({ id, items, defaultActive = 0, collapsible = false }: AccordionProps) {
  const [active, setActive] = useState<number | null>(defaultActive);
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const baseId = useId();

  const toggle = (index: number) => {
    if (index === active) {
      if (collapsible) setActive(null);
    } else {
      setActive(index);
    }
  };

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggle(index);
    }
  };

  return (
    <div id={id} className="ui-accordion ui-widget ui-helper-reset" role="tablist">
      {items.map((item, index) => {
        const isActive = index === active;
        const headerId = `${baseId}-header-${index}`;
        const panelId = `${baseId}-panel-${index}`;
        const headerClass = [
          "ui-accordion-header ui-helper-reset ui-state-default ui-accordion-icons",
          isActive ? "ui-accordion-header-active ui-state-active ui-corner-top" : "ui-corner-all",
          hovered === index && "ui-state-hover",
          focused === index && "ui-state-focus",
        ]
          .filter(Boolean)
          .join(" ");

        return [
          <h3
            key={`${item.key}-header`}
            id={headerId}
            className={headerClass}
            role="tab"
            aria-controls={panelId}
            aria-selected={isActive}
            aria-expanded={isActive}
            tabIndex={0}
            onClick={() => toggle(index)}
            onKeyDown={(e) => onKeyDown(e, index)}
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setFocused(index)}
            onBlur={() => setFocused(null)}
          >
            <span
              className={`ui-accordion-header-icon ui-icon ${isActive ? "ui-icon-triangle-1-s" : "ui-icon-triangle-1-e"}`}
            />
            {item.header}
          </h3>,
          <div
            key={`${item.key}-panel`}
            id={panelId}
            className={`ui-accordion-content ui-helper-reset ui-widget-content ui-corner-bottom${isActive ? " ui-accordion-content-active" : ""}`}
            role="tabpanel"
            aria-labelledby={headerId}
            aria-hidden={!isActive}
            style={isActive ? undefined : { display: "none" }}
          >
            {item.content}
          </div>,
        ];
      })}
    </div>
  );
}
