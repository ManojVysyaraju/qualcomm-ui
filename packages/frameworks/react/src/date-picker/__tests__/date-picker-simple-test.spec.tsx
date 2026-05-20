import {describe, expect, test} from "vitest"
import {page} from "vitest/browser"
import {render} from "vitest-browser-react"

import {Portal} from "@qualcomm-ui/react-core/portal"

import {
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

describe("DatePicker Simple Test", () => {
  test("calendar opens with defaultOpen", async () => {
    await render(
      <DatePickerRoot defaultOpen>
        <DatePickerLabel>Select Date</DatePickerLabel>
        <DatePickerInput />
        <DatePickerTrigger />
        <Portal>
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
        </Portal>
      </DatePickerRoot>
    )

    // Wait for positioning to complete
    await new Promise(resolve => setTimeout(resolve, 200))

    const calendar = page.getByRole("grid")
    await expect.element(calendar).toBeVisible()
  })

  test("calendar opens with open prop", async () => {
    await render(
      <DatePickerRoot open>
        <DatePickerLabel>Select Date</DatePickerLabel>
        <DatePickerInput />
        <DatePickerTrigger />
        <Portal>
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
        </Portal>
      </DatePickerRoot>
    )

    const calendar = page.getByRole("grid")
    await expect.element(calendar).toBeVisible()
  })
})
