"use client"

import {
  Radio,
  RadioContent,
  RadioDescription,
  RadioField,
  RadioGroup,
  RadioHeader,
  RadioIndicator,
  RadioLabel,
  RadioLegend,
  RadioOption,
} from "@minthe/ui/radio"

export function RadioCardsDemo() {
  return (
    <RadioField className="w-full max-w-80" name="region">
      <RadioGroup defaultValue="us">
        <RadioLegend>Hosting region</RadioLegend>
        <RadioOption variant="card">
          <Radio value="us">
            <RadioIndicator />
          </Radio>
          <RadioContent>
            <RadioHeader>
              <RadioLabel>United States</RadioLabel>
            </RadioHeader>
            <RadioDescription>
              Served from Virginia and Oregon.
            </RadioDescription>
          </RadioContent>
        </RadioOption>
        <RadioOption variant="card">
          <Radio value="eu">
            <RadioIndicator />
          </Radio>
          <RadioContent>
            <RadioHeader>
              <RadioLabel>European Union</RadioLabel>
            </RadioHeader>
            <RadioDescription>
              Served from Frankfurt and Dublin.
            </RadioDescription>
          </RadioContent>
        </RadioOption>
        <RadioOption disabled variant="card">
          <Radio value="edge">
            <RadioIndicator />
          </Radio>
          <RadioContent>
            <RadioHeader>
              <RadioLabel>Edge</RadioLabel>
            </RadioHeader>
            <RadioDescription>Not available on this plan.</RadioDescription>
          </RadioContent>
        </RadioOption>
      </RadioGroup>
    </RadioField>
  )
}
