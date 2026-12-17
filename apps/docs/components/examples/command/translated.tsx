"use client"

import { FileText } from "lucide-react"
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
                      <FileText aria-hidden="true" />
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
