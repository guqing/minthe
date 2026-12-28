"use client";

import { Button } from "@minthe-ui/ui/button";
import { Command } from "@minthe-ui/ui/command";

type IconProps = { children: React.ReactNode; className?: string };

const Icon = ({ children, className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    height="16"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.5"
    viewBox="0 0 16 16"
    width="16"
  >
    {children}
  </svg>
);

const File = () => (
  <Icon>
    <path d="M3.17 13.5V2.5C3.17 2.13 3.47 1.83 3.83 1.83H12.17C12.53 1.83 12.83 2.13 12.83 2.5V10.4V10.64C12.83 11.15 12.67 11.65 12.36 12.05C11.36 13.38 9.79 14.17 8.12 14.17H4H3.83C3.47 14.17 3.17 13.87 3.17 13.5Z" />
    <path d="M12.83 10.4C12.83 12.11 10.43 12.11 9.4 11.43L8.66 12.16C7.37 13.44 5.82 14.17 4 14.17" />
  </Icon>
);

type Page = {
  label: string;
  value: string;
};

const PAGES: Page[] = [
  { label: "Guía de inicio", value: "inicio" },
  { label: "Dominios personalizados", value: "dominios" },
  { label: "Referencia de la API", value: "api" },
];

const TranslatedExample = () => (
  <Command.Dialog>
    <Command.Trigger
      render={
        <Button size="base" variant="secondary">
          Buscar
        </Button>
      }
    />
    <Command.Portal>
      <Command.Backdrop />
      <Command.Viewport>
        <Command.Popup>
          <Command.Title>Buscar</Command.Title>
          <Command.Root items={PAGES}>
            <Command.Input aria-label="Buscar" placeholder="Buscar…" />
            <Command.Content>
              <Command.Empty>
                <Command.EmptyTitle>
                  Sin resultados para «<Command.Query />»
                </Command.EmptyTitle>
                <Command.EmptyDescription>
                  Prueba con otra búsqueda
                </Command.EmptyDescription>
              </Command.Empty>
              <Command.List>
                {(item: Page) => (
                  <Command.Item key={item.value} value={item}>
                    <File />
                    <Command.ItemText>{item.label}</Command.ItemText>
                  </Command.Item>
                )}
              </Command.List>
            </Command.Content>
            <Command.Footer>
              <Command.CloseHint>Cerrar</Command.CloseHint>
              <Command.NavigateHint>Navegar</Command.NavigateHint>
              <Command.SelectHint>Seleccionar</Command.SelectHint>
            </Command.Footer>
          </Command.Root>
        </Command.Popup>
      </Command.Viewport>
    </Command.Portal>
  </Command.Dialog>
);

export default TranslatedExample;
