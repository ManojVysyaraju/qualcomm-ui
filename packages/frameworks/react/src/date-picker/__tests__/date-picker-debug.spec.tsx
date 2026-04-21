import {useState} from "react"
import {describe, expect, test} from "vitest"
import {page} from "vitest/browser"
import {render} from "vitest-browser-react"

import {
  DatePicker,
  DatePickerRoot,
  DatePickerLabel,
  DatePickerInput,
  DatePickerTrigger,
  DatePickerPositioner,
  DatePickerContent,
  DatePickerControls,
  DatePickerPrevTrigger,
  DatePickerViewTrigger,
  DatePickerNextTrigger,
  DatePickerCalendar,
  DatePickerTodayTrigger,
} from "@qualcomm-ui/react/date-picker"

describe("DatePicker Debug", () => {
  test("composite - calendar opens on trigger click", async () => {
    await render(
      <DatePickerRoot>
        <DatePickerLabel>Select Date</DatePickerLabel>
        <DatePickerInput />
        <DatePickerTrigger />
        <DatePickerPositioner>
          <DatePickerContent>
            <DatePickerControls>
              <DatePickerPrevTrigger />
              <DatePickerViewTrigger />
              <DatePickerNextTrigger />
            </DatePickerControls>
            <DatePickerCalendar />
            <DatePickerTodayTrigger />
          </DatePickerContent>
        </DatePickerPositioner>
      </DatePickerRoot>
    )

    const trigger = page.getByRole("button", {name: "Toggle calendar"})
    await expect.element(trigger).toBeVisible()

    await trigger.click()

    const calendar = page.getByRole("grid")
    await expect.element(calendar).toBeVisible()
  })

  test("simple - calendar opens on trigger click", async () => {
    await render(<DatePicker label="Select Date" />)

    const trigger = page.getByRole("button", {name: "Toggle calendar"})
    await expect.element(trigger).toBeVisible()

    await trigger.click()

    const calendar = page.getByRole("grid")
    await expect.element(calendar).toBeVisible()
  })
})
