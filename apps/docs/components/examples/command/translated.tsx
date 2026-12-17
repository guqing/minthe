"use client"

import { Button } from "@minthe/ui/button"
import {
  CommandBackdrop,
  CommandCloseHint,
  CommandContent,
  CommandDialog,
  CommandEmpty,
  CommandEmptyDescription,
  CommandEmptyTitle,
  CommandFooter,
  CommandInput,
  CommandItem,
  CommandItemText,
  CommandList,
  CommandNavigateHint,
  CommandPopup,
  CommandPortal,
  CommandQuery,
  CommandRoot,
  CommandSelectHint,
  CommandTitle,
  CommandTrigger,
  CommandViewport,
} from "@minthe/ui/command"

type IconProps = { children: React.ReactNode; className?: string }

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
)

const File = () => (
  <Icon>
    <path d="M3.17 13.5V2.5C3.17 2.13 3.47 1.83 3.83 1.83H12.17C12.53 1.83 12.83 2.13 12.83 2.5V10.4V10.64C12.83 11.15 12.67 11.65 12.36 12.05C11.36 13.38 9.79 14.17 8.12 14.17H4H3.83C3.47 14.17 3.17 13.87 3.17 13.5Z" />
    <path d="M12.83 10.4C12.83 12.11 10.43 12.11 9.4 11.43L8.66 12.16C7.37 13.44 5.82 14.17 4 14.17" />
  </Icon>
)

type Page = {
  label: string
  value: string
}

const PAGES: Page[] = [
  { label: "Guía de inicio", value: "inicio" },
  { label: "Dominios personalizados", value: "dominios" },
  { label: "Referencia de la API", value: "api" },
]

export function CommandTranslatedDemo() {
  return (
    <CommandDialog>
      <CommandTrigger
        render={
          <Button size="base" variant="secondary">
            Buscar
          </Button>
        }
      />
      <CommandPortal>
        <CommandBackdrop />
        <CommandViewport>
          <CommandPopup>
            <CommandTitle>Buscar</CommandTitle>
            <CommandRoot items={PAGES}>
              <CommandInput aria-label="Buscar" placeholder="Buscar…" />
              <CommandContent>
                <CommandEmpty>
                  <CommandEmptyTitle>
                    Sin resultados para «<CommandQuery />»
                  </CommandEmptyTitle>
                  <CommandEmptyDescription>
                    Prueba con otra búsqueda
                  </CommandEmptyDescription>
                </CommandEmpty>
                <CommandList>
                  {(item: Page) => (
                    <CommandItem key={item.value} value={item}>
                      <File />
                      <CommandItemText>{item.label}</CommandItemText>
                    </CommandItem>
                  )}
                </CommandList>
              </CommandContent>
              <CommandFooter>
                <CommandCloseHint>Cerrar</CommandCloseHint>
                <CommandNavigateHint>Navegar</CommandNavigateHint>
                <CommandSelectHint>Seleccionar</CommandSelectHint>
              </CommandFooter>
            </CommandRoot>
          </CommandPopup>
        </CommandViewport>
      </CommandPortal>
    </CommandDialog>
  )
}
